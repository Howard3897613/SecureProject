"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert, ShieldCheck } from "lucide-react";

// A simple component to render HTML, to demo XSS
function UnsafeHTMLRenderer({ html }: { html: string }) {
  const [hasMounted, setHasMounted] = useState(false);
  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null;
  }
  
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function VulnerabilitiesPage() {
  // XSS State
  const [xssInput, setXssInput] = useState("<img src=x onerror=alert('XSS-Attack!')>");
  const [xssSubmitted, setXssSubmitted] = useState("");
  
  // SQLi State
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
    setSafeSqlQuery(`-- Prepared Statement\nSELECT * FROM users WHERE username = ? AND password = ?\n\n-- Parameters Sent Separately\n-- Param 1: "${sqlUser}"\n-- Param 2: "${sqlPass}"`);
  };
  
  return (
    <div>
      <PageHeader
        title="Vulnerability Simulations"
        description="Explore common web vulnerabilities and learn how to mitigate them."
      />
      <Tabs defaultValue="xss" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-3 md:grid-cols-6">
          <TabsTrigger value="xss">XSS</TabsTrigger>
          <TabsTrigger value="sqli">SQLi</TabsTrigger>
          <TabsTrigger value="clickjacking">Clickjacking</TabsTrigger>
          <TabsTrigger value="csrf">CSRF</TabsTrigger>
          <TabsTrigger value="idor">IDOR</TabsTrigger>
          <TabsTrigger value="mitm">MitM</TabsTrigger>
        </TabsList>
        
        <TabsContent value="xss" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Cross-Site Scripting (XSS)</CardTitle>
              <CardDescription>Injecting malicious scripts into a trusted website.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleXssSubmit} className="space-y-4">
                <Input aria-label="XSS input" value={xssInput} onChange={e => setXssInput(e.target.value)} className="font-code" />
                <Button type="submit">Post Comment</Button>
              </form>
              {xssSubmitted && <div className="grid md:grid-cols-2 gap-4">
                <Alert variant="destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>Vulnerable Output</AlertTitle>
                  <AlertDescription className="mt-2 space-y-2">
                    <p className="font-semibold">Rendered HTML:</p>
                     <div className="p-2 bg-background/50 rounded text-sm min-h-[4rem]">
                        <UnsafeHTMLRenderer html={xssSubmitted} />
                     </div>
                    <p className="font-semibold pt-2">Explanation:</p>
                    <p>The server directly renders user input as HTML without sanitization, allowing script execution.</p>
                  </AlertDescription>
                </Alert>
                <Alert>
                  <ShieldCheck className="h-4 w-4" />
                  <AlertTitle>Secure Output</AlertTitle>
                  <AlertDescription className="mt-2 space-y-2">
                    <p className="font-semibold">Sanitized & Rendered Text:</p>
                    <div className="p-2 bg-background/50 rounded text-sm min-h-[4rem] font-code break-all">{xssSubmitted}</div>
                    <p className="font-semibold pt-2">Mitigation:</p>
                    <p>Always sanitize user input on the server and use frameworks like React that escape content by default.</p>
                  </AlertDescription>
                </Alert>
              </div>}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="sqli" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>SQL Injection (SQLi)</CardTitle>
              <CardDescription>Manipulating SQL queries through user input to access or corrupt data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSqlSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input aria-label="Username for SQL injection" placeholder="Username" value={sqlUser} onChange={e => setSqlUser(e.target.value)} />
                    <Input aria-label="Password for SQL injection" placeholder="Password" value={sqlPass} onChange={e => setSqlPass(e.target.value)} className="font-code"/>
                  </div>
                  <Button type="submit">Login</Button>
              </form>
              {(sqlQuery || safeSqlQuery) && <div className="grid md:grid-cols-2 gap-4">
                <Alert variant="destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>Vulnerable Query (String Concatenation)</AlertTitle>
                  <AlertDescription>
                    <pre className="mt-2 p-2 bg-background/50 rounded font-code text-sm break-all">{sqlQuery}</pre>
                    <p className="mt-2">The input breaks out of the SQL statement, allowing the attacker to bypass authentication.</p>
                  </AlertDescription>
                </Alert>
                <Alert>
                  <ShieldCheck className="h-4 w-4" />
                  <AlertTitle>Secure Query (Parameterized)</AlertTitle>
                  <AlertDescription>
                    <pre className="mt-2 p-2 bg-background/50 rounded font-code text-sm break-all">{safeSqlQuery}</pre>
                    <p className="mt-2">Using prepared statements treats user input as data, not code, preventing injection.</p>
                  </AlertDescription>
                </Alert>
              </div>}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clickjacking" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Clickjacking</CardTitle>
                    <CardDescription>Tricking a user into clicking something different from what they perceive.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Alert variant="destructive">
                        <ShieldAlert className="h-4 w-4" />
                        <AlertTitle>Vulnerable Scenario</AlertTitle>
                        <AlertDescription className="space-y-2">
                            <p>An attacker embeds your site in an invisible iframe on their malicious page. They overlay a "Win a Prize!" button on top of your site's "Delete Account" button. When the user clicks the prize button, they unknowingly delete their account.</p>
                             <div className="mt-2 p-4 border rounded-lg relative h-48 bg-muted overflow-hidden">
                                <p className="text-center text-lg font-bold z-20 relative text-foreground">Malicious Site: Click for a Prize!</p>
                                <div className="absolute inset-0 flex items-center justify-center z-0 opacity-50">
                                    <Button variant="destructive" className="opacity-70 scale-125">Delete My Account</Button>
                                </div>
                                <Button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">Win a Prize!</Button>
                                <p className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 text-xs text-foreground">(The "Delete" button is in a transparent iframe underneath)</p>
                            </div>
                        </AlertDescription>
                    </Alert>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>Mitigation</AlertTitle>
                        <AlertDescription>
                            <p>Use HTTP headers to prevent your site from being framed by others.</p>
                            <pre className="mt-2 p-2 bg-background/50 rounded font-code text-sm">
                                X-Frame-Options: DENY
                                <br/>
                                Content-Security-Policy: frame-ancestors 'none'
                            </pre>
                            <p className="mt-2">These headers instruct the browser not to render the page if it's in a <code>&lt;frame&gt;</code>, <code>&lt;iframe&gt;</code>, or other container on another site.</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>
        
        <TabsContent value="csrf" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Cross-Site Request Forgery (CSRF)</CardTitle>
                    <CardDescription>Forcing an authenticated user to perform an unwanted action.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">An attacker crafts a malicious link or form on their site that submits a request to your site (e.g., to transfer money or change a password). If a user is logged into your site and visits the attacker's site, their browser will automatically include their session cookie, and the request will be executed as them.</p>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>Mitigation: Anti-CSRF Tokens</AlertTitle>
                        <AlertDescription>
                            <p>The server generates a unique, secret token for each user session and requires it to be submitted with any state-changing request (e.g., in a hidden form field). The attacker cannot guess this token, so their forged request will fail. Modern frameworks often handle this automatically.</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="idor" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Insecure Direct Object Reference (IDOR)</CardTitle>
                    <CardDescription>Accessing unauthorized data by manipulating object references like IDs.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <p className="text-sm text-muted-foreground">A user visits <code>/profile/123</code>. They try changing the URL to <code>/profile/124</code> and successfully view another user's profile. This happens when the backend only checks for authentication, not authorization (i.e., if user 123 is allowed to see profile 124).</p>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>Mitigation: Ownership Checks</AlertTitle>
                        <AlertDescription>
                            <p>On the server, for every request that accesses a private resource, always verify that the logged-in user has permission to access that specific resource. Don't rely solely on predictable, sequential IDs passed from the client.</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="mitm" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Man-in-the-Middle (MitM)</CardTitle>
                    <CardDescription>An attacker secretly intercepts and relays communication between two parties.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <p className="text-sm text-muted-foreground">If a website uses unencrypted HTTP, an attacker on the same network (e.g., public Wi-Fi) can read all traffic, including passwords and session cookies. They can also modify the traffic to inject malicious content.</p>
                     <Alert>
                        <ShieldCheck className="h-4 w-4" />
                        <AlertTitle>Mitigation: HTTPS and HSTS</AlertTitle>
                        <AlertDescription>
                           <p><strong>HTTPS (HTTP over TLS):</strong> Encrypts all communication between the client and server, making it unreadable to attackers.</p>
                           <p className="mt-2"><strong>HSTS (HTTP Strict Transport Security):</strong> An HTTP header that tells browsers to only connect to the site using HTTPS, preventing downgrade attacks.</p>
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
