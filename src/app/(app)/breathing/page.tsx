import { BreathingTool } from "@/components/breathing-tool";
import { type Metadata } from "next";

export const metadata: Metadata = {
    title: "Breathing Exercises",
};

export default function BreathingPage() {
  return (
    <div className="space-y-8 pt-10 md:pt-0">
        <div>
            <h1 className="text-3xl md:text-4xl font-headline font-bold">Breathing Exercises</h1>
            <p className="text-lg text-muted-foreground mt-2">
                Center yourself with guided breathing techniques for immediate stress relief.
            </p>
        </div>
        <div className="flex justify-center">
            <BreathingTool />
        </div>
    </div>
  );
}
