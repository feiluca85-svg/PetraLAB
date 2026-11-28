export type RebusFigureId =
  | "re"
  | "ago"
  | "ala"
  | "ape"
  | "oca"
  | "ora"
  | "orso"
  | "osso"
  | "uovo"
  | "uova"
  | "pera"
  | "mare"
  | "vela"
  | "oro"
  | "cane"
  | "coni"
  | "casa"
  | "sole"
  | "luna"
  | "pane"
  | "mano";

export interface RebusSceneItem {
  type: "figure" | "letters";
  figure?: RebusFigureId;
  text?: string;
  /** Lettere posizionate direttamente sopra/dentro la figura stile Settimana Enigmistica */
  overlayText?: string;
  /** Posizione dell'overlay sulla figura */
  overlayPos?: "top" | "center" | "bottom";
}

export interface RebusItem {
  id: string;
  key: string;
  firstReading: string;
  solution: string;
  hint: string;
  items: RebusSceneItem[];
}

export const CLASSIC_REBUS_CATALOG: RebusItem[] = [
  {
    id: "rebus_fiore_rosso",
    key: "5 5",
    firstReading: "FIO RE R OSSO",
    solution: "FIORE ROSSO",
    hint: "Un sovrano con la corona e qualcosa che piace ai cani...",
    items: [
      { type: "letters", text: "FIO" },
      { type: "figure", figure: "re" },
      { type: "figure", figure: "osso", overlayText: "R", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_palazzo_reale",
    key: "7 5",
    firstReading: "P ALA ZZO RE ALE",
    solution: "PALAZZO REALE",
    hint: "Guarda l'ala dell'uccello e il sovrano con la corona!",
    items: [
      { type: "figure", figure: "ala", overlayText: "P", overlayPos: "top" },
      { type: "letters", text: "ZZO" },
      { type: "figure", figure: "re" },
      { type: "letters", text: "ALE" },
    ],
  },
  {
    id: "rebus_capello_rosso",
    key: "7 5",
    firstReading: "C APE LLO R OSSO",
    solution: "CAPELLO ROSSO",
    hint: "Un insetto laborioso (3 lettere) e un osso!",
    items: [
      { type: "letters", text: "C" },
      { type: "figure", figure: "ape" },
      { type: "letters", text: "LLO" },
      { type: "figure", figure: "osso", overlayText: "R", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_il_mago_svelato",
    key: "2 4 7",
    firstReading: "IL M AGO S VELA TO",
    solution: "IL MAGO SVELATO",
    hint: "Un piccolo oggetto per cucire e una barca...",
    items: [
      { type: "letters", text: "IL" },
      { type: "figure", figure: "ago", overlayText: "M", overlayPos: "top" },
      { type: "figure", figure: "vela", overlayText: "S", overlayPos: "top" },
      { type: "letters", text: "TO" },
    ],
  },
  {
    id: "rebus_giocare_con_gala",
    key: "7 3 4",
    firstReading: "GI OCA RE CON G ALA",
    solution: "GIOCARE CON GALA",
    hint: "Un volatile da cortile, un sovrano e un'ala!",
    items: [
      { type: "letters", text: "GI" },
      { type: "figure", figure: "oca" },
      { type: "figure", figure: "re" },
      { type: "letters", text: "CON" },
      { type: "figure", figure: "ala", overlayText: "G", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_speranza_nuova",
    key: "8 5",
    firstReading: "S PERA NZA N UOVA",
    solution: "SPERANZA NUOVA",
    hint: "Un frutto dolce e due uova nel nido!",
    items: [
      { type: "figure", figure: "pera", overlayText: "S", overlayPos: "top" },
      { type: "letters", text: "NZA" },
      { type: "figure", figure: "uova", overlayText: "N", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_focaccia_doro",
    key: "8 1 3",
    firstReading: "F OCA CCIA D ORO",
    solution: "FOCACCIA D'ORO",
    hint: "L'oca bianca e un prezioso lingotto...",
    items: [
      { type: "figure", figure: "oca", overlayText: "F", overlayPos: "top" },
      { type: "letters", text: "CCIA" },
      { type: "figure", figure: "oro", overlayText: "D", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_sapere_doro",
    key: "6 1 3",
    firstReading: "S APE RE D ORO",
    solution: "SAPERE D'ORO",
    hint: "Un'ape, un re e un lingotto prezioso!",
    items: [
      { type: "figure", figure: "ape", overlayText: "S", overlayPos: "top" },
      { type: "figure", figure: "re" },
      { type: "figure", figure: "oro", overlayText: "D", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_lavorare_molto",
    key: "8 5",
    firstReading: "LAV ORA RE MOLTO",
    solution: "LAVORARE MOLTO",
    hint: "Che cosa segna l'orologio? (3 lettere) + il sovrano!",
    items: [
      { type: "letters", text: "LAV" },
      { type: "figure", figure: "ora" },
      { type: "figure", figure: "re" },
      { type: "letters", text: "MOLTO" },
    ],
  },
  {
    id: "rebus_nuovo_mago",
    key: "5 4",
    firstReading: "N UOVO M AGO",
    solution: "NUOVO MAGO",
    hint: "Un uovo fresco e un ago da cucito!",
    items: [
      { type: "figure", figure: "uovo", overlayText: "N", overlayPos: "top" },
      { type: "figure", figure: "ago", overlayText: "M", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_orso_grosso",
    key: "4 6",
    firstReading: "ORSO GR OSSO",
    solution: "ORSO GROSSO",
    hint: "Un grande animale del bosco e un osso!",
    items: [
      { type: "figure", figure: "orso" },
      { type: "letters", text: "GR" },
      { type: "figure", figure: "osso" },
    ],
  },
  {
    id: "rebus_calmare_il_cane",
    key: "7 2 4",
    firstReading: "CAL MARE IL CANE",
    solution: "CALMARE IL CANE",
    hint: "Le onde dell'acqua (4 lettere) e il miglior amico dell'uomo...",
    items: [
      { type: "letters", text: "CAL" },
      { type: "figure", figure: "mare" },
      { type: "letters", text: "IL" },
      { type: "figure", figure: "cane" },
    ],
  },
  {
    id: "rebus_operaio_doro",
    key: "7 1 3",
    firstReading: "O PERA IO D ORO",
    solution: "OPERAIO D'ORO",
    hint: "Un frutto dolce e un lingotto prezioso!",
    items: [
      { type: "letters", text: "O" },
      { type: "figure", figure: "pera" },
      { type: "letters", text: "IO" },
      { type: "figure", figure: "oro", overlayText: "D", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_treno_nuovo",
    key: "5 5",
    firstReading: "T RE NO N UOVO",
    solution: "TRENO NUOVO",
    hint: "Un sovrano con la corona e un uovo fresco!",
    items: [
      { type: "figure", figure: "re", overlayText: "T", overlayPos: "top" },
      { type: "letters", text: "NO" },
      { type: "figure", figure: "uovo", overlayText: "N", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_scala_reale",
    key: "5 5",
    firstReading: "SC ALA RE ALE",
    solution: "SCALA REALE",
    hint: "L'ala spiegata e il re con la corona!",
    items: [
      { type: "letters", text: "SC" },
      { type: "figure", figure: "ala" },
      { type: "figure", figure: "re" },
      { type: "letters", text: "ALE" },
    ],
  },
  {
    id: "rebus_corso_nuovo",
    key: "5 5",
    firstReading: "C ORSO N UOVO",
    solution: "CORSO NUOVO",
    hint: "Un grande animale del bosco e un uovo fresco!",
    items: [
      { type: "figure", figure: "orso", overlayText: "C", overlayPos: "top" },
      { type: "figure", figure: "uovo", overlayText: "N", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_morso_di_cane",
    key: "5 2 4",
    firstReading: "M ORSO DI CANE",
    solution: "MORSO DI CANE",
    hint: "Un orso e un cagnolino...",
    items: [
      { type: "figure", figure: "orso", overlayText: "M", overlayPos: "top" },
      { type: "letters", text: "DI" },
      { type: "figure", figure: "cane" },
    ],
  },
  {
    id: "rebus_svelare_il_mago",
    key: "7 2 4",
    firstReading: "S VELA RE IL M AGO",
    solution: "SVELARE IL MAGO",
    hint: "Una barca a vela, un re e un ago da cucito!",
    items: [
      { type: "figure", figure: "vela", overlayText: "S", overlayPos: "top" },
      { type: "figure", figure: "re" },
      { type: "letters", text: "IL" },
      { type: "figure", figure: "ago", overlayText: "M", overlayPos: "top" },
    ],
  },
  {
    id: "rebus_esplorare_il_mare",
    key: "9 2 4",
    firstReading: "ESPL ORA RE IL MARE",
    solution: "ESPLORARE IL MARE",
    hint: "Che cosa segna l'orologio? Poi c'è un re e le onde...",
    items: [
      { type: "letters", text: "ESPL" },
      { type: "figure", figure: "ora" },
      { type: "figure", figure: "re" },
      { type: "letters", text: "IL" },
      { type: "figure", figure: "mare" },
    ],
  },
];
