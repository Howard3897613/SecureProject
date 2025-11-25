import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyRound, ShieldCheck, DatabaseBackup } from "lucide-react";

const sqlSchema = `
-- 用於儲存驗證資訊的使用者資料表
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 帶有加密的敏感資料表
CREATE TABLE patient_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    -- 'record_data' 將作為加密的 blob/text 儲存
    encrypted_record_data TEXT NOT NULL, 
    -- 每個記錄唯一的初始化向量或 nonce
    iv VARCHAR(255) NOT NULL, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
`;

export default function DatabasePage() {
  return (
    <div>
      <PageHeader
        title="安全的資料庫設計"
        description="建立安全且具韌性的資料庫的原則与實踐。"
      />
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>資料庫結構與存取控制</CardTitle>
            <CardDescription>
              一個設計良好的結構是第一道防線。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              資料庫結構的設計考慮到了安全性，融入了最小權限和職責分離等原則。我們定義了不同的角色，以確保使用者只能存取其職能所需的資料。
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2 text-muted-foreground">
                <li><strong>使用者資料表 (Users Table):</strong> 安全地儲存憑證。密碼絕不會以純文字儲存；相反，我們儲存加鹽的雜湊值（例如，使用 bcrypt 或 Argon2）。</li>
                <li><strong>角色型存取控制 (RBAC):</strong> <code>users</code> 資料表中的 <code>role</code> 欄位（例如 'admin', 'user'）允許應用程式後端強制執行不同的權限等級。</li>
                <li><strong>外鍵 (Foreign Keys):</strong> 強制執行關聯完整性，防止孤立記錄。</li>
            </ul>
            <h4 className="font-semibold pt-4">SQL 結構範例:</h4>
            <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 font-code text-sm text-foreground">
                <code>{sqlSchema}</code>
            </pre>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <KeyRound className="size-8 text-primary" />
                    <div>
                        <CardTitle>資料加密</CardTitle>
                        <CardDescription>保護靜態和傳輸中的資料。</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <p><strong>傳輸中加密:</strong> 客戶端、伺服器和資料庫之間的所有通訊都必須使用 TLS（Web 流量使用 HTTPS）進行加密，以防止中間人（MitM）攻擊。</p>
                    <p><strong>靜態加密:</strong> 敏感資料，如範例中的 <code>patient_records</code>，在寫入資料庫之前於應用層进行加密。我們使用像 AES-256-GCM 這樣的強對稱演算法。每筆記錄都有一個唯一的初始化向量（IV）以防止密碼學模式。</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <DatabaseBackup className="size-8 text-primary" />
                    <div>
                        <CardTitle>備份與還原</CardTitle>
                        <CardDescription>確保資料的可用性和完整性。</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <p>一個穩健的備份策略對於從資料遺失、損毀或勒索軟體攻擊中恢復至關重要。</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><strong>定期備份:</strong> 自動每日備份整個資料庫。</li>
                        <li><strong>安全儲存:</strong> 備份經過加密並儲存在一個獨立、安全的位置。</li>
                        <li><strong>時間點還原 (PITR):</strong> 啟用交易日誌以允許將資料庫還原到特定的時間點。</li>
                        <li><strong>定期測試:</strong> 定期測試還原程序以確保其有效性。</li>
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
