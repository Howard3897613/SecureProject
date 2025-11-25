"use client";

import { useState, useTransition } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { runSecurityAnalysis } from "../actions";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AuditPage() {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState("1. 使用 'eval()' 解析來自伺服器的 JSON。\n2. 以純文字儲存使用者密碼以便於偵錯。\n3. 停用內容安全策略以允許所有腳本。");
  const [analysis, setAnalysis] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAnalysis("");
    startTransition(async () => {
      const result = await runSecurityAnalysis(suggestions);
      if (result.startsWith("發生錯誤")) {
        toast({
          variant: "destructive",
          title: "分析失敗",
          description: result,
        });
      } else {
        setAnalysis(result);
      }
    });
  };

  return (
    <div>
      <PageHeader
        title="GenAI 安全稽核"
        description="使用大型語言模型分析安全建議以獲得專家回饋。"
      />
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>稽核建議</CardTitle>
            <CardDescription>
              在下方輸入與安全相關的程式碼片段、設定或建議。AI 將會分析它們並提供潛在風險的詳細解釋。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={suggestions}
              onChange={(e) => setSuggestions(e.target.value)}
              placeholder="例如：使用字串串接的 SQL 查詢。"
              rows={6}
              className="font-code"
              disabled={isPending}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending || !suggestions.trim()}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  分析中...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  使用 AI 分析
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {isPending && (
        <div className="mt-6 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {analysis && !isPending && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>分析結果</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 font-code text-sm text-foreground">
              {analysis}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
