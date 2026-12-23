// 11 國 2026 年稅制，由計算模型 model.py 第 2 節逐條搬來；改 model.py 時這裡要一起改，再跑 check_tax.cjs 核對。
// taxOf(國家, 稅前年收, 規則, 月租, 參數) 回傳 {it 所得稅, so 社會保險, pe 退休金, he 個人健保}
{const {min,max,floor}=Math,INF=Infinity;
const br=(t,tb)=>{let x=0,lo=0;for(const[hi,r]of tb){if(t>lo)x+=(min(t,hi)-lo)*r;lo=hi}return x};
const out=(it,so,pe=0,he=0)=>({it,so,pe,he}),step=(L,tb,last,strict)=>{for(const[hi,r]of tb)if(strict?L<hi:L<=hi)return r;return last};
const T={
TW(L,rule,rent,e){let pe=0,so;
 if(rule=='tw_teacher'){so=(e.ins*e.rate*.35+min(e.m,313000)*.0517*.3)*12;pe=e.base*2*.15*.35*12}
 else so=(min(45800,L/13)*.125*.2+min(L/13,313000)*.0517*.3)*12;
 const t=max(0,L-min(L,227000)-101000-136000-min(rent*12,180000)-pe);
 return out(t<=610000?t*.05:t<=1380000?t*.12-42700:t<=2770000?t*.2-153100:t<=5190000?t*.3-430100:t*.4-949100,so,pe)},
UK(L,rule){const pe=rule=='uk_nhs'?L*step(L,[[28854,.065],[35155,.083],[52778,.098],[67668,.107]],.125):rule=='uk_tps'?L*step(L,[[36199,.074],[48728,.089],[57777,.099],[76573,.105],[104414,.116]],.12,1):0;
 const a=L-pe,pa=max(0,12570-max(0,a-100000)/2),t=max(0,a-pa);
 return out(min(t,37700)*.2+max(min(t,125140)-37700,0)*.4+max(t-125140,0)*.45,.08*max(0,min(L,50270)-12570)+.02*max(0,L-50270),pe)},
AU(L){return out(L<=18200?0:L<=45000?(L-18200)*.15:L<=135000?4020+(L-45000)*.3:L<=190000?31020+(L-135000)*.37:51370+(L-190000)*.45,.02*L)},
JP(L,rule,rent,e){const c=e.city,m=e.m??L/12,b=max(L-12*m,0),pb=12*min(m,65e4)+2*min(b/2,15e5),hb=12*min(m,139e4)+min(b,573e4);let pe=0,so; // 厚生年金、健保的標準報酬上限
 if(rule=='jp_teacher'){so=(.04724+.00115)*hb+.0915*pb;pe=pb*.0075}
 else so=({tokyo:.0985,osaka:.1013,kumamoto:.1008}[c]/2+.00115)*hb+.0915*pb+(rule=='jp_cons'?.006:.005)*L;
 const si=so+pe,d=L<=19e5?69e4:L<=36e5?L*.3+8e4:L<=66e5?L*.2+44e4:L<=85e5?L*.1+11e5:195e4,ks=max(0,L-d);
 const ki=ks<=489e4?104e4:ks<=655e4?67e4:ks<=235e5?62e4:0,t=max(0,floor((ks-si-ki)/1000)*1000);
 let it=0;for(const[m,r,k]of[[195e4,.05,0],[33e5,.1,97500],[695e4,.2,427500],[9e6,.23,636000],[18e6,.33,1536000],[4e7,.4,2796000],[INF,.45,4796000]])if(t<=m){it=max(0,t*r-k);break}
 const rt=max(0,floor((ks-si-430000)/1000)*1000);
 return out(floor(it*1.021)+max(0,rt*.1-2500+{tokyo:5000,osaka:5300,kumamoto:5500}[c]),so,pe)},
NL(L,rule){const f=rule.slice(3),S=L,pe=f=='PFZW'?.1295*max(0,min(S,137800)-17283)+.017*max(0,min(S,137800)-79409):f=='ABP'?.0813*max(0,min(S,137800)-19200)+.0036*max(0,min(S,137800)-29700):f=='PMT'?.2798*.3674*max(0,min(S,99321)-19172):f=='PFV'?.1106*max(0,min(S,79409)-17283):0;
 const t=L-pe,ahk=t<=29736?3115:t>=78426?0:max(0,3115-.06398*(t-29736)),ak=t<11965?.08324*t:t<25845?996+.31009*(t-11965):t<45592?5300+.0195*(t-25845):t<132920?max(0,5685-.0651*(t-45592)):0;
 return out(max(0,br(t,[[38883,.3575],[78426,.3756],[INF,.495]])-ahk-ak),0,pe,1884)},
US(L,rule,rent,e){const c=e.city;let pe=0,ss=true;
 if(rule=='us_nyc_teacher')pe=L*step(L,[[45000,.03],[55000,.035],[75000,.045],[100000,.0575]],.06);
 else if(rule=='us_hisd_teacher'){pe=L*.0825;ss=false}else if(rule=='us_asrs_teacher')pe=L*.1198;else if(rule=='us_calstrs_teacher'){pe=L*.10205;ss=false}
 const fed=br(max(0,L-pe-16100),[[12400,.1],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[INF,.37]]);
 let st=0,x=0;
 if(c=='nyc'){const t=max(0,L-8000);st=br(t,[[8500,.039],[11700,.044],[13900,.0515],[80650,.054],[215400,.059],[1077550,.0685],[5e6,.0965],[2.5e7,.103],[INF,.109]]);
  if(L>25e6)st=t*.109;else if(L>107650&&t<=215400)st+=(t*.059-st)*min(1,(L-107650)/50000);else if(t>215400&&t<=1077550)st+=567+2047*min(1,(L-215400)/50000);else if(t>1077550&&t<=5e6)st+=2614+30171.4*min(1,max(0,L-1077550)/50000);else if(t>5e6)st+=32785.4+32500*min(1,max(0,L-5e6)/50000);
  st+=br(t,[[12000,.03078],[25000,.03762],[50000,.03819],[INF,.03876]]);if(rule=='us_private')x=min(L*.00432,411.91)+min(L*.005,31.2)}
 else if(c=='phx')st=max(0,L-16100)*.025;
 else if(c=='sf'){const t=max(0,L-pe-5900);st=max(0,br(t,[[11456,.01],[27157,.02],[42861,.04],[59498,.06],[75197,.08],[384109,.093],[460927,.103],[768213,.113],[INF,.123]])+max(0,t-1e6)*.01-158);if(rule=='us_private')x=L*.013}
 return out(fed+st,(ss?min(L,184500)*.062:0)+L*.0145+max(0,L-200000)*.009+x,pe,1672)},
CA(L,rule,rent,e){const cpp=.0595*max(0,min(L,74600)-3500),c2=.04*max(0,min(L,85000)-74600),ei=.0163*min(L,68900),pe=rule=='ca_otpp'?.104*min(L,74600)+.12*max(0,L-74600):rule=='ca_bctpp'?.1117*L:0;
 const cr=cpp*4.95/5.95,t=L-pe-(cpp-cr)-c2,fed=max(0,br(t,[[58523,.14],[117045,.205],[181440,.26],[258482,.29],[INF,.33]])-.14*(16452-1623*min(1,max(0,(t-181440)/77042))+cr+ei+min(1501,L)));let p;
 if(e.prov=='on'){p=max(0,br(t,[[53891,.0505],[107785,.0915],[150000,.1116],[220000,.1216],[INF,.1316]])-.0505*(12989+cr+ei));
  p+=.2*max(0,p-5818)+.36*max(0,p-7446)+(t<=20000?0:t<=36000?min(300,.06*(t-20000)):t<=48000?min(450,300+.06*(t-36000)):t<=72000?min(600,450+.25*(t-48000)):t<=200000?min(750,600+.25*(t-72000)):min(900,750+.25*(t-200000)))}
 else p=max(0,br(t,[[50363,.056],[100728,.077],[115648,.105],[140430,.1229],[190405,.147],[265545,.168],[INF,.205]])-.056*(13216+cr+ei));
 return out(fed+p,cpp+c2+ei,pe)},
DE(L,rule,rent,e){const rv=.093*min(L,101400),av=.013*min(L,101400),kv=(.073+.0145)*min(L,69750),pv=((e.land=='sn'?.023:.018)+.006)*min(L,69750),x=floor(L-1230-36-rv-kv*.96-pv);
 const y=(x-12348)/1e4,z=(x-17799)/1e4,est=x<=12348?0:x<=17799?floor((914.51*y+1400)*y):x<=69878?floor((173.1*z+2397)*z+1034.87):x<=277825?floor(.42*x-11135.63):floor(.45*x-19470.38);
 return out(est+(est<=20350?0:min(.055*est,.119*(est-20350))),rv+av+kv+pv)},
KR(L){const npn=.0475*min(L/12,6.48e6)*12,hi=min(.03595*L/12,9183480/2)*12,ltc=hi*.1314,ei=.009*L;
 const e=min(L<=5e6?.7*L:L<=15e6?3.5e6+.4*(L-5e6):L<=45e6?7.5e6+.15*(L-15e6):L<=1e8?12e6+.05*(L-45e6):14.75e6+.02*(L-1e8),20e6),b=L-e-1.5e6-npn;
 const cap=L<=33e6?740000:L<=70e6?max(740000-(L-33e6)*.008,660000):L<=120e6?max(660000-(L-70e6)/2,500000):max(500000-(L-120e6)/2,200000);
 const net=(tb,std)=>{const t=br(max(tb,0),[[14e6,.06],[50e6,.15],[88e6,.24],[150e6,.35],[300e6,.38],[500e6,.4],[1e9,.42],[INF,.45]]),c=t<=1.3e6?.55*t:715000+.3*(t-1.3e6);return max(t-min(c,cap)-std,0)};
 return out(min(net(b-hi-ltc-ei,0),net(b,130000))*1.1,npn+hi+ltc+ei)},
NZ(L){let t=br(L,[[15600,.105],[53500,.175],[78100,.3],[180000,.33],[INF,.39]]);if(L>=24000&&L<=70000)t-=max(0,520-max(0,L-66000)*.13);return out(max(t,0),.0175*min(L,156641))},
SG(L,rule,rent,e){const ow=min(e.m,8000)*12,aw=max(L-e.m*12,0),pe=.2*(ow+min(aw,max(0,102000-ow)));
 return out(br(max(L-1000-pe,0),[[20000,0],[30000,.02],[40000,.035],[80000,.07],[120000,.115],[160000,.15],[200000,.18],[240000,.19],[280000,.195],[320000,.2],[500000,.22],[1e6,.23],[INF,.24]]),0,pe)}};
// 薪資跟該列的典型薪資不同時，按比例調整跟薪資連動的參數（臺灣教師的本薪與保險俸額，日本和新加坡的月薪；獎金占比維持不變）
const scale=(e,k)=>{if(!e||k==1||!('m'in e))return e||{};const o={...e};for(const n of['m','ins','base'])if(n in o)o[n]*=k;return o};
(typeof window=='undefined'?globalThis:window).taxOf=(cc,L,rule,rent,e,k=1)=>T[cc](L,rule,rent,scale(e,k))}
