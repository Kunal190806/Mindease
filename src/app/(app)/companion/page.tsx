"use client";

import { useState } from "react";
import useLocalStorage from "@/hooks/use-local-storage";
import { aiCompanionSuggestions } from "@/ai/flows/ai-companion-suggestions";
import type { MoodEntry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Bot } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function CompanionPage() {
  const [moodEntries] = useLocalStorage<MoodEntry[]>("mindease-mood-entries", []);
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getSuggestions = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestions(null);
    try {
      if (moodEntries.length === 0) {
        setError("You need at least one mood entry to get suggestions.");
        setIsLoading(false);
        return;
      }

      const formattedEntries = moodEntries
        .slice(0, 10) // Use latest 10 entries to avoid large prompts
        .map(entry => `Date: ${new Date(entry.date).toLocaleDateString()}, Mood: ${entry.mood}, Notes: ${entry.notes || 'N/A'}`)
        .join('\n');
        
      const result = await aiCompanionSuggestions({ moodEntries: formattedEntries });
      setSuggestions(result.suggestions);
    } catch (e) {
      setError("Sorry, I couldn't generate suggestions at this time. Please try again later.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 pt-10 md:pt-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Your AI Companion</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Get personalized, supportive suggestions based on your recent mood entries.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Check-in</CardTitle>
          <CardDescription>
            Your companion is ready to offer some helpful insights. This is a private and secure space.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
            <Button onClick={getSuggestions} disabled={isLoading || moodEntries.length === 0}>
                {isLoading ? "Thinking..." : "Get Suggestions"}
                <Sparkles className="ml-2 h-4 w-4" />
            </Button>
            {moodEntries.length === 0 && (
                <p className="text-sm text-muted-foreground mt-4">Add some mood entries in your journal to enable this feature.</p>
            )}
        </CardContent>
      </Card>

      {isLoading && (
         <Card>
            <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                    <div className="bg-primary/20 p-2 rounded-full">
                        <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-2 flex-1">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </div>
            </CardContent>
        </Card>
      )}

      {error && (
        <Card className="border-destructive">
          <CardContent className="p-6">
            <p className="text-destructive text-center">{error}</p>
          </CardContent>
        </Card>
      )}

      {suggestions && (
        <Card>
            <CardHeader>
                <CardTitle as="h2">A Friendly Suggestion</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-start space-x-4">
                    <div className="bg-primary/20 p-3 rounded-full flex-shrink-0">
                        <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <div className="prose prose-p:text-foreground text-foreground">
                        <p>{suggestions}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
      )}

    </div>
  );
}
