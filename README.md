# 922/GRAD — 922 畢業系列活動網站

純黑白極簡風格（思源黑體超粗體 `Noto Sans TC 900` + Neo-Grotesque 英文排版）的 922 畢業活動整合頁面。

## 主要功能
- **活動時程 (`#programme`)**：畢業系列活動日程表與收藏篩選。
- **畢冊照片徵集 (`#photos`)**：Google Drive 式拖曳／複選檔案／選擇資料夾、自動依座號命名（`922_<座號>_<分類>_<序號>`）、無 Base64、無壓縮原圖直傳 Google Drive。
- **畢業影片剪輯徵選 (`#film`)**：組別規範、座號檔名預覽與即時票選。
- **922OS 專屬網站 (`#portal`)**：串接 `https://822os.vercel.app/`。
- **黑白畢業紀念通行證 (`#pass`)**：可自訂座號、身分與黑白光柵紋樣並下載 `720×1000` PNG。

## Vercel + Google Drive 直傳設定（免 GAS）
本專案透過 `api/upload-session.js`（零相依 Node.js Serverless Function）向 Google Drive API v3 申請 Resumable Upload 網址，再由瀏覽器將原始檔案二進位直傳進指定資料夾：

1. 前往 Google Cloud Console 建立一個 **Service Account**，產生並下載 JSON 金鑰。
2. 到目標 Google Drive 資料夾（`1GsG3Q6JpJxcvgEoXCiqNafz2mLF1bhn5`）點選 **共用**，將該 Service Account 的 Email（`...@...iam.gserviceaccount.com`）設為 **編輯者（Editor）**。
3. 在 Vercel 專案設定 **Environment Variables**：
   - `GOOGLE_SERVICE_ACCOUNT_JSON`：貼上完整的 Service Account JSON 內容
   - `GOOGLE_DRIVE_FOLDER_ID`：`1GsG3Q6JpJxcvgEoXCiqNafz2mLF1bhn5`（未填亦會預設使用此 ID）
4. 重新 Deploy Vercel 即可啟用免登入、無壓縮原圖直傳。
