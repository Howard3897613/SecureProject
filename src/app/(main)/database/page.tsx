import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyRound, ShieldCheck, DatabaseBackup } from "lucide-react";

const sqlSchema = `
-- Users table to store authentication information
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sensitive data table with encryption
CREATE TABLE patient_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    -- 'record_data' would be stored as an encrypted blob/text
    encrypted_record_data TEXT NOT NULL, 
    -- An initialization vector or nonce, unique per record
    iv VARCHAR(255) NOT NULL, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
`;

export default function DatabasePage() {
  return (
    <div>
      <PageHeader
        title="Secure Database Design"
        description="Principles and practices for building a secure and resilient database."
      />
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Database Schema & Access Control</CardTitle>
            <CardDescription>
              A well-designed schema is the first line of defense.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              The database schema is designed with security in mind, incorporating principles like least privilege and separation of duties. We define distinct roles to ensure users can only access the data necessary for their functions.
            </p>
            <ul className="list-disc pl-5 text-sm space-y-2 text-muted-foreground">
                <li><strong>Users Table:</strong> Stores credentials securely. Passwords are never stored in plaintext; instead, we store a salted hash (e.g., using bcrypt or Argon2).</li>
                <li><strong>Role-Based Access Control (RBAC):</strong> The <code>role</code> column in the <code>users</code> table (e.g., 'admin', 'user') allows the application backend to enforce different permission levels.</li>
                <li><strong>Foreign Keys:</strong> Enforce relational integrity, preventing orphaned records.</li>
            </ul>
            <h4 className="font-semibold pt-4">Example SQL Schema:</h4>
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
                        <CardTitle>Data Encryption</CardTitle>
                        <CardDescription>Protecting data at rest and in transit.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <p><strong>Encryption in Transit:</strong> All communication between the client, server, and database must be encrypted using TLS (HTTPS for web traffic) to prevent Man-in-the-Middle (MitM) attacks.</p>
                    <p><strong>Encryption at Rest:</strong> Sensitive data, like the <code>patient_records</code> in the example, is encrypted at the application layer before being written to the database. We use a strong symmetric algorithm like AES-256-GCM. Each record has a unique Initialization Vector (IV) to prevent cryptographic patterns.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <DatabaseBackup className="size-8 text-primary" />
                    <div>
                        <CardTitle>Backup and Recovery</CardTitle>
                        <CardDescription>Ensuring data availability and integrity.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <p>A robust backup strategy is crucial for recovering from data loss, corruption, or a ransomware attack.</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><strong>Regular Backups:</strong> Automated daily backups of the entire database.</li>
                        <li><strong>Secure Storage:</strong> Backups are encrypted and stored in a separate, secure location.</li>
                        <li><strong>Point-in-Time Recovery (PITR):</strong> Transaction logs are enabled to allow for restoring the database to a specific point in time.</li>
                        <li><strong>Regular Testing:</strong> Recovery procedures are tested periodically to ensure they are effective.</li>
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
