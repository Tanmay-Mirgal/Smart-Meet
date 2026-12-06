import { nvidiaProvider } from "@/lib/transcription/nvidia";
import type { TranscriptionMode } from "@/lib/transcription/modes";
import {
  TranscriptionProviderError,
  type TranscriptionProviderId,
} from "@/lib/transcription/types";

export { parseTranscriptionMode } from "@/lib/transcription/modes";
export { TranscriptionProviderError } from "@/lib/transcription/types";

export interface TranscriptionOutcome {
  text: string;
  provider: TranscriptionProviderId;
}

/**
 * Transcribes one audio chunk with NVIDIA Riva ASR (Parakeet), the only speech-to-text
 * provider. An empty transcript is a valid answer (silence) and is returned as-is.
 */
export async function transcribeAudio(
  audio: File,
  mode: TranscriptionMode,
  signal?: AbortSignal,
): Promise<TranscriptionOutcome> {
  if (!nvidiaProvider.isConfigured()) {
    throw new Error(
      "No transcription provider is configured. Set NVIDIA_API_KEY (or NVIDIA_ASR_HTTP_URL / NVIDIA_ASR_SERVER).",
    );
  }

  try {
    const text = await nvidiaProvider.transcribe({ audio, mode, signal });
    return { text, provider: nvidiaProvider.id };
  } catch (error) {
    console.warn(
      "[transcribe] nvidia failed:",
      error instanceof TranscriptionProviderError ? error.message : error,
    );
    throw error;
  }
}
