export type Mood = 'Happy' | 'Calm' | 'Sad' | 'Anxious' | 'Neutral';

export interface MoodEntry {
  id: string;
  date: string;
  mood: Mood;
  notes: string;
}

export interface GratitudeEntry {
  id: string;
  date: string;
  text: string;
}
