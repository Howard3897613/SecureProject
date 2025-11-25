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
    "SQL Injection Prevention",
    "Cross-Site Scripting (XSS) Sanitization",
    "Authentication Bypass Prevention (RBAC)",
    "Cross-Site Request Forgery (CSRF) Tokens",
    "Insecure Direct Object Reference (IDOR) Checks",
];

const frontendFeatures = [
    "Cross-Site Scripting (XSS) Mitigation (React Escaping)",
    "Clickjacking Prevention (X-Frame-Options)",
    "Man-in-the-Middle (MitM) Prevention (HTTPS/HSTS)",
];

const chartData = [
  { name: "Backend Security", value: 5, fill: "hsl(var(--chart-1))" },
  { name: "Frontend Security", value: 3, fill: "hsl(var(--chart-2))" },
];

const chartConfig = {
    value: { label: "Designs" },
    "Backend Security": { label: "Backend" },
    "Frontend Security": { label: "Frontend" }
};

export default function ReportPage() {
  return (
    <div>
      <PageHeader
        title="Final Security Report"
        description="A comprehensive summary of all implemented security designs and evaluations."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Implemented Security Designs</CardTitle>
                <CardDescription>
                    The project successfully implements 5 backend and 3 frontend security designs.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
                <div>
                    <h3 className="font-semibold mb-3">Backend Security</h3>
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
                    <h3 className="font-semibold mb-3">Frontend Security</h3>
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
                <CardTitle>Implementation Summary</CardTitle>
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
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent" /> Further Optimizations</CardTitle>
            <CardDescription>
                Two additional areas for security enhancement or planning.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <h3 className="font-semibold flex items-center gap-2"><Zap className="size-4" /> 1. Rate Limiting and Brute-Force Protection</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    To prevent denial-of-service (DoS) and brute-force login attacks, implement rate limiting on critical endpoints like login, password reset, and API calls. This can be done using a middleware and an in-memory store like Redis to track request counts per IP address or user ID.
                </p>
            </div>
             <div>
                <h3 className="font-semibold flex items-center gap-2"><CheckCircle className="size-4" /> 2. Content Security Policy (CSP)</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    While we've discussed CSP for clickjacking, a more comprehensive CSP can be implemented to control exactly which resources (scripts, styles, images, etc.) are allowed to load. This provides an effective defense-in-depth layer against XSS attacks by whitelisting trusted content sources and blocking any unauthorized inline scripts or external domains.
                </p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
