# 922/GRAD — 922 班畢業活動與徵集網站

922 班專屬畢業活動網站（純黑白 Neo-Grotesque + 思源黑體超粗體），包含活動時程、畢冊照片徵集（支援 Google Drive 風格多檔／資料夾拖放、座號自動重新命名、無 Base64、無畫質壓縮）、畢業影片剪輯徵選與活動報名。

## 上傳架構（922OS Serverless API）

本專案的畢冊照片徵集表單直接串接 `922OS` 的無伺服器相簿 API（詳見 `API_DOCS.md`）：

- **Endpoint**: `POST https://822os.vercel.app/api/photos`（可於 `index.html` 的 `API_BASE_URL` 調整）
- **Content-Type**: `multipart/form-data`（不使用 Base64，不壓縮原圖畫質）
- **傳送欄位**:
  - `album`: `922 畢冊照片徵集 · <分類>`
  - `author`: `922 #<座號>`
  - `caption`: `[922_<座號>_<分類>_<序號>.<ext>] <圖說>`
  - `file`: 原始檔案二進位內容（`XMLHttpRequest` 即時回報上傳進度）

## Vercel 部署

本專案為純靜態前端網站（`index.html`），可直接匯入 Vercel 部署，無需額外設定 GAS 或後端環境變數。
若 `922OS` API 部署於其他網域，請更新 `index.html` 中的 `API_BASE_URL`。
