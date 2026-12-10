# React Skeleton

後台前端骨架：以 Vite 產生 React 專案，並套用 `template/admin` 的樣板與 `lastest/admin/add_packages.sh` 的套件版本。

> 執行 `init_project.sh` 後，此 README 會被移除，產出的專案使用 Vite 產生的預設 README。

---

## 技術棧

| 分類 | 套件 | 版本 |
|------|------|------|
| 建構工具 | Vite | 8.3.8 |
| UI 框架 | React | 19.3.1 |
| UI 元件庫 | MUI (@mui/material) | 9.5.0 |
| 圖示 | @mui/icons-material | 9.5.0 |
| 圖示 | @tabler/icons-react | 3.51.0 |
| 路由 | react-router | 7.18.5 |
| 狀態管理 | Redux | 5.0.1 |
| 狀態管理 | react-redux | 9.3.1 |
| 非同步流程 | redux-saga | 1.6.0 |
| 狀態持久化 | redux-persist | 6.0.0 |
| HTTP | axios | 1.21.1 |
| 表單 | Formik | 2.4.9 |
| 驗證 | Yup | 1.7.1 |
| 動畫 | framer-motion | 14.14.0 |
| 圖表 | ApexCharts | 8.8.2 |
| Linter | oxlint | 1.93.0 |
| 單元測試 | Vitest | 5.1.0 |
| E2E 測試 | Playwright | 1.49.0 |

---

## 建立新專案

### 前置需求

- Node.js 22+
- npm（建立 Vite 專案）
- yarn（安裝套件）

### 步驟

```bash
# 在骨架根目錄執行，將 my-app 替換為實際的專案名稱
bash lastest/admin/init_project.sh my-app
```

執行後 `init_project.sh` 會依序：

1. 以 `npm create vite@9.3.4` 建立 React 專案
2. 刪除預設 `src/`，複製 `template/admin/` 覆蓋為專案原始碼
3. 複製 `template/vite/vite.config.js`
4. 執行 `add_packages.sh`，以 yarn 安裝固定版本套件
5. 複製 `.github/` 工作流程與 Issue 範本
6. 複製 `.env.example` 為 `.env`
7. 移除 `template/`、`lastest/`、`README.md`，將內容移至根目錄

### 初始化後的必要設定

編輯 `.env` 填入後端 API 位址：

```
VITE_DOMAIN_URL=https://your-api-domain.com
```

---

## 專案結構（template/admin/）

初始化後 `template/admin/` 的內容會成為產出專案的 `src/`。

