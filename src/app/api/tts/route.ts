import { NextRequest, NextResponse } from "next/server";
import { resolveTutorVoice } from "@/lib/tutors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Cache in memoria per audio già generati (chiave: hash/stringa voce+testo)
const audioCache = new Map<string, { buffer: Buffer; timestamp: number }>();
const MAX_CACHE_SIZE = 80;

function cleanTextForSpeech(text: string, isEnglish: boolean = false): string {
  let clean = text;
  
  // Rimuovi commenti nascosti come <!-- TRACK: ... -->
  clean = clean.replace(/<!--[\s\S]*?-->/g, "");
  
  // Rimuovi blocchi di codice
  clean = clean.replace(/```[\s\S]*?```/g, "");
  clean = clean.replace(/`([^`]+)`/g, "$1");

  if (!isEnglish) {
    // Formule matematiche in italiano
    clean = clean.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 fratto $2");
    clean = clean.replace(/\\text\{([^}]+)\}/g, "$1");
    clean = clean.replace(/\\sqrt\{([^}]+)\}/g, "radice quadrata di $1");
    clean = clean.replace(/\^2\b/g, " alla seconda");
    clean = clean.replace(/\^3\b/g, " alla terza");
    clean = clean.replace(/\^([0-9]+)/g, " alla $1");
    clean = clean.replace(/\\times|\\cdot|\s\*\s/g, " per ");
    clean = clean.replace(/\\div|\s\/\s/g, " diviso ");
    clean = clean.replace(/\s\+\s/g, " più ");
    clean = clean.replace(/\s\-\s/g, " meno ");
    clean = clean.replace(/\s=\s/g, " uguale a ");
    clean = clean.replace(/\s\+-\s|\\pm/g, " più o meno ");
    clean = clean.replace(/\\pi/g, "pi greco");
  } else {
    // Basic math in English
    clean = clean.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 over $2");
    clean = clean.replace(/\\text\{([^}]+)\}/g, "$1");
    clean = clean.replace(/\\sqrt\{([^}]+)\}/g, "square root of $1");
    clean = clean.replace(/\^2\b/g, " squared");
    clean = clean.replace(/\^3\b/g, " cubed");
  }

  // Rimuovi altri comandi LaTeX residui
  clean = clean.replace(/\\([a-zA-Z]+)/g, "");

  // Rimuovi caratteri speciali markdown e simboli
  clean = clean.replace(/[\$\*\#\_`\{\}\[\]\\]/g, " ");

  // Normalizza punteggiatura ed emoji
  clean = clean.replace(/\s+/g, " ").trim();

  return clean;
}

// Fallback server-side su Google Translate TTS con chunking automatico per messaggi lunghi
async function fetchGoogleTTSFallback(text: string, lang: string = "it"): Promise<Buffer> {
  const langCode = lang.startsWith("en") ? "en" : lang.startsWith("fr") ? "fr" : "it";

  // Suddividi il testo in chunk <= 180 caratteri rispettando punteggiatura e spazi
  const chunks: string[] = [];
  let remaining = text.trim();
  while (remaining.length > 0) {
    if (remaining.length <= 180) {
      chunks.push(remaining);
      break;
    }
    let splitIdx = -1;
    for (const sep of [". ", "! ", "? ", "; ", ", ", " "]) {
      const idx = remaining.lastIndexOf(sep, 180);
      if (idx > 60) {
        splitIdx = idx + sep.length;
        break;
      }
    }
    if (splitIdx === -1) splitIdx = 180;
    chunks.push(remaining.slice(0, splitIdx).trim());
    remaining = remaining.slice(splitIdx).trim();
  }

  const buffers = await Promise.all(
    chunks.slice(0, 12).map(async (chunkText) => {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunkText)}&tl=${langCode}&client=tw-ob`;
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
      });
      if (!res.ok) {
        throw new Error(`Google TTS fallback error ${res.status}`);
      }
      const arrayBuf = await res.arrayBuffer();
      return Buffer.from(arrayBuf);
    })
  );

  return Buffer.concat(buffers);
}

function formatEdgeRate(rateInput?: any): string {
  if (!rateInput) return "default";
  if (typeof rateInput === "string") {
    if (rateInput === "default" || rateInput.endsWith("%")) return rateInput;
    const num = parseFloat(rateInput);
    if (!isNaN(num)) rateInput = num;
  }
  if (typeof rateInput === "number") {
    if (rateInput === 1.0) return "default";
    const percent = Math.round((rateInput - 1.0) * 100);
    return percent >= 0 ? `+${percent}%` : `${percent}%`;
  }
  return "default";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, voice, tutorId, gender, lang, rate } = body;

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Testo mancante" }, { status: 400 });
    }

    const isEnglish = (lang || "").startsWith("en");
    const clean = cleanTextForSpeech(text, isEnglish);

    if (!clean) {
      return NextResponse.json({ error: "Testo non pronunciabile" }, { status: 400 });
    }

    // Risolvi la voce neurale Edge adeguata
    const targetVoice = voice || resolveTutorVoice({
      id: tutorId,
      gender: gender,
      voiceLang: lang,
    });

    const targetRate = formatEdgeRate(rate);
    const cacheKey = `${targetVoice}:${targetRate}:${clean}`;

    // Controllo cache
    const cached = audioCache.get(cacheKey);
    if (cached) {
      return new Response(new Uint8Array(cached.buffer), {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=86400, immutable",
        },
      });
    }

    let audioBuffer: Buffer | null = null;

    // 1. Prova primaria: Microsoft Edge Neural TTS (con timeout breve per non bloccare mobile)
    try {
      const { EdgeTTS } = await import("node-edge-tts");
      const [voiceName, pitchVal] = (targetVoice || "").split(":");
      const tts = new EdgeTTS({
        voice: voiceName || "it-IT-ElsaNeural",
        rate: targetRate,
        pitch: pitchVal || "default",
        outputFormat: "audio-24khz-48kbitrate-mono-mp3",
      });

      const edgeAudioPromise = (async () => {
        const chunks: Buffer[] = [];
        for await (const chunk of tts.streamAudio(clean)) {
          if (Buffer.isBuffer(chunk)) {
            chunks.push(chunk);
          }
        }
        return chunks.length > 0 ? Buffer.concat(chunks) : null;
      })();

      const timeoutPromise = new Promise<null>((_, reject) =>
        setTimeout(() => reject(new Error("EdgeTTS timeout")), 2500)
      );

      audioBuffer = await Promise.race([edgeAudioPromise, timeoutPromise]);
    } catch (edgeErr: any) {
      console.warn("EdgeTTS error in serverless, invoking fallback:", edgeErr?.message);
    }

    // 2. Prova secondaria: Google TTS Fallback (se EdgeTTS fallisce su serverless)
    if (!audioBuffer) {
      try {
        audioBuffer = await fetchGoogleTTSFallback(clean, lang || "it");
      } catch (fallbackErr: any) {
        console.error("All TTS engines failed:", fallbackErr?.message);
        throw fallbackErr;
      }
    }

    // Salva in cache con gestione dimensione massima
    if (audioCache.size >= MAX_CACHE_SIZE) {
      const oldestKey = audioCache.keys().next().value;
      if (oldestKey) audioCache.delete(oldestKey);
    }
    audioCache.set(cacheKey, { buffer: audioBuffer, timestamp: Date.now() });

    return new Response(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch (error: any) {
    console.error("Errore sintesi TTS:", error);
    return NextResponse.json(
      { error: error?.message || "Errore durante la sintesi vocale" },
      { status: 500 }
    );
  }
}
