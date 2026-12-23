// 分數計算，網頁和 tools/check.cjs 共用。定義見 README。
// ver：r 單身分租一個房間（主分數）、s 單身自己租一房、f 家庭平均、p 同 r 但強制退休金算收入。gross 是稅前年收，rent 是月租，都是當地幣別。
(typeof window=='undefined'?globalThis:window).scoreOf=(city,row,ver='r',gross=row[3],rent=ver=='f'?city.rentF:ver=='s'?city.rent:city.rentR)=>{
 const [,,,g0,z,rule,extra]=row,w=ver=='f'?1:Math.sqrt(city.hh);
 const t=taxOf(city.cc,gross,rule,rent,extra,gross/g0),tax=t.it+t.so+t.he+(ver=='p'?0:t.pe);
 const R=rent*12,food=city.food*12*w,bills=city.bills*12*w,med=city.med*12,Y=R+food+bills+med;
 const X=gross-tax,adj=X*1800/z,m=12*(adj-Y)/Y;
 return{g:gross,X,Y,z,rent:R,food,bills,med,tax,adj,m,s:10*m/(Math.abs(m)+12),fx:city.fx}};