```
src/
├── main.jsx                # 應用程式進入點
├── App.jsx                 # 根元件，注入 Theme 與 GlobalLoader
├── config.js               # 全域設定（basename、defaultPath、主題參數）
├── index.css               # 全域樣式
│
├── actions/                # Redux action creators
│   ├── authActions.js      # 登入、登出、token 更新
│   ├── customizationActions.js  # 主題客製化
│   ├── globalAreaActions.js     # 全域 UI 狀態（loading 等）
│   └── taskActions.js      # 任務列表
│
├── apis/                   # Axios 封裝
│   ├── index.js            # axios instance（讀取 VITE_DOMAIN_URL）
│   ├── interceptors.js     # response 攔截：401 → 自動登出
│   ├── auth.js             # 登入 / 登出 API
│   └── tasks.js            # 任務 CRUD API
│
├── constants/
│   ├── actionTypes.js      # Redux action type 常數
│   └── index.js            # UI 常數（gridSpacing、drawerWidth）
│
├── reducers/               # Redux reducers
│   ├── index.js            # rootReducer
│   ├── initialState.js     # 初始狀態
│   ├── authReducer.js      # 認證狀態（token、user、isAuthenticated）
│   ├── customizationReducer.js  # 主題設定
│   ├── fetchingReducer.js  # 全域 loading 狀態
│   └── taskReducer.js      # 任務列表
│
├── sagas/                  # Redux-Saga 非同步流程
│   ├── index.js            # rootSaga
│   ├── watcher.js          # takeEvery / takeLatest 監聽
│   ├── authSagas.js        # 登入、登出流程
│   ├── taskSagas.js        # 任務 CRUD 流程
│   └── sagaErrorHandler.js # Saga 統一錯誤處理
│
├── store/
│   └── configureStore.js   # Redux store + redux-persist + redux-saga 組裝
│
├── middlewares/
│   └── fetchingMiddleware.js  # 自動管理 fetching 狀態的 middleware
│
├── routes/
│   ├── index.js            # useRoutes 組裝所有路由
│   ├── MainRoutes.jsx      # 主要路由（需登入）
│   └── AuthenticationRoutes.jsx  # 認證路由（登入、註冊）
│
├── screens/                # 頁面元件（index.js + view.jsx 分離）
│   ├── DashboardScreen/    # 儀表板（含 ApexCharts 示例圖表）
│   ├── LoginScreen/        # 登入頁
│   ├── RegisterScreen/     # 註冊頁
│   ├── TaskScreen/         # 任務管理範例頁
│   ├── SampleScreen/       # 空白範例頁
│   ├── UtilsTypographyScreen/   # MUI 字型展示
│   ├── UtilsColorScreen/        # MUI 色彩展示
│   ├── UtilsShadowScreen/       # MUI 陰影展示
│   ├── UtilsMaterialIconsScreen/  # Material Icons 展示
│   └── UtilsTablerIconsScreen/    # Tabler Icons 展示
│
├── layout/
│   ├── MainLayout/         # 主要版型（Header + Sidebar + 內容區）
│   │   ├── Header/         # 頂部列（搜尋、通知、使用者選單）
│   │   ├── Sidebar/        # 側邊選單（依 menu-items 渲染）
│   │   └── LogoSection/    # Logo，點擊返回首頁
│   ├── MinimalLayout/      # 最小版型（僅用於認證頁面）
│   ├── Customization/      # 右側主題客製化面板
│   └── NavigationScroll.js # 路由切換時自動捲回頂部
│
├── menu-items/             # 側邊選單定義
│   ├── index.js            # 合併所有群組
│   ├── dashboard.js        # 儀表板群組
│   ├── utilities.js        # 工具頁群組
│   └── other.js            # 其他群組（範例頁）
│
├── components/             # 共用元件
│   ├── AuthCardWrapper.jsx  # 認證頁面卡片容器
│   ├── AuthWrapper1.js      # 認證頁面左側圖案背景
│   ├── GlobalLoader.jsx     # 全域 loading overlay
│   └── ProtectedRoute.jsx  # 路由守衛（未登入跳轉 /login）
│
├── ui-component/           # UI 基礎元件
│   ├── ApexChart.jsx        # ApexCharts 封裝（SSR 安全）
│   ├── ApexChartCore.jsx    # ApexCharts 核心動態載入
│   ├── Loadable.jsx         # React.lazy 加載元件（帶 Suspense）
│   ├── Loader.jsx           # 全頁載入指示器
│   ├── Logo.jsx             # Logo 元件
│   ├── cards/               # 卡片元件（MainCard、SubCard、AuthFooter）
│   │   └── Skeleton/        # 骨架屏（載入中佔位）
│   └── extended/            # 延伸元件（Avatar、Breadcrumbs、AnimateButton）
│
├── themes/                  # MUI 主題設定
│   ├── index.js             # themes(customization) 工廠函式
│   ├── palette.js           # 調色盤
│   ├── typography.js        # 字型設定
│   ├── compStyleOverride.js # 元件樣式覆寫
│   └── defaultTheme.js      # MUI 完整預設值明列（供自訂主題對照）
│
├── hooks/
│   └── useScriptRef.js      # 解決非同步操作後元件已卸載的問題
│
├── assets/                  # 靜態資源（圖片、SVG）
└── utils/                   # 工具函式
```

---

## 認證流程

