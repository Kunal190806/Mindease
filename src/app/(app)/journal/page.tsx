"use client";

import { useState } from "react";
import useLocalStorage from "@/hooks/use-local-storage";
import type { Mood, MoodEntry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Smile, Frown, Meh, Angry, Heart, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

const moodOptions: { mood: Mood; icon: React.ElementType, color: string }[] = [
  { mood: 'Happy', icon: Smile, color: "text-green-500" },
  { mood: 'Calm', icon: Heart, color: "text-blue-500" },
  { mood: 'Neutral', icon: Meh, color: "text-yellow-500" },
  { mood: 'Sad', icon: Frown, color: "text-gray-500" },
  { mood: 'Anxious', icon: Angry, color: "text-red-500" },
];

export default function JournalPage() {
  const [moodEntries, setMoodEntries] = useLocalStorage<MoodEntry[]>("mindease-mood-entries", []);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [notes, setNotes] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMood) {
      toast({
        title: "Please select a mood",
        variant: "destructive",
      });
      return;
    }
    const newEntry: MoodEntry = {
      id: new Date().toISOString(),
      date: new Date().toISOString(),
      mood: selectedMood,
      notes,
    };
    setMoodEntries([newEntry, ...moodEntries]);
    setSelectedMood(null);
    setNotes("");
    toast({
      title: "Entry saved!",
      description: "Your mood has been logged successfully.",
    });
  };
  
  const deleteEntry = (id: string) => {
    setMoodEntries(moodEntries.filter(entry => entry.id !== id));
    toast({
        title: "Entry deleted.",
    });
  }

  return (
    <div className="space-y-8 pt-10 md:pt-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Daily Mood Journal</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Take a moment to reflect on your feelings today.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Entry</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">How are you feeling?</label>
              <div className="flex flex-wrap gap-2 md:gap-4">
                {moodOptions.map(({ mood, icon: Icon, color }) => (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setSelectedMood(mood)}
                    className={cn(
                      "flex-1 md:flex-auto flex flex-col items-center gap-2 p-3 md:p-4 rounded-lg border-2 transition-all duration-200",
                      selectedMood === mood ? "border-primary bg-primary/10" : "bg-card hover:bg-secondary"
                    )}
                  >
                    <Icon className={cn("h-8 w-8", color)} />
                    <span className="text-sm font-medium">{mood}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="notes" className="block text-sm font-medium mb-2">
                What's on your mind? (Optional)
              </label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe your feelings, thoughts, or events of the day..."
                rows={4}
              />
            </div>
            <Button type="submit">Save Entry</Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-headline font-bold">Past Entries</h2>
        {moodEntries.length > 0 ? (
          <div className="space-y-4">
            {moodEntries.map((entry) => (
              <Card key={entry.id} className="relative">
                <CardContent className="p-4 flex items-start gap-4">
                    <div className="flex-1">
                        <p className="font-semibold">{entry.mood}</p>
                        <p className="text-sm text-muted-foreground">
                            {new Date(entry.date).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}
                        </p>
                        <p className="mt-2 text-foreground/80">{entry.notes}</p>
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
          <p className="text-muted-foreground">You have no journal entries yet.</p>
        )}
      </div>
    </div>
  );
}
