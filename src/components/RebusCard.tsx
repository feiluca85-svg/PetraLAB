"use client";

import { useState } from "react";
import { RebusFigureId, RebusSceneItem, CLASSIC_REBUS_CATALOG } from "@/lib/rebusCatalog";

export interface RebusBlock {
  type: "icon" | "image" | "letters" | "symbol" | "figure";
  emoji?: string;
  text?: string;
  figure?: RebusFigureId;
  overlayText?: string;
  overlayPos?: "top" | "center" | "bottom";
}

export interface RebusData {
  id?: string;
  key: string;
  hint?: string;
  solution?: string;
  firstReading?: string;
  items?: RebusSceneItem[];
  blocks?: RebusBlock[];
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

    // Se l'AI ha passato un id del catalogo, usiamo i dati verificati dal catalogo
    if (parsed?.id) {
      const catalogMatch = CLASSIC_REBUS_CATALOG.find((r) => r.id === parsed.id);
      if (catalogMatch) {
        return {
          cleanText,
          rebus: {
            id: catalogMatch.id,
            key: catalogMatch.key,
            hint: catalogMatch.hint,
            solution: `${catalogMatch.firstReading} = ${catalogMatch.solution}`,
            items: catalogMatch.items,
          },
        };
      }
    }

    if (parsed && (Array.isArray(parsed.items) || Array.isArray(parsed.blocks))) {
      return { cleanText, rebus: parsed as RebusData };
    }
  } catch (e) {
    console.warn("Errore parsing REBUS JSON:", e);
  }
  return { cleanText, rebus: null };
}

