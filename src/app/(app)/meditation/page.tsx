"use client";

import Image from "next/image";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlayCircle, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { generateMeditationAudio } from "@/ai/flows/meditation-audio-flow";

const meditationSessions = [
  {
    title: "5-Minute Mindfulness",
    description: "A quick session to recenter and focus your mind.",
    duration: "5 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "calm lake",
    script: "Welcome to this 5-minute mindfulness meditation. Find a comfortable position, either sitting or lying down. Close your eyes gently. Begin by bringing your attention to your breath. Notice the sensation of the air entering your nostrils, filling your lungs, and then gently leaving your body. Simply observe, without judgment. Your mind will wander. That's okay. When you notice it has, gently guide it back to your breath. Let's sit in silence for a few moments, just focusing on the rhythm of our breathing... Now, slowly bring your awareness back to the room. Wiggle your fingers and toes. When you're ready, gently open your eyes. Carry this sense of peace with you."
  },
  {
    title: "10-Minute Body Scan",
    description: "Release tension by bringing awareness to your body.",
    duration: "10 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "peaceful forest",
    script: "Begin this 10-minute body scan by finding a comfortable position. Close your eyes and take a few deep breaths. Bring your awareness to your feet. Notice any sensations... warmth, coolness, pressure. Slowly, move your attention up to your ankles, your calves, your knees. Continue this scan up your entire body... your thighs, your hips, your stomach, your chest, your arms, your hands. Acknowledge any tension you find, and with each exhale, imagine it melting away. Now, bring your awareness to your neck, your face, your head. Release any tightness you feel. Finally, take one last full-body breath, feeling a sense of relaxation from head to toe. When you are ready, gently open your eyes."
  },
  {
    title: "Mindful Breathing",
    description: "Anchor yourself in the present moment with your breath.",
    duration: "15 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "soft clouds",
    script: "This 15-minute session is dedicated to mindful breathing. Settle into a comfortable posture. Close your eyes. Your breath is your anchor to the present moment. For the next few minutes, let's focus on the four-part breath. Inhale for a count of four... hold for four... exhale for four... and hold for four. Continue this pattern. (Pause) Let your breath be your guide. If thoughts arise, acknowledge them, and let them float by like clouds in the sky, always returning your focus to the breath. This simple act of mindful breathing can bring profound calm. Take a final deep breath in, and a long, slow breath out. Open your eyes when you feel ready."
  },
  {
    title: "Walking Meditation",
    description: "Connect with your surroundings and body as you walk.",
    duration: "20 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "zen path",
    script: "For this walking meditation, find a space where you can walk back and forth slowly. Begin by standing still, feeling your feet on the ground. As you start to walk, move slower than you normally would. Pay attention to the sensation of lifting one foot, moving it through the air, and placing it back down. Feel the connection with the ground beneath you. Notice the rhythm of your steps, the movement of your body. Your mind doesn't need to be empty; simply be aware of your steps, your breath, and the world around you. This is a practice of being present in motion. When you are finished, stand still for a moment once more, appreciating the connection between mind and body."
  },
   {
    title: "Gratitude Meditation",
    description: "Cultivate a sense of appreciation and thankfulness.",
    duration: "10 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "sunrise field",
    script: "Let's begin this gratitude meditation. Find a quiet space and close your eyes. Bring to mind something you are grateful for today. It can be small, like the warmth of the sun, or large, like the love of your family. Hold this feeling of gratitude in your heart. Let it fill you. Now, think of a person you are grateful for. Picture them in your mind and send them your thanks. Finally, turn that gratitude inward. Be thankful for your own strength, your own breath, your own being. Cultivating gratitude helps us see the beauty in our lives. Carry this warmth with you as you gently open your eyes."
  },
   {
    title: "Deep Sleep Relaxation",
    description: "Prepare your mind and body for a restful night's sleep.",
    duration: "15 min",
    image: "https://placehold.co/600x400.png",
    dataAiHint: "starry night",
    script: "Welcome to this deep sleep relaxation. Lie down comfortably in your bed. Close your eyes and release the day. Let's begin with a few deep, cleansing breaths. Inhale calm, exhale tension. With each breath, feel your body becoming heavier, more relaxed. Imagine a wave of relaxation starting at your toes, slowly moving up through your body... your legs... your torso... your arms... all the way to the crown of your head. Let go of all thoughts, all worries. There is nothing to do, nowhere to be, but here. Allow your body and mind to sink into a state of deep, peaceful rest. Sweet dreams."
  },
];

type MeditationSession = typeof meditationSessions[0];

export default function MeditationPage() {
  const [selectedSession, setSelectedSession] = useState<MeditationSession | null>(null);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSessionClick = async (session: MeditationSession) => {
    setSelectedSession(session);
    setAudioSrc(null);
    setIsLoading(true);
    try {
      const result = await generateMeditationAudio({ script: session.script });
      setAudioSrc(result.audio);
    } catch (error) {
      console.error("Failed to generate audio:", error);
      toast({
        title: "Error",
        description: "Could not generate meditation audio. Please try again later.",
        variant: "destructive",
      });
      setSelectedSession(null);
    } finally {
      setIsLoading(false);
    }
  };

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
                <Card key={session.title} className="group overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer" onClick={() => handleSessionClick(session)}>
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
                             <CardTitle as="h2" className="text-xl">{session.title}</CardTitle>
                             <Badge variant="secondary">{session.duration}</Badge>
                        </div>
                        <CardDescription>{session.description}</CardDescription>
                    </CardHeader>
                </Card>
            ))}
        </div>

        <Dialog open={!!selectedSession} onOpenChange={(isOpen) => !isOpen && setSelectedSession(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{selectedSession?.title}</DialogTitle>
                    <DialogDescription>
                        {selectedSession?.description}
                    </DialogDescription>
                </DialogHeader>
                <div className="flex justify-center items-center h-40">
                    {isLoading ? (
                        <div className="flex flex-col items-center gap-2">
                             <Loader2 className="h-8 w-8 animate-spin text-primary" />
                             <p className="text-muted-foreground">Preparing your session...</p>
                        </div>
                    ) : audioSrc ? (
                        <audio controls autoPlay src={audioSrc} className="w-full">
                            Your browser does not support the audio element.
                        </audio>
                    ) : null}
                </div>
            </DialogContent>
        </Dialog>
    </div>
  );
}
