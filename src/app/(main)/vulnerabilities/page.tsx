"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert, ShieldCheck } from "lucide-react";

// 一個簡單的組件來呈現 HTML，用於演示 XSS
function UnsafeHTMLRenderer({ html }: { html: string }) {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null;
  }
  
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function VulnerabilitiesPage() {
  // XSS 狀態
  const [xssInput, setXssInput] = useState("<img src=x onerror=alert('XSS-攻擊!')>");
  const [xssSubmitted, setXssSubmitted] = useState("");
  
  // SQLi 狀態
  const [sqlUser, setSqlUser] = useState("admin");
  const [sqlPass, setSqlPass] = useState("' OR '1'='1");
  const [sqlQuery, setSqlQuery] = useState("");
  const [safeSqlQuery, setSafeSqlQuery] = useState("");

  const handleXssSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setXssSubmitted(xssInput);
  };
  
  const handleSqlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSqlQuery(`SELECT * FROM users WHERE username = '${sqlUser}' AND password = '${sqlPass}'`);
    setSafeSqlQuery(`-- 預備語句\nSELECT * FROM users WHERE username = ? AND password = ?\n\n-- 參數分開傳送\n-- 參數 1: "${sqlUser}"\n-- 參數 2: "${sqlPass}"`);
  };
  
  return (
    <div>
      <PageHeader
        title="漏洞模擬"
        description="探索常見的網頁漏洞並學習如何緩解它們。"
      />
      <Tabs defaultValue="xss" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-3 md:grid-cols-6">
          <TabsTrigger value="xss">XSS</TabsTrigger>
          <TabsTrigger value="sqli">SQLi</TabsTrigger>
          <TabsTrigger value="clickjacking">點擊劫持</TabsTrigger>
          <TabsTrigger value="csrf">CSRF</TabsTrigger>
          <TabsTrigger value="idor">IDOR</TabsTrigger>
          <TabsTrigger value="mitm">MitM</TabsTrigger>
        </TabsList>
        
        <TabsContent value="xss" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>跨網站指令碼 (XSS)</CardTitle>
              <CardDescription>將惡意腳本注入到受信任的網站中。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleXssSubmit} className="space-y-4">
                <Input aria-label="XSS 輸入" value={xssInput} onChange={e => setXssInput(e.target.value)} className="font-code" />
                <Button type="submit">發表評論</Button>
              </form>
              {xssSubmitted && <div className="grid md:grid-cols-2 gap-4">
                <Alert variant="destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>易受攻擊的輸出</AlertTitle>
                  <AlertDescription className="mt-2 space-y-2">
                    <p className="font-semibold">渲染的 HTML：</p>
                     <div className="p-2 bg-background/50 rounded text-sm min-h-[4rem]">
                        <UnsafeHTMLRenderer html={xssSubmitted} />
                     </div>
                    <p className="font-semibold pt-2">解釋：</p>
                    <p>伺服器直接將使用者輸入渲染為 HTML 而未經處理，從而允許腳本執行。</p>
                  </AlertDescription>
                </Alert>
                <Alert>
                  <ShieldCheck className="h-4 w-4" />
                  <AlertTitle>安全的輸出</AlertTitle>
                  <AlertDescription className="mt-2 space-y-2">
                    <p className="font-semibold">處理並渲染的文字：</p>
                    <div className="p-2 bg-background/50 rounded text-sm min-h-[4rem] font-code break-all">{xssSubmitted}</div>
                    <p className="font-semibold pt-2">緩解方法：</p>
                    <p>始終在伺服器上對使用者輸入進行處理，並使用像 React 這樣預設會跳脫內容的框架。</p>
                  </AlertDescription>
                </Alert>
              </div>}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="sqli" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>SQL 注入 (SQLi)</CardTitle>
              <CardDescription>透過使用者輸入操縱 SQL 查詢以存取或損壞資料。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSqlSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input aria-label="用於 SQL 注入的使用者名稱" placeholder="使用者名稱" value={sqlUser} onChange={e => setSqlUser(e.target.value)} />
                    <Input aria-label="用於 SQL 注入的密碼" placeholder="密碼" value={sqlPass} onChange={e => setSqlPass(e.target.value)} className="font-code"/>
                  </div>
                  <Button type="submit">登入</Button>
              </form>
              {(sqlQuery || safeSqlQuery) && <div className="grid md:grid-cols-2 gap-4">
                <Alert variant="destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>易受攻擊的查詢（字串串接）</AlertTitle>
                  <AlertDescription>
                    <pre className="mt-2 p-2 bg-background/50 rounded font-code text-sm break-all">{sqlQuery}</pre>
                    <p className="mt-2">輸入破壞了 SQL 語句，讓攻擊者可以繞過驗證。</p>
                  </AlertDescription>
                </Alert>
                <Alert>
                  <ShieldCheck className="h-4 w-4" />
                  <AlertTitle>安全的查詢（參數化）</AlertTitle>
                  <AlertDescription>
                    <pre className="mt-2 p-2 bg-background/50 rounded font-code text-sm break-all">{safeSqlQuery}</pre>
                    <p className="mt-2">使用預備語句將使用者輸入視為資料而非程式碼，從而防止注入。</p>
                  </AlertDescription>
                </Alert>
              </div>}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clickjacking" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>點擊劫持</CardTitle>
                    <CardDescription>誘騙使用者點擊與他們所感知不同的東西。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Alert variant="destructive">
                        <ShieldAlert className="h-4 w-4" />
                        <AlertTitle>易受攻擊的情境</AlertTitle>
                        <AlertDescription className="space-y-2">
                            <p>攻擊者在其惡意頁面上嵌入您的網站在一個不可見的 iframe 中。他們將一個「贏取獎品！」按鈕覆蓋在您網站的「刪除帳戶」按鈕之上。當使用者點擊獎品按鈕時，他們在不知情的情況下刪除了自己的帳戶。</p>
                             <div className="mt-2 p-4 border rounded-lg relative h-48 bg-muted overflow-hidden">
                                <p className="text-center text-lg font-bold z-20 relative text-foreground">惡意網站：點擊贏取獎品！</p>
                                <div className="absolute inset-0 flex items-center justify-center z-0 opacity-50">
                                    <Button variant="destructive" className="opacity-70 scale-125">刪除我的帳戶</Button>
                                </div>
                                <Button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">贏取獎品！</Button>
                                <p className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 text-xs text-foreground">（「刪除」按鈕在下方的透明 iframe 中）</p>
                            </div>
                        </AlertDescription>
                    </Alert>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>緩解方法</AlertTitle>
                        <AlertDescription>
                            <p>使用 HTTP 標頭來防止您的網站被他人嵌入框架。</p>
                            <pre className="mt-2 p-2 bg-background/50 rounded font-code text-sm">
                                X-Frame-Options: DENY
                                <br/>
                                Content-Security-Policy: frame-ancestors 'none'
                            </pre>
                            <p className="mt-2">這些標頭指示瀏覽器如果頁面在另一個網站的 <code>&lt;frame&gt;</code>、<code>&lt;iframe&gt;</code> 或其他容器中，則不要渲染該頁面。</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>
        
        <TabsContent value="csrf" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>跨站請求偽造 (CSRF)</CardTitle>
                    <CardDescription>強迫已驗證的使用者執行不希望的操作。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">攻擊者在其網站上製作一個惡意連結或表單，該連結或表單會向您的網站提交一個請求（例如，轉帳或更改密碼）。如果使用者登入了您的網站並訪問了攻擊者的網站，他們的瀏覽器會自動包含他們的會話 cookie，並且该請求將以他們的身份執行。</p>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>緩解方法：反 CSRF 權杖</AlertTitle>
                        <AlertDescription>
                            <p>伺服器為每個使用者會話生成一個唯一的、秘密的權杖，並要求在任何更改狀態的請求中提交它（例如，在一個隱藏的表單欄位中）。攻擊者無法猜測此權杖，因此他們偽造的請求將會失敗。現代框架通常會自動處理此問題。</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="idor" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>不安全的直接物件參考 (IDOR)</CardTitle>
                    <CardDescription>透過操縱物件參考（如 ID）來存取未經授權的資料。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <p className="text-sm text-muted-foreground">一个使用者訪問 <code>/profile/123</code>。他們嘗試將 URL 更改為 <code>/profile/124</code> 並成功查看了另一個使用者的個人資料。這是因為後端只檢查了身份驗證，而沒有檢查授權（即使用者 123 是否被允許查看個人資料 124）。</p>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>緩解方法：所有權檢查</AlertTitle>
                        <AlertDescription>
                            <p>在伺服器上，對於每個存取私有資源的請求，始終驗證登入的使用者是否有權限存取該特定資源。不要僅僅依賴從客戶端傳遞的可預測的、順序的 ID。</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="mitm" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>中間人攻擊 (MitM)</CardTitle>
                    <CardDescription>攻擊者秘密地攔截並轉發兩方之間的通訊。</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <p className="text-sm text-muted-foreground">如果網站使用未加密的 HTTP，同一網路上的攻擊者（例如，公共 Wi-Fi）可以讀取所有流量，包括密碼和會話 cookie。他們還可以修改流量以注入惡意內容。</p>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>緩解方法：HTTPS 和 HSTS</AlertTitle>
                        <AlertDescription>
                           <p><strong>HTTPS (HTTP over TLS):</strong> 加密客戶端和伺服器之間的所有通訊，使攻擊者無法讀取。</p>
                           <p className="mt-2"><strong>HSTS (HTTP Strict Transport Security):</strong> 一個 HTTP 標頭，告知瀏覽器只能使用 HTTPS 連接到該網站，從而防止降級攻擊。</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
