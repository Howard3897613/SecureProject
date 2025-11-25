import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  BarChart,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SecurityChart } from "@/components/security-chart";

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="安全儀表板"
        description="安全課程專案的安全性概覽。"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="size-5" />
              安全設計實作
            </CardTitle>
            <CardDescription>
              實作所需安全設計的進度。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SecurityChart />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-green-500" />
                關鍵安全功能
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">後端：SQLi、XSS、Auth Bypass、CSRF、IDOR</li>
                <li className="flex items-center gap-2">前端：XSS、Clickjacking、MitM</li>
                <li className="flex items-center gap-2">由 GenAI 驅動的稽核與文件</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle>快速操作</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <Link href="/vulnerabilities" passHref>
                    <Button variant="outline" className="w-full justify-between">
                        模擬攻擊 <ArrowRight className="size-4" />
                    </Button>
                </Link>
                <Link href="/audit" passHref>
                    <Button variant="outline" className="w-full justify-between">
                        執行安全稽核 <ArrowRight className="size-4" />
                    </Button>
                </Link>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Card className="mt-6">
        <CardHeader>
            <CardTitle>專案概覽</CardTitle>
            <CardDescription>此專案是資訊安全課程的期末作業，專注於網頁安全原則的實際應用。</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
            此應用程式使用 Next.js 建構，展示了前端和後端的各種安全措施。它包括常見漏洞的模擬、緩解技術的解釋，並利用 GenAI 進行安全稽核和文件生成。目標是建立一個架構良好、易於閱讀且安全的應用程式，以滿足課程要求。
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
