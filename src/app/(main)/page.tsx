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
        title="Security Dashboard"
        description="Overview of the Secure Course Project's security posture."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="size-5" />
              Security Design Implementation
            </CardTitle>
            <CardDescription>
              Progress on implementing required security designs.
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
                Key Security Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">Backend: SQLi, XSS, Auth Bypass, CSRF, IDOR</li>
                <li className="flex items-center gap-2">Frontend: XSS, Clickjacking, MitM</li>
                <li className="flex items-center gap-2">GenAI-powered Audit & Documentation</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <Link href="/vulnerabilities" passHref>
                    <Button variant="outline" className="w-full justify-between">
                        Simulate Attacks <ArrowRight className="size-4" />
                    </Button>
                </Link>
                <Link href="/audit" passHref>
                    <Button variant="outline" className="w-full justify-between">
                        Run Security Audit <ArrowRight className="size-4" />
                    </Button>
                </Link>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Card className="mt-6">
        <CardHeader>
            <CardTitle>Project Overview</CardTitle>
            <CardDescription>This project is a final assignment for an Information Security course, focusing on the practical implementation of web security principles.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
            The application is built with Next.js and demonstrates various security measures for both frontend and backend. It includes simulations of common vulnerabilities, explanations of mitigation techniques, and leverages GenAI for security auditing and documentation generation. The goal is to create a well-architected, readable, and secure application that meets the course requirements.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
