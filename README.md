# Nuxt 4 + Quasar 專案骨架

此專案已整合 Quasar、Font Awesome v7、Nuxt i18n、Pinia 與 ESLint。首頁示範了預設 layout、共用元件及 composable。目前沒有實際的後端 API 或登入流程。

## 開始使用

Nuxt 4.7.1 要求 Node.js `^22.22.3`、`^24.15.0` 或 `>=26.0.0`。建議使用上述範圍內的版本。

```bash
npm ci
npm run dev
```

開發伺服器預設網址為 `http://localhost:3000`。其他指令：

| 指令                   | 用途                           |
| ---------------------- | ------------------------------ |
| `npm run lint`         | 執行 ESLint                    |
| `npm run lint:fix`     | 自動修正 ESLint 可修正的問題   |
| `npm run format`       | 使用 Prettier 整理程式碼與文件 |
| `npm run format:check` | 檢查 Prettier 格式，不修改檔案 |
| `npm run typecheck`    | 執行 Nuxt / Vue 型別檢查       |
| `npm test`             | 執行一次 Vitest 測試           |
| `npm run test:watch`   | 持續執行相關測試               |
| `npm run build`        | 建立正式環境產物               |
| `npm run preview`      | 預覽建置後的網站               |
| `npm run generate`     | 產生靜態網站                   |

## CI 與分支格式化

- 對 `main` 或 `master` 開啟／更新 PR 時，`.github/workflows/pr-ci.yml` 會依序執行 `npm ci`、格式檢查、ESLint、型別檢查、測試與正式建置。若要禁止未通過檢查的 PR 合併，需在 GitHub 分支保護規則中將 `verify` 設為必須通過的檢查。
- 每次推送到 `main` 或 `master`，`.github/workflows/format-branches.yml` 會執行 Prettier、ESLint、型別檢查、測試與建置。若格式有變更且檢查通過，workflow 會用 GitHub Actions bot 另推一個格式化 commit。這需要 GitHub Actions 對分支有寫入權限；若分支保護禁止 bot 推送，格式化 commit 會失敗，需改由 PR 提交格式化結果。
- 本機可先執行 `npm run format`。格式設定在 `.prettierrc.json`，產物與 lockfile 排除設定在 `.prettierignore`。

## 專案結構

| 路徑                 | 用途                                                     |
| -------------------- | -------------------------------------------------------- |
| `app/pages/`         | 路由頁面；目前有首頁 `index.vue`                         |
| `app/layouts/`       | 共用頁面外框；目前有 `default.vue`                       |
| `app/components/`    | 可重用的 Vue 元件；目前有 `AppHeader.vue`                |
| `app/composables/`   | 共用 Composition API 邏輯；目前有 `useLocalizedTitle.ts` |
| `app/api/`           | 前端 API 請求函式；目前尚無端點實作                      |
| `app/store/`         | Pinia store；目前尚無 store 實作                         |
| `i18n/locales/`      | 各語系的翻譯檔                                           |
| `app/assets/images/` | 交由建置工具處理的圖片                                   |
| `public/images/`     | 需要固定公開網址的圖片                                   |
| `tests/`             | Vitest 測試；目前檢查翻譯鍵與內容                        |
| `server/api/`        | 未來若使用 Nuxt 伺服器 API，路由放在此處；目前尚未建立   |

`app/app.vue` 透過 `<NuxtLayout><NuxtPage /></NuxtLayout>` 顯示頁面。新頁面預設使用 `app/layouts/default.vue`；其他 layout 可在頁面中以 `definePageMeta({ layout: '名稱' })` 指定，layout 使用 `<slot />` 顯示頁面內容。

## UI、翻譯與圖片

