"use client";

import { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from '@/lib/utils';

const exercises = {
  "box": { name: "Box Breathing", sequence: [{ text: "Breathe In", duration: 4 }, { text: "Hold", duration: 4 }, { text: "Breathe Out", duration: 4 }, { text: "Hold", duration: 4 }] },
  "478": { name: "4-7-8 Relaxing Breath", sequence: [{ text: "Breathe In", duration: 4 }, { text: "Hold", duration: 7 }, { text: "Breathe Out", duration: 8 }] },
  "simple": { name: "Simple Calm", sequence: [{ text: "Breathe In", duration: 5 }, { text: "Breathe Out", duration: 5 }] },
};

type ExerciseKey = keyof typeof exercises;

export function BreathingTool() {
  const [isRunning, setIsRunning] = useState(false);
  const [exercise, setExercise] = useState<ExerciseKey>("box");
  const [currentStep, setCurrentStep] = useState(0);

  const selectedExercise = useMemo(() => exercises[exercise], [exercise]);
  const totalDuration = useMemo(() => selectedExercise.sequence.reduce((sum, step) => sum + step.duration, 0) * 1000, [selectedExercise]);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      const runSequence = () => {
        let cumulativeDuration = 0;
        selectedExercise.sequence.forEach((step, index) => {
          setTimeout(() => {
            setCurrentStep(index);
          }, cumulativeDuration * 1000);
          cumulativeDuration += step.duration;
        });
      };
      runSequence();
      interval = setInterval(runSequence, totalDuration);
    }
    return () => {
        if (interval) clearInterval(interval);
    };
  }, [isRunning, selectedExercise, totalDuration]);

  const handleStart = () => {
    setCurrentStep(0);
    setIsRunning(true);
  };
  
  const handleStop = () => {
      setIsRunning(false);
      setCurrentStep(0);
  }

  const currentInstruction = selectedExercise.sequence[currentStep];
  const isHolding = currentInstruction.text === 'Hold';
  const isBreathingIn = currentInstruction.text === 'Breathe In';

  return (
    <Card className="text-center w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>{selectedExercise.name}</CardTitle>
        <CardDescription>Follow the guide to find your calm.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-8 p-8">
        <div className="relative h-64 w-64 flex items-center justify-center">
          <div
            className={cn(
              "absolute h-full w-full rounded-full bg-primary/20 transition-transform duration-[2000ms] ease-in-out",
              isRunning && !isHolding ? 'scale-100' : 'scale-50'
            )}
            style={{transitionDuration: isRunning ? `${currentInstruction.duration}s` : '2s', transform: isRunning && !isBreathingIn ? 'scale(0.5)' : 'scale(1)'}}
          />
          <div className="relative z-10 text-center">
            <p className="text-3xl font-bold font-headline transition-opacity duration-500">
              {isRunning ? currentInstruction.text : "Ready?"}
            </p>
            {isRunning && <p className="text-lg text-muted-foreground">{currentInstruction.duration}s</p>}
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full">
            <Select defaultValue={exercise} onValueChange={(value) => { handleStop(); setExercise(value as ExerciseKey); }}>
                <SelectTrigger className="flex-1" disabled={isRunning}>
                    <SelectValue placeholder="Select Exercise" />
                </SelectTrigger>
                <SelectContent>
                    {Object.keys(exercises).map((key) => (
                    <SelectItem key={key} value={key}>{exercises[key as ExerciseKey].name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>

            {!isRunning ? (
                <Button onClick={handleStart} className="w-28">Start</Button>
            ) : (
                <Button onClick={handleStop} variant="outline" className="w-28">Stop</Button>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
