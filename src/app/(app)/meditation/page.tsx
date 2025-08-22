import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const meditationSessions = [
  {
    title: "5-Minute Mindfulness",
    description: "A quick session to recenter and focus your mind.",
    duration: "5 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "calm lake"
  },
  {
    title: "10-Minute Body Scan",
    description: "Release tension by bringing awareness to your body.",
    duration: "10 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "peaceful forest"
  },
  {
    title: "Mindful Breathing",
    description: "Anchor yourself in the present moment with your breath.",
    duration: "15 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "soft clouds"
  },
  {
    title: "Walking Meditation",
    description: "Connect with your surroundings and body as you walk.",
    duration: "20 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "zen path"
  },
   {
    title: "Gratitude Meditation",
    description: "Cultivate a sense of appreciation and thankfulness.",
    duration: "10 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "sunrise field"
  },
   {
    title: "Deep Sleep Relaxation",
    description: "Prepare your mind and body for a restful night's sleep.",
    duration: "15 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "starry night"
  },
];

export default function MeditationPage() {
  return (
    <div className="space-y-8 pt-10 md:pt-0">
        <div>
            <h1 className="text-3xl md:text-4xl font-headline font-bold">Guided Meditation</h1>
            <p className="text-lg text-muted-foreground mt-2">
                Find peace and relaxation with our collection of guided sessions.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {meditationSessions.map((session) => (
                <Card key={session.title} className="group overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <div className="relative">
                        <Image
                            src={session.image}
                            alt={session.title}
                            width={600}
                            height={400}
                            className="w-full h-48 object-cover"
                            data-ai-hint={session.dataAiHint}
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <PlayCircle className="h-16 w-16 text-white/80"/>
                        </div>
                    </div>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                             <CardTitle>{session.title}</CardTitle>
                             <Badge variant="secondary">{session.duration}</Badge>
                        </div>
                        <CardDescription>{session.description}</CardDescription>
                    </CardHeader>
                </Card>
            ))}
        </div>
    </div>
  );
}