```
使用者輸入帳密
  → Formik 驗證（Yup schema）
  → dispatch LOGIN_REQUEST
  → authSagas: 呼叫 apis/auth.js
  → 成功: 存入 token → dispatch LOGIN_SUCCESS → 跳轉 /dashboard/default
  → 失敗: dispatch LOGIN_FAILURE → 顯示錯誤訊息

API 回應 401
  → interceptors.js 攔截
  → dispatch SIGN_OUT → 清除 token → 跳轉 /login
```

redux-persist 設定 `blacklist: ['fetching', 'auth']`，token 不會持久化至 localStorage，關閉分頁後需重新登入。

---

## 新增頁面

### 1. 建立 Screen

```
src/screens/YourScreen/
  ├── index.js    # 連接 Redux state 與 dispatch
  └── view.jsx    # 純 UI 元件
```

### 2. 在路由中登記

```js
// routes/MainRoutes.jsx
const YourScreen = Loadable(lazy(() => import('screens/YourScreen')));

// children 加入：
{ path: 'your-path', element: <ProtectedRoute><YourScreen /></ProtectedRoute> }
```

### 3. 加入選單（選擇性）

```js
// menu-items/your-group.js
export default {
  id: 'your-group',
  title: '群組名稱',
  type: 'group',
  children: [
    {
      id: 'your-item',
      title: '頁面名稱',
      type: 'item',
      url: '/your-path',
      icon: IconYour,
    },
  ],
};
```

---

## 新增 API 串接

### 1. 建立 API 函式

```js
// apis/your.js
import { getServer } from './index';

export const fetchYourData = (params) =>
  getServer().get('/your-endpoint', { params });
```

### 2. 建立 Action

```js
// actions/yourActions.js
import types from 'constants/actionTypes';
export const fetchYourDataRequest = (params) => ({
  type: types.FETCH_YOUR_DATA_REQUEST,
  params,
});
```

### 3. 建立 Saga

```js
// sagas/yourSagas.js
import { call, put } from 'redux-saga/effects';
import { fetchYourData } from 'apis/your';

export function* fetchYourDataSaga({ params }) {
  try {
    const response = yield call(fetchYourData, params);
    yield put({ type: types.FETCH_YOUR_DATA_SUCCESS, data: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_YOUR_DATA_FAILURE, error });
  }
}
```

### 4. 在 watcher 中監聽

```js
// sagas/watcher.js
yield takeLatest(types.FETCH_YOUR_DATA_REQUEST, fetchYourDataSaga);
```

---

## E2E 測試（`e2e/`）

E2E 測試與主專案獨立，使用單獨的 `package.json`，初始化後 `e2e/` 保留在根目錄。

### 設定

```bash
cd e2e
cp .env.example .env
# 填入測試帳號：TEST_PHONE、TEST_PASSWORD
npm install
npx playwright install chromium
```

### 執行

```bash
# 在專案根目錄先啟動 dev server
yarn dev

# 另開終端機
cd e2e
npm test            # 執行全部測試
npm run test:web    # 只跑 web 專案
npm run report      # 開啟 HTML 報告
```

### 目錄結構

```
e2e/
├── playwright.config.js        # 設定（HTML + JUnit reporter，baseURL）
├── .env.example                # 環境變數範本
├── shared/
│   └── config/env.js           # 共用設定（baseUrl、testAccount）
└── web/
    ├── page-objects/
    │   └── LoginPage.js        # 登入頁 POM
    └── tests/
        └── auth/
            └── login.spec.js   # 登入流程測試
```

報告輸出：`e2e/playwright-report/`（HTML）、`e2e/test-results/results.xml`（JUnit）

---

## CI/CD

`.github/workflows/deploy-dev.yml` — PR 合併至 `develop` 分支時觸發：

1. 安裝套件（`yarn install --frozen-lockfile`）
2. 注入 `DEV_ENV` secret 為 `.env`
3. `yarn build` 產出靜態檔案
4. SCP 上傳至 dev server

需在 GitHub Actions secrets 設定：`DEV_ENV`、`DEV_USER_NAME`、`DEV_HOST`、`TARGET`

---

