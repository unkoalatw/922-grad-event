# 922/GRAD — 922 畢業系列活動網站

純黑白極簡風格（思源黑體超粗體 `Noto Sans TC 900` + Neo-Grotesque 英文排版）的 922 畢業活動整合頁面。

## 主要功能
- **活動時程 (`#programme`)**：畢業系列活動日程表與收藏篩選。
- **畢冊照片徵集 (`#photos`)**：支援 Google Drive 式拖曳／複選檔案／選擇資料夾、自動依座號命名（`922_<座號>_<分類>_<序號>`）、智慧壓縮與 3 路並行直傳至 Google Drive。
- **畢業影片剪輯徵選 (`#film`)**：組別規範、座號檔名預覽與即時票選。
- **922OS 專屬網站 (`#portal`)**：串接 `https://822os.vercel.app/`。
- **黑白畢業紀念通行證 (`#pass`)**：可自訂座號、身分與黑白光柵紋樣並下載 `720×1000` PNG。

## Vercel 部署方式
本專案為零相依純靜態網站，直接在 [Vercel](https://vercel.com/new) 匯入 `unkoalatw/922-grad-event`，無需任何 Build Command 即可上線。

## Google Drive 上傳後端
參考 `google-apps-script.gs` 部署為 Google Apps Script 網頁應用程式（執行身分：`Me`、存取權限：`Anyone`），並將 `/exec` 網址填入 `index.html` 的 `GAS_ENDPOINT`。
