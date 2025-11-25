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
      if (result.startsWith("An error occurred")) {
        toast({
          variant: "destructive",
          title: "Generation Failed",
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
        title="GenAI Project Documentation"
        description="Automatically generate project documentation based on the codebase structure and overview."
      >
        <Button onClick={handleGenerate} disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <FileText className="mr-2 h-4 w-4" />
              Generate Documentation
            </>
          )}
        </Button>
      </PageHeader>

      {isPending && (
        <div className="flex items-center justify-center rounded-lg border border-dashed p-12">
            <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-muted-foreground" />
                <p className="mt-4 text-sm text-muted-foreground">AI is writing documentation...</p>
            </div>
        </div>
      )}

      {documentation && !isPending && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Documentation</CardTitle>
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
                <h3 className="mt-4 text-lg font-medium">Ready to Document</h3>
                <p className="mt-1 text-sm text-muted-foreground">Click the button to generate project documentation.</p>
            </div>
        </div>
      )}
    </div>
  );
}
