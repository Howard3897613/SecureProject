
"use server";

import { analyzeSecuritySuggestions } from "@/ai/flows/analyze-security-suggestions";
import { generateProjectDocumentation } from "@/ai/flows/generate-project-documentation";

export async function runSecurityAnalysis(suggestions: string) {
  try {
    const result = await analyzeSecuritySuggestions({ suggestions });
    return result.analysis;
  } catch (error) {
    console.error("Error in runSecurityAnalysis:", error);
    return "分析建議時發生錯誤。請檢查伺服器日誌。";
  }
}

export async function runDocumentationGeneration() {
  const fileStructure = `
/src
├── app
│   ├── (main)
│   │   ├── layout.tsx
│   │   ├── page.tsx (Dashboard)
│   │   ├── vulnerabilities/page.tsx
│   │   ├── audit/page.tsx
│   │   ├── database/page.tsx
│   │   ├── documentation/page.tsx
│   │   └── report/page.tsx
│   ├── layout.tsx (Root Layout)
│   └── globals.css
├── components
│   ├── main-sidebar.tsx
│   ├── page-header.tsx
│   └── ui/ (ShadCN components)
├── lib
│   └── utils.ts
└── ai
    └── flows/
        ├── analyze-security-suggestions.ts
        └── generate-project-documentation.ts
`;

  const input = {
    projectOverview: "一個用於大學資訊安全課程的 Next.js 應用程式。它展示了常見的網頁漏洞及其緩解措施，並包括用於安全稽核和文件的 AI 驅動工具。該專案旨在架構良好、易於閱讀且安全，滿足課程要求。",
    fileStructure: fileStructure,
    securityDesign: "該專案實作了涵蓋後端和前端的全面安全策略。它專注於透過安全的編碼實踐、正確的設定和利用現代框架功能來預防常見漏洞。",
    backendSecurityDesigns: `
- SQL 注入預防：使用參數化查詢（預備語句）來防止惡意 SQL 的執行。
- 跨網站指令碼 (XSS) 清理：在後端清理使用者輸入，以防止儲存和呈現惡意腳本。
- 驗證繞過預防 (RBAC)：實作基於角色的存取控制，以確保使用者只能存取適合其角色的資料並執行相應的操作。
- 跨站請求偽造 (CSRF) 權杖：使用反 CSRF 權杖來驗證更改狀態的請求源自應用程式自己的 UI。
- 不安全的直接物件參考 (IDOR) 檢查：驗證使用者是否有權存取他們正在請求的特定物件，而不僅僅是他們是否已通過身份驗證。
    `,
    frontendSecurityDesigns: `
- 跨網站指令碼 (XSS) 緩解：利用 React 在元件中呈現資料時的自動跳脫功能，以防止基於 DOM 的 XSS。
- 點擊劫持預防：使用 'X-Frame-Options' 和 'Content-Security-Policy: frame-ancestors' HTTP 標頭，以防止網站在惡意 iframe 中被嵌入。
- 中間人 (MitM) 攻擊預防：對所有通訊強制使用 HTTPS，並使用 HSTS 標頭確保瀏覽器僅透過安全通道連接。
    `,
    potentialOptimizations: `
- 速率限制和暴力破解保護：為防止 DoS 和暴力破解登入攻擊，在關鍵端點上實作速率限制。
- 全面的內容安全策略 (CSP)：實作嚴格的 CSP 來將受信任的腳本、樣式和其他資源來源列入白名單，為防禦 XSS 提供強大的深度防禦。
    `,
    databaseDesign: `
- 結構設計：採用最小權限等原則，使用不同的角色（'admin', 'user'）來控制資料存取。
- 資料加密：使用強對稱演算法（如 AES-256-GCM）對靜態的敏感資料（例如病患記錄）進行加密，每個記錄都有一個唯一的 IV。密碼不以純文字儲存；而是使用加鹽的雜湊值。
- SQL 結構範例：
  CREATE TABLE users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      username VARCHAR(255) UNIQUE NOT NULL,
      hashed_password VARCHAR(255) NOT NULL,
      role ENUM('admin', 'user') NOT NULL DEFAULT 'user'
  );
  CREATE TABLE patient_records (
      id INT PRIMARY KEY AUTO_INCREMENT,
      user_id INT,
      encrypted_record_data TEXT NOT NULL,
      iv VARCHAR(255) NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
  );
    `,
  };

  try {
    const result = await generateProjectDocumentation(input);
    return result.documentation;
  } catch (error) {
    console.error("Error in runDocumentationGeneration:", error);
    return "生成文件時發生錯誤。請檢查伺服器日誌。";
  }
}
