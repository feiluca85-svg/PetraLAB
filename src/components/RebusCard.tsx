"use client";

import { useState } from "react";

export interface RebusBlock {
  type: "icon" | "image" | "letters" | "symbol";
  emoji?: string;
  text?: string;
}

export interface RebusData {
  key: string;
  hint?: string;
  solution?: string;
  blocks: RebusBlock[];
}

export function extractRebusFromText(text: string): {
  cleanText: string;
  rebus: RebusData | null;
} {
  const match = text.match(/\[REBUS\]([\s\S]*?)\[\/REBUS\]/i);
  if (!match) {
    return { cleanText: text, rebus: null };
  }

  const cleanText = text.replace(/\[REBUS\][\s\S]*?\[\/REBUS\]/i, "").trim();
  try {
    const rawJson = match[1].replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(rawJson);
    if (parsed && Array.isArray(parsed.blocks)) {
      return { cleanText, rebus: parsed as RebusData };
    }
  } catch (e) {
    console.warn("Errore parsing REBUS JSON:", e);
  }
  return { cleanText, rebus: null };
}

export default function RebusCard({
  rebus,
  isDarkMode = false,
}: {
  rebus: RebusData;
  isDarkMode?: boolean;
}) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div
      className={`my-2.5 rounded-2xl border-2 p-3 shadow-md select-none ${
        isDarkMode
          ? "bg-[#111B21] border-amber-500/40 text-white"
          : "bg-[#FFFDF5] border-slate-800/80 text-slate-900"
      }`}
    >
      {/* Intestazione stile Settimana Enigmistica */}
      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-dashed border-current/20">
        <span className="text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-1.5">
          <span>🧩</span>
          <span>REBUS</span>
        </span>
        <span className="text-[10px] font-semibold opacity-65">
          Stile Classico
        </span>
      </div>

      {/* Vignetta unica illustrata */}
      <div
        className={`relative rounded-xl border-2 px-4 py-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 overflow-hidden ${
          isDarkMode
            ? "bg-gradient-to-b from-[#182630] to-[#0E161B] border-[#2A3942]"
            : "bg-gradient-to-b from-sky-50 via-amber-50/40 to-emerald-50/50 border-slate-700"
        }`}
      >
        {rebus.blocks.map((block, idx) => {
          if (block.type === "icon" || block.type === "image") {
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center px-1 select-none"
              >
                <span className="text-5xl sm:text-6xl leading-none drop-shadow-sm">
                  {block.emoji || "❓"}
                </span>
              </div>
            );
          }

          if (block.type === "symbol") {
            return (
              <span
                key={idx}
                className={`text-2xl font-black px-0.5 ${
                  isDarkMode ? "text-amber-400" : "text-slate-700"
                }`}
              >
                {block.text}
              </span>
            );
          }

          return (
            <span
              key={idx}
              className={`font-serif font-black text-3xl sm:text-4xl tracking-wider uppercase px-1 drop-shadow-2xs ${
                isDarkMode ? "text-rose-400" : "text-red-600"
              }`}
            >
              {block.text}
            </span>
          );
        })}
      </div>

      {/* Striscia Chiave sotto la vignetta */}
      {rebus.key && (
        <div className="mt-2 flex items-center justify-center">
          <div
            className={`px-3.5 py-1 rounded-full border font-mono text-xs font-black tracking-wide ${
              isDarkMode
                ? "bg-[#182229] border-[#2A3942] text-amber-300"
                : "bg-amber-100/80 border-amber-400/60 text-slate-900"
            }`}
          >
            ({rebus.key})
          </div>
        </div>
      )}

      {/* Pulsanti Indizio / Soluzione */}
      {(rebus.hint || rebus.solution) && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
          {rebus.hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                isDarkMode
                  ? "bg-[#182229] border-[#2A3942] text-amber-300 hover:bg-[#202C33]"
                  : "bg-white border-amber-300 text-amber-800 hover:bg-amber-50"
              }`}
            >
              {showHint ? "Nascondi indizio" : "💡 Indizio"}
            </button>
          )}
          {rebus.solution && (
            <button
              type="button"
              onClick={() => setShowSolution((v) => !v)}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                isDarkMode
                  ? "bg-[#182229] border-[#2A3942] text-emerald-400 hover:bg-[#202C33]"
                  : "bg-white border-emerald-300 text-emerald-700 hover:bg-emerald-50"
              }`}
            >
              {showSolution ? "Nascondi soluzione" : "👁️ Soluzione"}
            </button>
          )}
        </div>
      )}

      {showHint && rebus.hint && (
        <p
          className={`mt-2 text-xs italic px-2.5 py-1.5 rounded-lg text-center ${
            isDarkMode ? "bg-[#182229] text-amber-200" : "bg-amber-100/70 text-amber-900"
          }`}
        >
          💡 {rebus.hint}
        </p>
      )}

      {showSolution && rebus.solution && (
        <p
          className={`mt-2 text-xs font-bold px-2.5 py-1.5 rounded-lg text-center ${
            isDarkMode ? "bg-emerald-950/50 text-emerald-300" : "bg-emerald-100 text-emerald-900"
          }`}
        >
          ✅ {rebus.solution}
        </p>
      )}
    </div>
  );
}
