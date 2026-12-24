// 用法：npm run build。讀 model/ 的 CSV 和 places.json，產生 web/data.js 與 web/map.js。
const fs=require('fs'),path=require('path'),{geoConicEqualArea,geoMercator,geoPath}=require('d3-geo'),topo=require('topojson-client');
const src=path.join(__dirname,'../model'),out=path.join(__dirname,'../web'),taxf=path.join(__dirname,'tax.json'),PL=require('./places.json');const TX=new Map(JSON.parse(fs.readFileSync(taxf)).rows.map(([c,o,y,r,e])=>[c+o+y,[r,e]]));
function csv(f){const t=fs.readFileSync(path.join(src,f),'utf8').replace(/^\ufeff/,'');const rows=[];let r=[],c='',q=false;
  for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
    else if(ch=='"')q=true;else if(ch==','){r.push(c);c=''}else if(ch=='\n'){r.push(c);rows.push(r);r=[];c=''}else if(ch!='\r')c+=ch}
  if(c||r.length){r.push(c);rows.push(r)}const h=rows.shift();return rows.filter(x=>x.length==h.length).map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]])))}
const R=csv('results.csv'),K=csv('cities.csv'),n=Number,r0=x=>Math.round(n(x));
const cities=K.map(k=>({name:k['城市'],cc:k['國家'],cur:k['貨幣'],fx:n(k['匯率→TWD']),rent:n(k['一房月租(預設)']),rentF:n(k['家庭平均每人房租']),rentR:n(k['分租房間月租']),
  food:n(k['在家飲食'])+n(k['外食']),bills:n(k['交通水電通訊']),med:n(k['醫療自付(每人)']),hh:n(k['支出調查戶量']),src:k['來源'].split('；').filter(t=>/^(單身版|醫療)/.test(t)||!/^家庭版|÷.*[人戶]|每人45|㎡單價×/.test(t)).join('；').replace('單身版房租','一房房租').replace('交通＋資通訊 3,798）','交通＋資通訊 3,798，再用臺北市 CPI 分項調到 2026-11）'),pos:PL[k['城市']]?.label,bias:PL[k['城市']]?.bias||null,ok:k['狀態']=='已確認',why:PL[k['城市']]?.whyRoom||k['狀態說明']||'',okF:k['狀態_家庭平均']=='已確認',whyF:PL[k['城市']]?.whyF||k['狀態說明_家庭平均']||'',okS:k['狀態_整間一房']=='已確認',whyS:PL[k['城市']]?.whyOneBed||k['狀態說明_整間一房']||'',srcR:k['分租房間來源'],...(PL[k['城市']]?.biasRoom&&{biasR:PL[k['城市']].biasRoom}),...(PL[k['城市']]?.biasF&&{biasF:PL[k['城市']].biasF}),...(PL[k['城市']]?.rentRange&&{range:PL[k['城市']].rentRange}),...(PL[k['城市']]?.foodRange&&{foodR:{...PL[k['城市']].foodRange,home:n(k['在家飲食'])}}),...(PL[k['城市']]?.noLink&&{noLink:PL[k['城市']].noLink}),...(PL[k['城市']]?.links&&{links:PL[k['城市']].links}),...(PL[k['城市']]?.payScale&&{scale:PL[k['城市']].payScale}),...(PL[k['城市']]?.lowPay&&{low:PL[k['城市']].lowPay}),...(PL[k['城市']]?.meanPayExcept&&{mean:PL[k['城市']].meanPayExcept})}));
const occ=[...new Set(R.map(r=>r['職業']))],ci=Object.fromEntries(cities.map((c,i)=>[c.name,i]));
const yr=r=>r['年資']=='全體'?-1:n(r['年資']),kd=r=>r['全體口徑']||r['新鮮人口徑']||'',kind=[...new Set(R.map(kd).filter(Boolean))];
const rows=R.map(r=>[ci[r['城市']],occ.indexOf(r['職業']),yr(r),r0(r['稅前年收(當地)']),r0(r['年工時Z']),...TX.get(r['城市']+r['職業']+r['年資']),+(r['狀態']=='已確認'),+(r['狀態_家庭平均']=='已確認'),+(r['狀態_整間一房']=='已確認'),...(kd(r)?[kind.indexOf(kd(r))]:[]),...(r['稅前年收低']?[r0(r['稅前年收低']),r0(r['稅前年收高'])]:[])]);
fs.writeFileSync(path.join(out,'data.js'),'// 由 build.cjs 產生，請勿手改\nwindow.INDEX_DATA='+JSON.stringify({cities,occ,...(kind.length&&{kind}),rows}).replace(/\],\[/g,'],\n[').replace(/\},\{/g,'},\n{')+';\n');
const W=400,H=300,box=(a,b,c,d)=>({type:'MultiPoint',coordinates:[[a,b],[c,b],[a,d],[c,d],[(a+c)/2,b],[(a+c)/2,d]]});
const P=[['亞洲',geoMercator(),box(99,-1,146,41)],
 ['歐洲',geoConicEqualArea().parallels([45,56]).rotate([-6,0]),box(-6,46.5,17,55.5)],
 ['北美',geoConicEqualArea().parallels([30,50]).rotate([98,0]),box(-125,25,-70,52)],
 ['澳紐',geoMercator(),box(134,-46,180,-20)]];
const w=JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-50m.json')));const F=topo.feature(w,w.objects.countries).features;
const covered=new Set(['158','826','036','392','528','840','124','276','410','554','702']);
const panels=P.map(([name,p,b])=>{p.fitExtent([[12,12],[W-12,H-12]],b).clipExtent([[-2,-2],[W+2,H+2]]);const g=geoPath(p).digits(1);const S=[[],[]];
 for(const f of F){const d=g(f);if(d)S[+covered.has(f.id)].push(d)}
 return{name,land:S[0].join(''),on:S[1].join(''),pts:Object.fromEntries(cities.filter(c=>PL[c.name]?.region==name).map(({name:c})=>{const q=p(PL[c].lonlat);if(!(q[0]>0&&q[0]<W&&q[1]>0&&q[1]<H))throw Error(c+' 落在「'+name+'」地圖範圍外，請調整 build.cjs 的範圍');return[c,[+(q[0]/W*100).toFixed(2),+(q[1]/H*100).toFixed(2)]]}))}});
for(const c of cities)if(!P.some(p=>p[0]==PL[c.name]?.region))throw Error(c.name+' 在 places.json 沒有資料，或 region 不存在');
fs.writeFileSync(path.join(out,'map.js'),'// 由 build.cjs 產生（Natural Earth 1:50m），請勿手改\nwindow.INDEX_MAP='+JSON.stringify(panels)+';\n');
