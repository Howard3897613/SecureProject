import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ShieldCheck, Lightbulb, Zap } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  Pie,
  PieChart
} from "@/components/ui/chart";

const backendFeatures = [
    "預防 SQL 注入",
    "跨網站指令碼 (XSS) 過濾",
    "預防驗證繞過 (RBAC)",
    "跨站請求偽造 (CSRF) 權杖",
    "不安全的直接物件參考 (IDOR) 檢查",
];

const frontendFeatures = [
    "跨網站指令碼 (XSS) 緩解 (React 跳脫)",
    "預防點擊劫持 (X-Frame-Options)",
    "預防中間人攻擊 (MitM) (HTTPS/HSTS)",
];

const chartData = [
  { name: "後端安全", value: 5, fill: "hsl(var(--chart-1))" },
  { name: "前端安全", value: 3, fill: "hsl(var(--chart-2))" },
];

const chartConfig = {
    value: { label: "設計" },
    "Backend Security": { label: "後端" },
    "Frontend Security": { label: "前端" }
};

export default function ReportPage() {
  return (
    <div>
      <PageHeader
        title="最終安全報告"
        description="所有已實作的安全設計和評估的綜合摘要。"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>已實作的安全設計</CardTitle>
                <CardDescription>
                    此專案成功實作了 5 個後端和 3 個前端安全設計。
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
                <div>
                    <h3 className="font-semibold mb-3">後端安全</h3>
                    <ul className="space-y-2">
                        {backendFeatures.map((feature) => (
                            <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <ShieldCheck className="size-4 text-primary shrink-0" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
                 <div>
                    <h3 className="font-semibold mb-3">前端安全</h3>
                    <ul className="space-y-2">
                        {frontendFeatures.map((feature) => (
                            <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <ShieldCheck className="size-4 text-primary shrink-0" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>實作摘要</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
                <ChartContainer config={chartConfig} className="h-48 w-full max-w-[250px]">
                    <PieChart accessibilityLayer>
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                        <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={50} />
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent" /> 進一步優化</CardTitle>
            <CardDescription>
                兩個額外的安全增強或規劃領域。
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <h3 className="font-semibold flex items-center gap-2"><Zap className="size-4" /> 1. 速率限制與暴力破解保護</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    為防止阻斷服務 (DoS) 和暴力破解登入攻擊，請在關鍵端點（如登入、密碼重設和 API 呼叫）上實作速率限制。這可以使用中介軟體和像 Redis 這樣的記憶體內儲存來跟踪每個 IP 位址或使用者 ID 的請求計數來完成。
                </p>
            </div>
             <div>
                <h3 className="font-semibold flex items-center gap-2"><CheckCircle className="size-4" /> 2. 內容安全策略 (CSP)</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    雖然我們已經討論過用於點擊劫持的 CSP，但可以實作更全面的 CSP 來精確控制允許載入哪些資源（腳本、樣式、圖片等）。這透過將受信任的內容來源列入白名單並阻止任何未經授權的內聯腳本或外部網域，提供了一個有效的深度防禦層，以對抗 XSS 攻擊。
                </p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
