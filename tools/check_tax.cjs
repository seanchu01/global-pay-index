// 由 check.cjs 執行：核對 web/tax.js 與 model.py 在不同薪資下的稅額
const fs=require('fs');require('../web/tax.js');const{checks}=JSON.parse(fs.readFileSync(process.argv[2]));
let worst={},bad=0;for(const[cc,L,rule,rent,e,k,...v]of checks){const t=taxOf(cc,L,rule,rent,e,k),d=Math.max(...[t.it,t.so,t.pe,t.he].map((x,i)=>Math.abs(x-v[i])))/L;worst[cc]=Math.max(worst[cc]||0,d);if(!(d<1e-6)){if(bad++<5)console.log('不符',cc,L,rule,t,v)}}
console.log(`核對 ${checks.length} 筆，不符 ${bad} 筆；各國最大差（占薪資）`,worst);process.exit(bad?1:0)
