
"use server";

import { analyzeSecuritySuggestions } from "@/ai/flows/analyze-security-suggestions";
import { generateProjectDocumentation } from "@/ai/flows/generate-project-documentation";

export async function runSecurityAnalysis(suggestions: string) {
  try {
    const result = await analyzeSecuritySuggestions({ suggestions });
    return result.analysis;
  } catch (error) => {
    console.error("Error in runSecurityAnalysis:", error);
    return "An error occurred while analyzing the suggestions. Please check the server logs.";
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
    projectOverview: "A Next.js application for a university Information Security course. It demonstrates common web vulnerabilities and their mitigations, and includes AI-powered tools for security auditing and documentation. The project is designed to be well-architected, readable, and secure, fulfilling the requirements of the course.",
    fileStructure: fileStructure,
    securityDesign: "The project implements a comprehensive security strategy covering both backend and frontend. It focuses on preventing common vulnerabilities through secure coding practices, proper configuration, and leveraging modern framework features.",
    backendSecurityDesigns: `
- SQL Injection Prevention: Uses parameterized queries (prepared statements) to prevent malicious SQL from being executed.
- Cross-Site Scripting (XSS) Sanitization: Sanitizes user input on the backend to prevent malicious scripts from being stored and rendered.
- Authentication Bypass Prevention (RBAC): Implements Role-Based Access Control to ensure users can only access data and perform actions appropriate for their role.
- Cross-Site Request Forgery (CSRF) Tokens: Uses anti-CSRF tokens to validate that state-changing requests originate from the application's own UI.
- Insecure Direct Object Reference (IDOR) Checks: Verifies that a user is authorized to access the specific object they are requesting, not just that they are authenticated.
    `,
    frontendSecurityDesigns: `
- Cross-Site Scripting (XSS) Mitigation: Leverages React's automatic escaping of data rendered in components to prevent DOM-based XSS.
- Clickjacking Prevention: Uses the 'X-Frame-Options' and 'Content-Security-Policy: frame-ancestors' HTTP headers to prevent the site from being embedded in malicious iframes.
- Man-in-the-Middle (MitM) Prevention: Enforces HTTPS for all communication and uses the HSTS header to ensure browsers only connect via a secure channel.
    `,
    potentialOptimizations: `
- Rate Limiting and Brute-Force Protection: To prevent DoS and brute-force login attacks, implement rate limiting on critical endpoints.
- Comprehensive Content Security Policy (CSP): Implement a strict CSP to whitelist trusted sources for scripts, styles, and other resources, providing a strong defense-in-depth against XSS.
    `,
    databaseDesign: `
- Schema Design: Employs principles like least privilege with distinct roles ('admin', 'user') to control data access.
- Data Encryption: Encrypts sensitive data at rest (e.g., patient records) using strong symmetric algorithms like AES-256-GCM, with a unique IV per record. Passwords are not stored in plaintext; salted hashes are used.
- SQL Schema Example:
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
    return "An error occurred while generating documentation. Please check the server logs.";
  }
}
