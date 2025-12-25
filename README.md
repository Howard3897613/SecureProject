# 資訊安全期末專案展示 (Secure Project Showcase)

> 一個展示關鍵網頁應用程式安全原則的 Next.js 與 Firebase 入門專案。

本專案是一個兼具實作與教育意義的展示平台，旨在闡述常見的網頁漏洞，並示範如何運用現代化的最佳實踐來有效緩解這些風險。專案採用 Next.js、Firebase 及 Google Gemini AI 打造，為期望建構更安全應用程式的開發者，提供互動式的範例與清晰的說明。

## 核心概念展示

應用程式的各個部分，分別對應一項關鍵的網站安全領域：

*   **🔒 驗證與授權 (Authentication & Authorization):**
    使用 **Firebase Authentication** 實現安全的用戶註冊、登入與會話管理機制。同時，專案也示範了如何透過嚴謹的後端所有權驗證，來防堵如「不安全的直接物件引用 (IDOR)」這類的授權漏洞。

*   **🛡️ 前端漏洞緩解 (Frontend Vulnerability Mitigation):**
    提供互動式範例與緩解策略，以應對常見的前端攻擊，包含：
    *   **跨網站指令碼 (XSS):** 展示惡意腳本如何被植入，以及如何防禦。
    *   **點擊劫持 (Clickjacking):** 示範使用者如何被誘騙執行非預期的操作，以及如何使用內容安全政策 (CSP) 標頭來防範。
    *   **中間人攻擊 (MitM):** 解釋攻擊者如何攔截通訊，並強調強制使用 HTTPS 的重要性。

*   **🗃️ 資料庫安全 (Database Security):**
    保護資料完整性與可用性的最佳實踐，特色包含：
    *   **穩健的備份與還原策略:** 包括每日自動備份、安全的異地儲存及特定時間點還原 (PITR)。
    *   **資料加密:** 確保資料在傳輸過程 (in transit) 和靜態儲存 (at rest) 時都受到保護。

*   **🤖 AI 驅動的安全稽核 (AI-Powered Security Auditing):**
    本專案的獨特功能，它使用由 Gemini API 驅動的 Genkit AI 流程，來分析應用程式的原始碼，並提供具體可行的安全強化建議。

## 專案成員

*   411630519 陳庭浩 *主開發
*   411630279 林峰彬
*   411630543 廖則宇

## 開始使用 (Getting Started)

請依照以下步驟在您的本機電腦上設定並執行開發環境。

### 1. 安裝

首先，使用 npm 安裝所有專案依賴套件：

```bash
npm install
```

### 2. 設定環境變數

本專案的 AI 安全稽核功能需要使用 Google 的 Gemini API。您必須取得一組 API 金鑰並進行設定。

1.  在專案的根目錄下，建立一個名為 `.env.local` 的檔案。
2.  將您的 API 金鑰加入該檔案中：
    ```
    GOOGLE_API_KEY="請在此貼上您的API金鑰"
    ```
3.  您可以從 [Google AI Studio](https://aistudio.google.com/app/apikey) 產生一組免費的 API 金鑰。

### 3. 啟動開發伺服器

在安裝完依賴套件並設定好環境變數後，執行以下指令來啟動開發伺服器：

```bash
npm run dev
```

在您的瀏覽器中開啟 [http://localhost:9003](http://localhost:9003) 即可看到成果。