- Quasar 元件的預設圖示集為 Font Awesome v7，例如 `<QIcon name="fa-solid fa-house" />`。相關設定在 `nuxt.config.ts`。
- 預設語系為 `zh-TW`。`i18n/locales/zh-TW.json` 與 `en-US.json` 分開維護；新增語系時在 `nuxt.config.ts` 的 `i18n.locales` 登記檔案。
- 元件使用的建置圖片放在 `app/assets/images/`，引用方式如 `~/assets/images/logo.png`。固定網址圖片放在 `public/images/`，引用方式如 `/images/og-image.png`。兩種路徑是範例，目錄目前沒有這些圖片。
- 內容圖片提供描述性 `alt`；純裝飾圖片使用 `alt=""`。目前尚未為圖片目錄或 `alt` 加入強制檢查。

## 程式規範與檢查範圍

- 前端網路請求集中在 `app/api/`。API 函式的參數與回傳值需標註型別；使用 `$fetch` 或 `useFetch` 時需提供回應泛型。頁面若要載入 SSR 資料，可用 `useAsyncData` 呼叫 `app/api/` 中的函式。
- Pinia store 定義在 `app/store/`，`nuxt.config.ts` 已設定此目錄的自動匯入。
- 可重用的 composable 慣例上使用 `useXxx.ts` 與具名匯出；這項命名慣例目前由文件約定，未由 lint 強制。
- Vue 元件若需要程式邏輯，使用 `<script setup lang="ts">`；目前的 lint 禁止 Options API，但沒有強制每個元件都寫 `<script>` 或 `lang="ts"`。DOM 元素使用 template ref，不使用 `querySelector` 等搜尋方法或 jQuery；`app/` 也禁止匯入 `jquery`。
- `app/` 的靜態 import 不可指向 `server/`。`app/middleware/` 與 `app/plugins/` 中會於 SSR 執行的檔案不可直接使用 `window`、`document`；僅在瀏覽器執行的 plugin 可使用 `.client.ts`。
- Vue 模板禁止 `v-html`。TypeScript 明寫 `any` 會報錯；確有必要時，針對單行停用規則並以 `--` 附上原因。優先使用 `unknown`。

執行 `npm run lint` 與 `npm run typecheck` 檢查程式。Lint 僅能檢查它能辨識的語法與檔案，不能保證所有 API 請求、密鑰或憑證用法都已被涵蓋。

## 測試規範

- 使用 Vitest，測試檔命名為 `*.test.ts`，放在 `tests/` 或與被測模組同目錄。測試要驗證可觀察的行為與失敗情境，避免只重述實作或把私有細節寫死。
- 新增或修改 `app/api/`、composable、store 中的邏輯時，為重要成功與失敗路徑補單元測試。外部 API 呼叫使用 mock，不依賴正式服務。
- 新增登入、refresh token 或權限流程時，另補整合測試，覆蓋 401、同時請求、重試次數、refresh 失敗與登出；cookie 與 CSRF 行為須在伺服器／端到端層級驗證。
- 目前的 `tests/locales.test.ts` 檢查中英文翻譯鍵一致且沒有空白翻譯。CI 會執行 `npm test`；目前尚未安裝 Nuxt 元件測試或瀏覽器端到端測試工具。

## 驗證設計（尚未實作）

依 [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) 與 [CSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) 指引：

- Session ID、access token、refresh token 等憑證不放入 `localStorage` 或 `sessionStorage`。由伺服器設定驗證 cookie；使用 HTTPS、`HttpOnly`、`Secure`，並依跨站需求選擇 `SameSite=Strict` 或 `Lax`。適用時使用 `__Host-` 前綴、`Path=/` 且不設定 `Domain`。
- 前端 JavaScript 不讀寫驗證 cookie；`useCookie` 僅用於可由 JavaScript 存取的非敏感 cookie。
- 若要做 refresh token，更新、輪替、撤銷與登出失效由後端實作。使用 cookie 驗證的狀態變更請求需有 CSRF 防護；`SameSite` 不應是唯一防護。含敏感驗證資料的回應設定 `Cache-Control: no-store`。

ESLint 目前只針對檔名包含 `auth`、`login`、`token`、`session`、`refresh` 等字樣的檔案，限制直接存取 Web Storage 與 `document.cookie`。Cookie 屬性、CSRF、refresh 流程及登出撤銷仍須由後端實作與測試確認。

## 授權

本專案以 [MIT License](LICENSE) 授權。