/** Disegni SVG a china in bianco e nero stile Settimana Enigmistica */
function InkFigure({ figure }: { figure: RebusFigureId }) {
  const stroke = "currentColor";
  switch (figure) {
    case "re":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          {/* Corona */}
          <path d="M16 32 L12 12 L28 24 L40 8 L52 24 L68 12 L64 32 Z" fill="#fff" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="12" cy="11" r="2.5" fill={stroke} />
          <circle cx="40" cy="7" r="2.5" fill={stroke} />
          <circle cx="68" cy="11" r="2.5" fill={stroke} />
          <line x1="17" y1="28" x2="63" y2="28" stroke={stroke} strokeWidth="2" />
          {/* Viso del Re con barba */}
          <path d="M20 32 C20 52 26 64 40 68 C54 64 60 52 60 32" fill="#fff" stroke={stroke} strokeWidth="2.5" />
          <circle cx="32" cy="42" r="2" fill={stroke} />
          <circle cx="48" cy="42" r="2" fill={stroke} />
          <path d="M36 48 Q40 50 44 48" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          {/* Barba / baffi a tratteggio */}
          <path d="M22 48 Q30 56 40 54 Q50 56 58 48" fill="none" stroke={stroke} strokeWidth="2" />
          <path d="M28 56 L30 64 M35 58 L36 66 M45 58 L44 66 M52 56 L50 64" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "ala":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path
            d="M12 54 C14 34 28 16 66 14 C56 26 52 34 62 34 C50 42 46 46 54 48 C42 52 38 56 44 60 C30 62 20 60 12 54 Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M22 48 L56 22 M20 53 L48 36 M24 57 L42 48" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "osso":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path
            d="M22 34 C14 28 8 36 14 42 C8 48 16 56 22 48 L58 48 C64 56 72 48 66 42 C72 36 66 28 58 34 Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="26" y1="39" x2="54" y2="39" stroke={stroke} strokeWidth="1.4" strokeDasharray="3 3" />
        </svg>
      );
    case "ago":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path d="M16 64 L58 18 C62 14 66 18 62 22 L20 66 Z" fill="#fff" stroke={stroke} strokeWidth="2.3" strokeLinejoin="round" />
          <ellipse cx="57" cy="21" rx="2" ry="4" transform="rotate(42 57 21)" fill="none" stroke={stroke} strokeWidth="1.6" />
          {/* Filo */}
          <path d="M58 20 C72 14 70 40 52 44 C38 47 46 64 64 62" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );
    case "ape":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          {/* Ali */}
          <ellipse cx="34" cy="24" rx="10" ry="14" transform="rotate(-20 34 24)" fill="#fff" stroke={stroke} strokeWidth="2" />
          <ellipse cx="48" cy="24" rx="10" ry="14" transform="rotate(20 48 24)" fill="#fff" stroke={stroke} strokeWidth="2" />
          {/* Corpo */}
          <ellipse cx="42" cy="46" rx="18" ry="12" fill="#fff" stroke={stroke} strokeWidth="2.5" />
          <path d="M34 35 L34 57 M42 34 L42 58 M50 36 L50 56" stroke={stroke} strokeWidth="3" />
          {/* Testa */}
          <circle cx="22" cy="45" r="7" fill="#fff" stroke={stroke} strokeWidth="2.3" />
          <circle cx="20" cy="43" r="1.5" fill={stroke} />
          <path d="M18 39 L12 31 M22 38 L19 30" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M60 46 L68 46" stroke={stroke} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case "oca":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          {/* Corpo oca */}
          <path d="M18 52 C18 40 32 38 44 42 C48 34 50 22 50 18 C50 12 58 12 60 18 L68 20 L60 23 C58 32 56 44 52 52 C44 60 22 60 18 52 Z" fill="#fff" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="55" cy="17" r="1.5" fill={stroke} />
          <path d="M32 58 L30 68 M40 58 L42 68" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 48 Q36 44 44 50" fill="none" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    case "pera":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path d="M40 20 C32 20 30 32 26 40 C20 50 24 66 40 66 C56 66 60 50 54 40 C50 32 48 20 40 20 Z" fill="#fff" stroke={stroke} strokeWidth="2.5" />
          <path d="M40 20 L42 10" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M42 14 C50 10 56 14 52 20 C48 22 44 18 42 14 Z" fill="#fff" stroke={stroke} strokeWidth="2" />
          <path d="M30 52 Q34 58 40 58" fill="none" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "uovo":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path d="M40 14 C26 14 20 38 20 50 C20 62 29 68 40 68 C51 68 60 62 60 50 C60 38 54 14 40 14 Z" fill="#fff" stroke={stroke} strokeWidth="2.5" />
          <path d="M28 50 Q32 58 40 60" fill="none" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "uova":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path d="M28 20 C18 20 14 38 14 48 C14 58 20 64 28 64 C36 64 42 58 42 48 C42 38 38 20 28 20 Z" fill="#fff" stroke={stroke} strokeWidth="2.3" />
          <path d="M52 22 C42 22 38 40 38 50 C38 60 44 66 52 66 C60 66 66 60 66 50 C66 40 62 22 52 22 Z" fill="#fff" stroke={stroke} strokeWidth="2.3" />
        </svg>
      );
    case "ora":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <circle cx="40" cy="42" r="24" fill="#fff" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="42" r="20" fill="none" stroke={stroke} strokeWidth="1.2" />
          <line x1="40" y1="24" x2="40" y2="28" stroke={stroke} strokeWidth="2" />
          <line x1="40" y1="56" x2="40" y2="60" stroke={stroke} strokeWidth="2" />
          <line x1="22" y1="42" x2="26" y2="42" stroke={stroke} strokeWidth="2" />
          <line x1="54" y1="42" x2="58" y2="42" stroke={stroke} strokeWidth="2" />
          <line x1="40" y1="42" x2="40" y2="29" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="40" y1="42" x2="51" y2="42" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="42" r="2.2" fill={stroke} />
        </svg>
      );
    case "vela":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path d="M38 14 L38 52 L16 52 Z" fill="#fff" stroke={stroke} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M42 20 L42 52 L60 52 Z" fill="#fff" stroke={stroke} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M12 56 L68 56 L60 66 L20 66 Z" fill="#fff" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M8 68 Q20 64 32 68 T56 68 T72 68" fill="none" stroke={stroke} strokeWidth="1.8" />
        </svg>
      );
    case "mare":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <path d="M8 34 Q20 24 32 34 T56 34 T72 34" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M8 46 Q20 36 32 46 T56 46 T72 46" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M8 58 Q20 48 32 58 T56 58 T72 58" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "oro":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          {/* Lingotto d'oro */}
          <path d="M18 56 L28 34 L56 34 L64 56 Z" fill="#fff" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M28 34 L34 26 L60 26 L56 34" fill="#fff" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M60 26 L68 48 L64 56" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <text x="41" y="49" textAnchor="middle" fontSize="10" fontWeight="bold" fill={stroke}>AU</text>
        </svg>
      );
    case "orso":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <circle cx="26" cy="24" r="5" fill="#fff" stroke={stroke} strokeWidth="2.2" />
          <circle cx="54" cy="24" r="5" fill="#fff" stroke={stroke} strokeWidth="2.2" />
          <circle cx="40" cy="34" r="16" fill="#fff" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="40" cy="39" rx="7" ry="5" fill="#fff" stroke={stroke} strokeWidth="1.8" />
          <circle cx="40" cy="37" r="2" fill={stroke} />
          <circle cx="34" cy="30" r="1.8" fill={stroke} />
          <circle cx="46" cy="30" r="1.8" fill={stroke} />
          <path d="M22 50 C18 62 24 68 40 68 C56 68 62 62 58 50" fill="#fff" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case "cane":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          {/* Cane stilizzato */}
          <path d="M18 46 C18 36 38 36 48 40 L54 26 C56 22 64 22 66 28 L70 30 L66 36 C64 42 58 44 54 48 L54 64 M48 48 L48 64 M26 48 L26 64 M20 48 L20 64 M18 42 L10 34" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="28" r="1.6" fill={stroke} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
          <rect x="14" y="14" width="52" height="52" rx="8" fill="#fff" stroke={stroke} strokeWidth="2.5" />
          <text x="40" y="46" textAnchor="middle" fontSize="14" fontWeight="bold" fill={stroke}>
            {figure.toUpperCase()}
          </text>
        </svg>
      );
  }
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

  const items: RebusSceneItem[] =
    rebus.items ||
    (rebus.blocks || []).map((b) =>
      b.type === "figure" || b.type === "icon" || b.type === "image"
        ? {
            type: "figure",
            figure: b.figure || "re",
            overlayText: b.overlayText,
            overlayPos: b.overlayPos,
          }
        : { type: "letters", text: b.text || "" }
    );

  return (
    <div
      className={`my-2.5 rounded-xl border-2 p-3 shadow-md select-none font-serif ${
        isDarkMode
          ? "bg-[#141C22] border-slate-500 text-slate-100"
          : "bg-[#FCFAF2] border-slate-900 text-slate-900"
      }`}
    >
      {/* Intestazione identica alla Settimana Enigmistica: REBUS (chiave) */}
      <div className="text-center mb-2">
        <span className="font-sans font-extrabold text-sm sm:text-base tracking-wide">
          REBUS {rebus.key ? `(${rebus.key})` : ""}
        </span>
      </div>

      {/* Vignetta unica a china in bianco e nero */}
      <div
        className={`relative border-2 px-3 py-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4 overflow-hidden ${
          isDarkMode
            ? "bg-[#0E1419] border-slate-400 text-slate-100"
            : "bg-white border-slate-900 text-slate-900"
        }`}
      >
        {/* Linea d'orizzonte di sfondo stile vignetta a china */}
        <div
          className={`absolute left-0 right-0 bottom-7 h-px pointer-events-none ${
            isDarkMode ? "bg-slate-700" : "bg-slate-300"
          }`}
        />

        {items.map((item, idx) => {
          if (item.type === "figure" && item.figure) {
            return (
              <div
                key={idx}
                className="relative z-10 flex flex-col items-center justify-center px-1"
              >
                {item.overlayText && (
                  <span
                    className={`font-serif font-black text-2xl sm:text-3xl leading-none tracking-wider px-1 rounded ${
                      item.overlayPos === "top" ? "-mb-2 z-20" : "my-0"
                    } ${
                      isDarkMode
                        ? "text-white bg-[#0E1419]/80"
                        : "text-slate-950 bg-white/85"
                    }`}
                  >
                    {item.overlayText}
                  </span>
                )}
                <InkFigure figure={item.figure} />
              </div>
            );
          }

          return (
            <span
              key={idx}
              className={`relative z-10 font-serif font-black text-2xl sm:text-3xl tracking-wider uppercase px-1 ${
                isDarkMode ? "text-slate-100" : "text-slate-950"
              }`}
            >
              {item.text}
            </span>
          );
        })}
      </div>

      {/* Pulsanti Indizio / Soluzione */}
      {(rebus.hint || rebus.solution) && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 font-sans">
          {rebus.hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                isDarkMode
                  ? "bg-[#182229] border-[#2A3942] text-amber-300 hover:bg-[#202C33]"
                  : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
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
                  : "bg-white border-emerald-400 text-emerald-800 hover:bg-emerald-50"
              }`}
            >
              {showSolution ? "Nascondi soluzione" : "👁️ Soluzione"}
            </button>
          )}
        </div>
      )}

      {showHint && rebus.hint && (
        <p
          className={`mt-2 text-xs italic px-2.5 py-1.5 rounded-lg text-center font-sans ${
            isDarkMode ? "bg-[#182229] text-amber-200" : "bg-amber-50 text-amber-900 border border-amber-200"
          }`}
        >
          💡 {rebus.hint}
        </p>
      )}

      {showSolution && rebus.solution && (
        <p
          className={`mt-2 text-xs font-bold px-2.5 py-1.5 rounded-lg text-center font-sans ${
            isDarkMode ? "bg-emerald-950/50 text-emerald-300" : "bg-emerald-50 text-emerald-900 border border-emerald-200"
          }`}
        >
          ✅ {rebus.solution}
        </p>
      )}
    </div>
  );
}
