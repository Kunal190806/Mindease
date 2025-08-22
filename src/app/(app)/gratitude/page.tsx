"use client";

import { useState } from "react";
import useLocalStorage from "@/hooks/use-local-storage";
import type { GratitudeEntry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { HeartHandshake, Trash2 } from "lucide-react";

export default function GratitudePage() {
  const [gratitudeEntries, setGratitudeEntries] = useLocalStorage<GratitudeEntry[]>("mindease-gratitude-entries", []);
  const [text, setText] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      toast({
        title: "Please write something you're grateful for.",
        variant: "destructive",
      });
      return;
    }
    const newEntry: GratitudeEntry = {
      id: new Date().toISOString(),
      date: new Date().toISOString(),
      text,
    };
    setGratitudeEntries([newEntry, ...gratitudeEntries]);
    setText("");
    toast({
      title: "Gratitude logged!",
      description: "A wonderful moment to remember.",
    });
  };

  const deleteEntry = (id: string) => {
    setGratitudeEntries(gratitudeEntries.filter(entry => entry.id !== id));
    toast({
        title: "Entry deleted.",
    });
  }

  return (
    <div className="space-y-8 pt-10 md:pt-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Gratitude Journal</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Cultivate positivity by noting down the good things in your life.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What are you grateful for today?</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g., A warm cup of coffee, a friend's kind words, the beautiful sunset..."
              rows={5}
            />
            <Button type="submit">Add to Journal</Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-headline font-bold">Your Gratitude List</h2>
        {gratitudeEntries.length > 0 ? (
          <div className="space-y-4">
            {gratitudeEntries.map((entry) => (
              <Card key={entry.id} className="relative">
                <CardContent className="p-4 flex items-start gap-4">
                  <HeartHandshake className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">
                      {new Date(entry.date).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}
                    </p>
                    <p className="mt-1">{entry.text}</p>
                  </div>
                   <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => deleteEntry(entry.id)}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete entry</span>
                    </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Your gratitude journal is empty. Take a moment to add something!</p>
        )}
      </div>
    </div>
  );
}
