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
  const [suggestions, setSuggestions] = useState("1. Use 'eval()' to parse JSON from the server.\n2. Store user passwords in plaintext for easy debugging.\n3. Disable Content Security Policy to allow all scripts.");
  const [analysis, setAnalysis] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAnalysis("");
    startTransition(async () => {
      const result = await runSecurityAnalysis(suggestions);
      if (result.startsWith("An error occurred")) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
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
        title="GenAI Security Audit"
        description="Analyze security suggestions using an LLM to get expert feedback."
      />
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Audit Suggestions</CardTitle>
            <CardDescription>
              Enter security-related code snippets, configurations, or suggestions below. The AI will analyze them and provide a detailed explanation of potential risks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={suggestions}
              onChange={(e) => setSuggestions(e.target.value)}
              placeholder="e.g., Use SQL queries with string concatenation."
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
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze with AI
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
            <CardTitle>Analysis Results</CardTitle>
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
