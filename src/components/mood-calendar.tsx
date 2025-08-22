"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import type { MoodEntry } from "@/lib/types";
import { cn, getMoodColor } from '@/lib/utils';
import { eachDayOfInterval, format, isSameDay, startOfMonth } from 'date-fns';

interface MoodCalendarProps {
  data: MoodEntry[];
}

export function MoodCalendar({ data }: MoodCalendarProps) {
  const [month, setMonth] = useState(startOfMonth(new Date()));

  const moodsByDate = data.reduce((acc, entry) => {
    const day = format(new Date(entry.date), 'yyyy-MM-dd');
    if (!acc[day] || new Date(entry.date) > new Date(acc[day].date)) {
      acc[day] = entry;
    }
    return acc;
  }, {} as Record<string, MoodEntry>);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mood Calendar</CardTitle>
        <CardDescription>Your monthly mood overview at a glance.</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
          month={month}
          onMonthChange={setMonth}
          modifiers={{
            happy: (date) => {
              const day = format(date, 'yyyy-MM-dd');
              return moodsByDate[day]?.mood === 'Happy';
            },
            calm: (date) => {
              const day = format(date, 'yyyy-MM-dd');
              return moodsByDate[day]?.mood === 'Calm';
            },
            sad: (date) => {
              const day = format(date, 'yyyy-MM-dd');
              return moodsByDate[day]?.mood === 'Sad';
            },
            anxious: (date) => {
              const day = format(date, 'yyyy-MM-dd');
              return moodsByDate[day]?.mood === 'Anxious';
            },
            neutral: (date) => {
              const day = format(date, 'yyyy-MM-dd');
              return moodsByDate[day]?.mood === 'Neutral';
            },
          }}
          modifiersClassNames={{
            happy: 'bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200 rounded-md',
            calm: 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-md',
            sad: 'bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md',
            anxious: 'bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200 rounded-md',
            neutral: 'bg-yellow-200 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200 rounded-md',
          }}
        />
      </CardContent>
    </Card>
  );
}
