"use client";

import useLocalStorage from "@/hooks/use-local-storage";
import type { MoodEntry } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";
import dynamic from 'next/dynamic';

const MoodChart = dynamic(() => import('@/components/mood-chart').then(mod => mod.MoodChart), {
  ssr: false,
  loading: () => <div className="h-[358px] flex justify-center items-center"><Loader2 className="h-8 w-8 animate-spin" /></div>,
});

const MoodCalendar = dynamic(() => import('@/components/mood-calendar').then(mod => mod.MoodCalendar), {
  ssr: false,
  loading: () => <div className="h-[393px] flex justify-center items-center"><Loader2 className="h-8 w-8 animate-spin" /></div>,
});


export default function DashboardPage() {
  const [moodEntries] = useLocalStorage<MoodEntry[]>("mindease-mood-entries", []);

  const latestEntry = moodEntries.length > 0 ? moodEntries[0] : null;

  return (
    <div className="space-y-8 pt-10 md:pt-0">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
          Welcome to Your Sanctuary
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Here's a look at your mental well-being journey.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-5xl mx-auto">
        <div className="lg:col-span-2 space-y-6">
            <MoodChart data={moodEntries} />
            <MoodCalendar data={moodEntries} />
        </div>
        <div className="space-y-6">
            <Card className="bg-primary/10 border-primary transition-all duration-300 hover:shadow-lg text-left">
                <CardHeader>
                    <CardTitle as="h2">How are you feeling today?</CardTitle>
                    <CardDescription>A quick check-in can make a world of difference.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full transition-transform duration-200 hover:scale-105">
                        <Link href="/journal">
                            Add a Mood Entry
                            <ArrowRight className="ml-2 h-4 w-4"/>
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="transition-all duration-300 hover:shadow-lg text-left">
                <CardHeader>
                    <CardTitle as="h2">Last Entry</CardTitle>
                    {latestEntry ? (
                         <CardDescription>{new Date(latestEntry.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
                    ) : (
                        <CardDescription>No entries yet.</CardDescription>
                    )}
                </CardHeader>
                <CardContent>
                    {latestEntry ? (
                        <div>
                            <p className="font-semibold text-lg">{latestEntry.mood}</p>
                            <p className="text-muted-foreground truncate">{latestEntry.notes}</p>
                        </div>
                    ) : (
                       <p className="text-muted-foreground">Your most recent journal entry will appear here.</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
