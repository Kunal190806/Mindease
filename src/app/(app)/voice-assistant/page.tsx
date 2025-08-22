"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Bot, User, CornerDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { voiceAssistant } from "@/ai/flows/voice-assistant-flow";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
}

export default function VoiceAssistantPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.onresult = (event: any) => {
          let interimTranscript = "";
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              const finalTranscript = event.results[i][0].transcript.trim();
              handleSubmit(finalTranscript);
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }
          setTranscript(interimTranscript);
        };
      }
    }
  }, []);

  const startRecording = () => {
    if (recognitionRef.current) {
      setTranscript("");
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = async (text: string) => {
    if (!text.trim()) return;

    stopRecording();
    setTranscript("");
    setIsLoading(true);
    setChatHistory(prev => [...prev, { sender: 'user', text }]);
    
    try {
      const result = await voiceAssistant({ query: text });
      setChatHistory(prev => [...prev, { sender: 'assistant', text: result.text }]);
      
      if (audioRef.current) {
        audioRef.current.src = result.audio;
        audioRef.current.play();
      }
    } catch (error) {
      console.error("Error with voice assistant:", error);
      setChatHistory(prev => [...prev, { sender: 'assistant', text: "I'm having trouble responding right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-4rem)] pt-10 md:pt-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Voice Assistant</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Talk with your AI companion for support and guidance.
        </p>
      </div>

      <Card className="flex-1 mt-8 flex flex-col">
        <CardContent className="flex-1 flex flex-col p-4 md:p-6">
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {chatHistory.map((message, index) => (
              <div key={index} className={cn("flex items-start gap-3", message.sender === 'user' ? "justify-end" : "justify-start")}>
                {message.sender === 'assistant' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                <div className={cn("p-3 rounded-lg max-w-sm", message.sender === 'user' ? "bg-primary/20" : "bg-muted")}>
                  <p>{message.text}</p>
                </div>
                {message.sender === 'user' && <User className="h-6 w-6 text-primary flex-shrink-0" />}
              </div>
            ))}
             {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                <div className="p-3 rounded-lg bg-muted">
                  <p className="italic">Thinking...</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            <Button
                onClick={isRecording ? stopRecording : startRecording}
                size="icon"
                className={cn("h-20 w-20 rounded-full", isRecording ? "bg-red-500 hover:bg-red-600" : "")}
                disabled={isLoading}
            >
                {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
                <span className="sr-only">{isRecording ? "Stop recording" : "Start recording"}</span>
            </Button>
            <p className="text-sm text-muted-foreground h-5">{isRecording ? (transcript || "Listening...") : "Click the mic to talk"}</p>
            
            <form 
              className="w-full max-w-md flex gap-2"
              onSubmit={(e) => { 
                e.preventDefault(); 
                const formData = new FormData(e.currentTarget);
                const text = formData.get("text") as string;
                handleSubmit(text);
                e.currentTarget.reset();
              }}
            >
              <Input name="text" placeholder="Or type a message..." disabled={isLoading || isRecording} />
              <Button type="submit" disabled={isLoading || isRecording}><CornerDownLeft /></Button>
            </form>
          </div>
        </CardContent>
      </Card>
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
