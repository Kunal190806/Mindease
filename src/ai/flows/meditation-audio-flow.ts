'use server';
/**
 * @fileOverview A flow to generate guided meditation audio from text.
 *
 * - generateMeditationAudio - A function that takes a script and returns audio data.
 * - GenerateMeditationAudioInput - The input type for the function.
 * - GenerateMeditationAudioOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateMeditationAudioInputSchema = z.object({
  script: z.string().describe('The guided meditation script to be converted to audio.'),
});
export type GenerateMeditationAudioInput = z.infer<typeof GenerateMeditationAudioInputSchema>;

const GenerateMeditationAudioOutputSchema = z.object({
  audio: z.string().describe('The generated audio as a data URI.'),
});
export type GenerateMeditationAudioOutput = z.infer<typeof GenerateMeditationAudioOutputSchema>;

export async function generateMeditationAudio(
  input: GenerateMeditationAudioInput
): Promise<GenerateMeditationAudioOutput> {
  return meditationAudioFlow(input);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const meditationAudioFlow = ai.defineFlow(
  {
    name: 'meditationAudioFlow',
    inputSchema: GenerateMeditationAudioInputSchema,
    outputSchema: GenerateMeditationAudioOutputSchema,
  },
  async ({ script }) => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: script,
    });

    if (!media) {
      throw new Error('Audio generation failed.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const audioWav = await toWav(audioBuffer);

    return {
      audio: 'data:audio/wav;base64,' + audioWav,
    };
  }
);
