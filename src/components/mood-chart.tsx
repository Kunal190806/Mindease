"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { MoodEntry } from "@/lib/types";

interface MoodChartProps {
  data: MoodEntry[];
}

const moodColors: { [key: string]: string } = {
  Happy: "hsl(var(--chart-4))",
  Calm: "hsl(var(--chart-2))",
  Sad: "hsl(var(--chart-1))",
  Anxious: "hsl(var(--chart-5))",
  Neutral: "hsl(var(--chart-3))",
};

export function MoodChart({ data }: MoodChartProps) {
  const moodCounts = data.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const chartData = Object.keys(moodCounts).map((mood) => ({
    name: mood,
    count: moodCounts[mood],
    fill: moodColors[mood],
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mood Overview</CardTitle>
        <CardDescription>A summary of your recent mood entries.</CardDescription>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--foreground))" />
              <YAxis allowDecimals={false} stroke="hsl(var(--foreground))" />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--background))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Bar dataKey="count" name="Entries" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-muted-foreground">No mood entries yet. Start journaling to see your trends!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default MoodChart;
