# 貢獻指南 Contributing

English speakers: open an issue with one of the forms and we can take it from there. Pull requests in English are welcome too.

## 對數字的要求

1. 優先用政府或官方機構的統計，附上網址、表格名稱和資料年月。
2. 薪資要註明是中位數還是平均數、有沒有含獎金和加班費。
3. 有假設或換算的地方要寫出來，並標「待查證」。不確定時一律標「待查證」。
4. 不要貼上需要付費、登入或禁止轉載的原始檔案，附網址就好。
5. 不要放個人薪資單或任何能認出個人的資料。

## 新增一種職業

在 `model/model.py` 的 `OCCS` 加上職業名稱，再為每個城市用 `add(...)` 加 3、5、10 年資三列。網頁預設比較「全體員工中位數」：第 3n 節會把 5 年資那一列當成官方中位數照抄，如果你的 5 年資不是全體員工的中位數，請在那一節改用 `add_all(...)` 另外填，並選對口徑（官方中位數、換算中位數、估計、薪級表）。接著在 `web/i18n-en.js` 的 `occ` 補英文名稱。

## 新增一個城市

以已經有稅制的國家為例：

1. `model/model.py`：`CITIES` 加上城市層（匯率、房租、飲食、外食、交通水電通訊），`CITY_ORDER` 加上順序，再照同國其他城市補戶量、一房房租、醫療自付和 `CITY_STATUS`。分租一個房間的月租加在 `ROOM`，沒有資料就填 `None`，會沿用一房月租。
2. 同一檔案，用 `add(...)` 加上每個職業的薪資、週工時、休假天數、稅制規則、來源和狀態。
3. `tools/places.json`：加上經緯度、地圖分區、標籤方向（`t` 上、`b` 下、`l` 左、`r` 右、`bl` 左下、`br` 右下），已知偏誤沒有就填 `null`。
4. `web/i18n-en.js`：補城市名和來源的英文，待查證的城市還要在 `why` 補原因。
5. `docs/sources-and-verification.md`：在最後加一節，寫下來源和你怎麼核對。

## 新增一個國家

除了上面的步驟，還要：

1. 在 `model/model.py` 寫稅制函式並加進 `TAX_FN`，算單身、無扶養的所得稅、社會保險、強制退休金和個人健保。
2. 在 `web/tax.js` 寫同樣的規則。`npm run check` 會用 9 種薪資水準逐列核對兩邊。
3. 在 `web/index.html` 的 `NAMES` 和 `web/i18n-en.js` 的 `country` 補國名。
4. 如果城市落在現有四個地圖分區外，在 `tools/build.cjs` 加一個分區，並在 `web/i18n-en.js` 的 `region` 補英文。該國的外框要變深色，把它的 ISO 數字代碼加進 `covered`。

## 送出前

執行 `npm run build` 和 `npm run check`，全部通過後，把重新產生的 CSV、`data.js` 和 `map.js` 一起提交。

提交的程式採 MIT 授權，數據和文件採 CC BY 4.0 授權。Code you submit is licensed under MIT; data and documentation under CC BY 4.0.
