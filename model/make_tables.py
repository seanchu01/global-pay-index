# 主分數＝單身租一個房間（含工時，2026-12-23 起）；整間一房版、家庭平均版、退休金當收入版並列
import csv
from collections import OrderedDict
rows=list(csv.DictReader(open('results.csv',encoding='utf-8-sig')))
out=[]
for r in rows:
    d={}
    for k,v in r.items():
        try:
            f=float(v); d[k]=round(f,2) if abs(f)<1000 else round(f)
        except: d[k]=v
    out.append(d)
with open('總表_明細.csv','w',encoding='utf-8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=list(out[0].keys())); w.writeheader(); w.writerows(out)
piv=OrderedDict()
for r in rows:
    k=(r['城市'],r['國家'],r['職業'])
    p=piv.setdefault(k,{'st':set(),'sf':set(),'so':set(),'src':r['主要來源']})
    if r['年資']=='全體':
        # 全體員工中位數（年資＝"全體"，2026-12-24 加入，主比較）：分數與狀態另開欄位，既有欄位不變
        p['a']=dict(m=round(float(r['舒適分數含工時(主分數)']),1),p=round(float(r['舒適分數']),1),f=round(float(r['家庭平均 含工時']),1),
                    r=round(float(r['退休金當收入 含工時']),1),o=round(float(r['整間一房 含工時']),1),
                    st=r['狀態'],sf=r['狀態_家庭平均'],so=r['狀態_整間一房'],k=r['全體口徑'],src=r['主要來源'],lo=r['稅前年收低'],hi=r['稅前年收高'])
        continue
    y=str(int(float(r['年資'])))
    if y=='0':
        # 新鮮人（年資 0，2026-12-24 加入）：分數與狀態另開欄位，不併入既有 3／5／10 年的狀態
        p['n']=dict(m=round(float(r['舒適分數含工時(主分數)']),1),p=round(float(r['舒適分數']),1),f=round(float(r['家庭平均 含工時']),1),
                    r=round(float(r['退休金當收入 含工時']),1),o=round(float(r['整間一房 含工時']),1),
                    st=r['狀態'],sf=r['狀態_家庭平均'],so=r['狀態_整間一房'],k=r['新鮮人口徑'],src=r['主要來源'])
        continue
    p.setdefault('src0',r['主要來源'])   # 來源取第一個 3／5／10 年列（新鮮人列排在前面）
    p['m'+y]=round(float(r['舒適分數含工時(主分數)']),1); p['p'+y]=round(float(r['舒適分數']),1); p['st'].add(r['狀態']); p['sf'].add(r['狀態_家庭平均']); p['f'+y]=round(float(r['家庭平均 含工時']),1); p['r'+y]=round(float(r['退休金當收入 含工時']),1); p['o'+y]=round(float(r['整間一房 含工時']),1); p['so'].add(r['狀態_整間一房'])
with open('總表_主分數.csv','w',encoding='utf-8',newline='') as f:
    w=csv.writer(f); w.writerow(['城市','國家','職業','主分數 3年','主分數 5年','主分數 10年','不含工時 3年','不含工時 5年','不含工時 10年','家庭平均版 3年','家庭平均版 5年','家庭平均版 10年','退休金當收入 3年','退休金當收入 5年','退休金當收入 10年','整間一房 3年','整間一房 5年','整間一房 10年','資料狀態','資料狀態_家庭平均','資料狀態_整間一房','主要來源','主分數 新鮮人','不含工時 新鮮人','家庭平均版 新鮮人','退休金當收入 新鮮人','整間一房 新鮮人','資料狀態_新鮮人','資料狀態_新鮮人_家庭平均','資料狀態_新鮮人_整間一房','新鮮人口徑','新鮮人來源','主分數 全體','不含工時 全體','家庭平均版 全體','退休金當收入 全體','整間一房 全體','資料狀態_全體','資料狀態_全體_家庭平均','資料狀態_全體_整間一房','全體口徑','全體來源','全體 稅前年收低','全體 稅前年收高'])
    for (c,n,o),p in piv.items():
        w.writerow([c,n,o,p['m3'],p['m5'],p['m10'],p['p3'],p['p5'],p['p10'],p['f3'],p['f5'],p['f10'],p['r3'],p['r5'],p['r10'],p['o3'],p['o5'],p['o10'],*('待查證' if '待查證' in p[k] else '已確認' for k in ('st','sf','so')),p['src0'],
                   *((p['n'][k] for k in ('m','p','f','r','o','st','sf','so','k','src')) if 'n' in p else ['']*10),
                   *((p['a'][k] for k in ('m','p','f','r','o','st','sf','so','k','src','lo','hi')) if 'a' in p else ['']*12)])
print(len(rows),len(piv))
