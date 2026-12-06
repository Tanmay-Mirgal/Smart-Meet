export const TRANSCRIPTION_MODES = [
  "auto",
  "hindi_english_marathi",
  "hindi_english",
  "hindi",
  "marathi",
  "english",
] as const;

export type TranscriptionMode = (typeof TRANSCRIPTION_MODES)[number];

/** Which scripts a transcript may contain before it is treated as noise. */
export type ScriptMode = "devanagari_latin" | "latin_only";

export interface ModeProfile {
  scriptMode: ScriptMode;
  /**
   * BCP-47 code (or "multi") sent to NVIDIA Riva ASR. Parakeet multilingual lists Hindi and
   * English; Marathi has no dedicated code, so Marathi modes use "multi".
   */
  nvidiaLanguage: string;
}

const PROFILES: Record<TranscriptionMode, ModeProfile> = {
  hindi_english_marathi: {
    scriptMode: "devanagari_latin",
    nvidiaLanguage: "multi",
  },
  hindi_english: {
    scriptMode: "devanagari_latin",
    nvidiaLanguage: "hi-IN",
  },
  hindi: {
    scriptMode: "devanagari_latin",
    nvidiaLanguage: "hi-IN",
  },
  marathi: {
    scriptMode: "devanagari_latin",
    nvidiaLanguage: "multi",
  },
  english: {
    scriptMode: "latin_only",
    nvidiaLanguage: "en-US",
  },
  auto: {
    scriptMode: "devanagari_latin",
    nvidiaLanguage: "multi",
  },
};

export function isTranscriptionMode(value: unknown): value is TranscriptionMode {
  return typeof value === "string" && (TRANSCRIPTION_MODES as readonly string[]).includes(value);
}

export function parseTranscriptionMode(value: unknown): TranscriptionMode {
  const normalized = typeof value === "string" ? value.trim().toLowerCase() : "";
  return isTranscriptionMode(normalized) ? normalized : "auto";
}

export function getModeProfile(mode: TranscriptionMode): ModeProfile {
  return PROFILES[mode];
}
