# 由 check.cjs 執行：python3 export_tax.py <模型資料夾> <輸出 json> [--check]
# 匯出每列的稅制規則與參數給 build.cjs；--check 另存不同薪資下的稅額，給 check_tax.cjs 核對。
import json, sys
src, out = sys.argv[1], sys.argv[2]
sys.dont_write_bytecode = True
sys.path.insert(0, src)
import model as M
KEY = {"月薪": "m", "保險俸額": "ins", "公保費率": "rate", "本薪": "base"}
idx = {c: i for i, c in enumerate(M.CITY_ORDER)}
rows, checks = [], []
for r in sorted(M.ROWS, key=lambda r: (idx[r["city"]], M.OCCS.index(r["occ"]), -1 if r["yrs"] == "全體" else r["yrs"])):
    c = M.CITIES[r["city"]]
    e = {KEY.get(k, k): v for k, v in r["extra"].items()}
    rows.append([r["city"], r["occ"], r["yrs"], r["rule"], e])
    if "--check" in sys.argv:
        # 倍數要大到超過各國最高稅率級距和保費上限（紐約州最高級距是 2,500 萬美元）
        for k in (0.25, 0.5, 0.8, 1, 1.25, 1.7, 2.5, 3.2, 4, 6, 8, 12, 20, 40, 100, 1000):
            ex = {n: v * k if n in ("月薪", "保險俸額", "本薪", "m") else v for n, v in r["extra"].items()}
            L = r["gross"] * k
            t = M.TAX_FN[c["country"]](L, r["rule"], c["housing"], ex)
            checks.append([c["country"], L, r["rule"], c["housing"], e, k, t["income_tax"], t["social"], t["pension"], t["health"]])
json.dump(dict(rows=rows, checks=checks), open(out, "w", encoding="utf-8"), ensure_ascii=False)