## 主題（Material UI Theme）

主題的完整預設值明列在 `template/admin/themes/defaultTheme.js`（產出專案中的位置為 `src/themes/defaultTheme.js`）。

- 此檔是 Material UI 官方預設主題的完整明列，可作為自訂主題的基底，**專案目前實際套用的是 Berry 主題**（`themes/index.js`，由 `App.js` 載入），`defaultTheme.js` 預設沒有被 App 使用。
- 對照版本：`@mui/material` 7.3.11 與專案使用的 9.5.0，兩者 `createTheme()` 的預設值經逐欄比對**完全相同**；9.5.0 僅多了內部欄位與 `motion.reducedMotion`（預設 `'never'`，檔案中未列出）。
- `themes/__tests__/defaultTheme.test.js` 會比對此檔與函式庫的 `createTheme()` 預設值，升級 MUI 後若預設值改變，測試會失敗。

官方文件：

| 主題 | 網址 |
|---|---|
| 預設主題 | https://mui.com/material-ui/customization/default-theme/ |
| 調色盤 | https://mui.com/material-ui/customization/palette/ |
| 字型 | https://mui.com/material-ui/customization/typography/ |
| 斷點 | https://mui.com/material-ui/customization/breakpoints/ |
| 間距 | https://mui.com/material-ui/customization/spacing/ |
| z-index | https://mui.com/material-ui/customization/z-index/ |
| 轉場動畫 | https://mui.com/material-ui/customization/transitions/ |
| 元件客製 | https://mui.com/material-ui/customization/theme-components/ |
| 暗色模式 | https://mui.com/material-ui/customization/dark-mode/ |

### 使用方式

以預設主題為基底，只覆寫需要改變的欄位：

```js
import { createTheme } from '@mui/material/styles';
import { defaultThemeOptions } from 'themes/defaultTheme';

const theme = createTheme({
  ...defaultThemeOptions,
  palette: { primary: { main: '#6a1b9a' } },
  typography: { ...defaultThemeOptions.typography, fontSize: 16 },
});
```

切換為暗色模式：

```js
const darkTheme = createTheme({
  ...defaultThemeOptions,
  palette: { mode: 'dark' },
});
```

注意：不要把 `defaultThemeOptions.palette` 展開後再改 `mode`，`text`、`background` 等亮色模式的明確數值會蓋過 `mode` 的計算結果。

---

## 相關資源

| 分類 | 資源 | 網址 |
|------|------|------|
| 建構 | Vite 文件 | https://vite.dev/guide/ |
| 建構 | @vitejs/plugin-react | https://github.com/vitejs/vite-plugin-react |
| UI | React 19 文件 | https://react.dev/ |
| UI | MUI 元件 | https://mui.com/material-ui/all-components/ |
| UI | MUI 系統（sx prop） | https://mui.com/system/getting-started/ |
| UI | Tabler Icons | https://tabler.io/icons |
| UI | Material Icons | https://mui.com/material-ui/material-icons/ |
| 路由 | React Router v7 | https://reactrouter.com/home |
| 狀態 | Redux Toolkit 文件 | https://redux.js.org/ |
| 狀態 | redux-saga 文件 | https://redux-saga.js.org/ |
| 狀態 | redux-persist | https://github.com/rt2zz/redux-persist |
| HTTP | Axios | https://axios-http.com/docs/intro |
| 表單 | Formik | https://formik.org/docs/overview |
| 驗證 | Yup | https://github.com/jquense/yup |
| 動畫 | Framer Motion | https://motion.dev/docs/react-quick-start |
| 圖表 | ApexCharts | https://apexcharts.com/docs/react-charts/ |
| Linter | oxlint | https://oxc.rs/docs/guide/usage/linter |
| 單元測試 | Vitest | https://vitest.dev/guide/ |
| 單元測試 | Testing Library | https://testing-library.com/docs/react-testing-library/intro/ |
| E2E | Playwright | https://playwright.dev/docs/intro |
| CI/CD | GitHub Actions | https://docs.github.com/en/actions |
