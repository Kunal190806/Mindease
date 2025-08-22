import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="space-y-8 pt-10 md:pt-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Privacy Policy</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Your trust and privacy are of the utmost importance to us.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <CardTitle as="h2">Our Commitment to Your Privacy</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 prose prose-p:text-foreground text-foreground max-w-none">
            <p>
                MindEase is designed to be a private sanctuary for your thoughts and feelings. We believe that your personal data is yours and yours alone.
            </p>
            <h3 className="text-xl font-bold font-headline">Data Storage</h3>
            <p>
                All the data you enter into this application, including your mood journal entries, gratitude notes, and any other personal information, is stored exclusively on your own device in your browser&apos;s local storage.
            </p>
            <h3 className="text-xl font-bold font-headline">No Data Sharing</h3>
            <p>
                We do not have a server database to store your personal data. This means we cannot see, access, share, or sell your information to any third parties. Your data never leaves your computer or mobile device.
            </p>
             <h3 className="text-xl font-bold font-headline">AI Features</h3>
            <p>
                The AI-powered features, such as the AI Companion and Voice Assistant, process your input to generate responses. This data is sent to the AI model provider to provide the service, but it is not stored or used to train the models. Your interactions are not linked to your identity.
            </p>
            <h3 className="text-xl font-bold font-headline">Your Control</h3>
            <p>
                You have full control over your data. You can delete your entries at any time within the app, and you can clear your browser&apos;s cache to permanently erase all stored information.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
