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
      className={`my-2 rounded-2xl border-2 p-3.5 shadow-sm select-none ${
        isDarkMode
          ? "bg-[#111B21] border-[#25D366]/40 text-white"
          : "bg-amber-50/70 border-amber-300 text-slate-900"
      }`}
    >
      {/* Intestazione */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-inherit">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🧩</span>
          <span className="text-xs font-black uppercase tracking-wider text-[#25D366]">
            Rebus
          </span>
        </div>
        {rebus.key && (
          <span
            className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
              isDarkMode
                ? "bg-[#202C33] border-[#2A3942] text-amber-300"
                : "bg-white border-amber-300 text-amber-800"
            }`}
          >
            Chiave: {rebus.key}
          </span>
        )}
      </div>

      {/* Vignette / Blocchi del Rebus */}
      <div
        className={`rounded-xl p-3 flex flex-wrap items-center justify-center gap-2.5 border ${
          isDarkMode
            ? "bg-[#0B141A] border-[#222E35]"
            : "bg-white border-amber-200/80 shadow-inner"
        }`}
      >
        {rebus.blocks.map((block, idx) => {
          if (block.type === "icon" || block.type === "image") {
            return (
              <div
                key={idx}
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex items-center justify-center text-4xl sm:text-5xl shadow-xs ${
                  isDarkMode
                    ? "bg-[#182229] border-[#2A3942]"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <span>{block.emoji || "❓"}</span>
              </div>
            );
          }

          if (block.type === "symbol") {
            return (
              <span
                key={idx}
                className={`text-xl font-black px-1 ${
                  isDarkMode ? "text-amber-400" : "text-amber-600"
                }`}
              >
                {block.text}
              </span>
            );
          }

          return (
            <div
              key={idx}
              className={`px-3 py-2 rounded-xl border-2 font-black text-xl sm:text-2xl tracking-widest uppercase shadow-xs ${
                isDarkMode
                  ? "bg-rose-950/50 border-rose-500/50 text-rose-300"
                  : "bg-rose-50 border-rose-300 text-rose-700"
              }`}
            >
              {block.text}
            </div>
          );
        })}
      </div>

      {/* Pulsanti Indizio / Soluzione */}
      {(rebus.hint || rebus.solution) && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {rebus.hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                isDarkMode
                  ? "bg-[#182229] border-[#2A3942] text-amber-300 hover:bg-[#202C33]"
                  : "bg-white border-amber-300 text-amber-700 hover:bg-amber-100/50"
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
              {showSolution ? "Nascondi soluzione" : "👁️ Vedi Soluzione"}
            </button>
          )}
        </div>
      )}

      {showHint && rebus.hint && (
        <p
          className={`mt-2 text-xs italic px-2.5 py-1.5 rounded-lg ${
            isDarkMode ? "bg-[#182229] text-amber-200" : "bg-amber-100/70 text-amber-900"
          }`}
        >
          💡 {rebus.hint}
        </p>
      )}

      {showSolution && rebus.solution && (
        <p
          className={`mt-2 text-xs font-bold px-2.5 py-1.5 rounded-lg ${
            isDarkMode ? "bg-emerald-950/50 text-emerald-300" : "bg-emerald-100 text-emerald-900"
          }`}
        >
          ✅ Soluzione: {rebus.solution}
        </p>
      )}
    </div>
  );
}
