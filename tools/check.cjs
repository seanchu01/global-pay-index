// 用法：npm run check。重跑模型、重建網頁數據，並核對模型、稅制和網頁三邊一致。
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),at=(...p)=>path.join(root,...p);
const py=process.env.PYTHON||(process.platform=='win32'?'python':'python3'),run=(c,a,o={})=>execFileSync(c,a,{cwd:root,encoding:'utf8',env:{...process.env,PYTHONIOENCODING:'utf-8'},maxBuffer:1e8,...o});
let bad=0;const ok=(t,c,d='')=>{console.log((c?'通過':'失敗')+'　'+t+(c||!d?'':'：'+d));if(!c)bad++};
const files=['model/results.csv','model/inputs.csv','model/cities.csv','model/總表_主分數.csv','model/總表_明細.csv','web/data.js','web/map.js'],read=()=>files.map(f=>fs.existsSync(at(f))?fs.readFileSync(at(f),'utf8').replace(/\r\n/g,'\n'):'');
const flags=at('model/flags.md'),old=fs.readFileSync(flags,'utf8'),noDate=t=>t.replace(/\r\n/g,'\n').replace(/產生日期：[\d-]+/,'');
const before=read(),log=run(py,['model/model.py']);
if(noDate(old)==noDate(fs.readFileSync(flags,'utf8')))fs.writeFileSync(flags,old); // 只有日期不同就還原
run(py,['make_tables.py'],{cwd:at('model')});
ok('模型重現檢查',/失敗 0 列/.test(log),log.split('\n')[1]);
run(py,['tools/export_tax.py','model','tools/tax.json','--check']);
try{ok(run(process.execPath,['tools/check_tax.cjs','tools/tax.json']).split('；')[0],true)}catch(e){ok('網頁稅制跟模型一致',false,e.stdout)}
run(process.execPath,['tools/build.cjs']);
if(process.argv.includes('--build'))process.exit(bad?1:0);
const now=read();files.forEach((f,i)=>ok(f+' 是最新的',before[i]==now[i],'內容跟重跑結果不同，請提交重新產生的檔案'));
globalThis.window=globalThis;for(const f of['tax','score','data','i18n-en'])require(at('web',f+'.js'));
const D=INDEX_DATA,E=INDEX_EN,L=fs.readFileSync(at('model/results.csv'),'utf8').replace(/^\ufeff/,'').trim().split(/\r?\n/),h=L[0].split(',');
const col=['舒適分數含工時(主分數)','家庭平均 含工時','退休金當收入 含工時','整間一房 含工時'].map(k=>h.indexOf(k));let worst=0;
ok('列數相同',L.length-1==D.rows.length);
L.slice(1).forEach((l,i)=>{const v=l.split(','),r=D.rows[i],c=D.cities[r[0]];if(c.name!=v[0]||D.occ[r[1]]!=v[2])worst=9;['r','f','p','s'].forEach((k,j)=>worst=Math.max(worst,Math.abs(scoreOf(c,r,k).s-v[col[j]])))});
ok(`網頁算出的分數跟模型一致（最大差 ${worst.toFixed(4)}）`,worst<.016);
const miss=[];for(const c of D.cities){if(!E.city[c.name])miss.push(c.name);if(!E.country[c.cc])miss.push(c.cc);if(!E.src[c.name])miss.push(c.name+' 來源');if(!c.ok&&!E.why[c.name])miss.push(c.name+' 待查證原因');if(!c.okS&&!E.whyS[c.name])miss.push(c.name+' 整間一房待查證原因');if(!c.okF&&!E.whyF[c.name])miss.push(c.name+' 家庭版待查證原因');if(!E.cur[c.cur])miss.push(c.cur+' 貨幣');if(!E.srcR[c.name])miss.push(c.name+' 分租房間來源');for(const b of[...c.bias||[],...c.biasR||[],...c.biasF||[]])if(!E.bias[b])miss.push(b)}
if(!E.bias['薪資用平均數，通常比其他國家大多採用的中位數高'])miss.push('平均數薪資的說明');
if(D.cities.some(c=>c.low)&&!E.bias['英國用全職員工的年薪統計，低薪職業的薪資可能偏低，推測是部分全職員工的工時比較少，尚未證實'])miss.push('低薪職業的說明');
for(const k of D.kind||[])if(!E.kind[k])miss.push(k);
for(const o of D.occ)if(!E.occ[o])miss.push(o);
ok('估計薪資都在自己的上下限之內',D.rows.every(r=>r[11]==null||r[11]<=r[3]&&r[3]<=r[12]));
ok('英文翻譯齊全',!miss.length,miss.join('、'));process.exit(bad?1:0);
