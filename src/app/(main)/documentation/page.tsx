"use client";

import { useState, useTransition } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { runDocumentationGeneration } from "../actions";
import { Loader2, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function DocumentationPage() {
  const [isPending, startTransition] = useTransition();
  const [documentation, setDocumentation] = useState("");
  const { toast } = useToast();

  const handleGenerate = () => {
    setDocumentation("");
    startTransition(async () => {
      const result = await runDocumentationGeneration();
      if (result.startsWith("發生錯誤")) {
        toast({
          variant: "destructive",
          title: "生成失敗",
          description: result,
        });
      } else {
        setDocumentation(result);
      }
    });
  };

  return (
    <div>
      <PageHeader
        title="GenAI 專案文件"
        description="根據程式碼庫結構和概覽自動生成專案文件。"
      >
        <Button onClick={handleGenerate} disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              生成中...
            </>
          ) : (
            <>
              <FileText className="mr-2 h-4 w-4" />
              生成文件
            </>
          )}
        </Button>
      </PageHeader>

      {isPending && (
        <div className="flex items-center justify-center rounded-lg border border-dashed p-12">
            <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-muted-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">AI 正在撰寫文件...</p>
            </div>
        </div>
      )}

      {documentation && !isPending && (
        <Card>
          <CardHeader>
            <CardTitle>生成的文件</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 font-code text-sm text-foreground">
              {documentation}
            </pre>
          </CardContent>
        </Card>
      )}

      {!documentation && !isPending && (
         <div className="flex items-center justify-center rounded-lg border border-dashed p-12">
            <div className="text-center">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium">準備建立文件</h3>
                <p className="mt-1 text-sm text-muted-foreground">點擊按鈕以生成專案文件。</p>
            </div>
        </div>
      )}
    </div>
  );
}
