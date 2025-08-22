import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Mood } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getMoodColor = (mood: Mood): string => {
  const moodColorMap: Record<Mood, string> = {
    Happy: "bg-green-500",
    Calm: "bg-blue-500",
    Sad: "bg-gray-500",
    Anxious: "bg-red-500",
    Neutral: "bg-yellow-500",
  };
  return moodColorMap[mood] || "bg-gray-200";
};
