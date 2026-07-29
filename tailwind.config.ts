import type { Config } from "tailwindcss";

/**
 * Palette VISTA Gestionale — carta e inchiostro, ottone come accento.
 * Gli stati (verde/ambra/blu/rosso) riprendono i colori già usati
 * nelle pipeline della demo (STATI_LAC / STATI_BUSTA).
 *
 * ── Ramo design/token-e-icone ──────────────────────────────────────────
 * Le scale Limpidia sono AGGIUNTE, non sostituite: `ambra2-*`, `neutro-*`,
 * `verde2-*`, `blu2-*`, `rosso2-*`. Ogni token preesistente resta al suo
 * valore — è la regola §1 della consegna, ed è sorvegliata dalla guardia
 * G13c in `tests/unit/guardie.test.ts`.
 *
 * Perché il suffisso `2`: i nomi `ambra`, `verde`, `blu`, `rosso` sono già
 * presi da coppie DEFAULT/soft che la guardia congela. Le scale nuove non
 * possono estendere quegli oggetti senza romperla, quindi vivono accanto.
 * Quando l'ultimo uso delle vecchie sarà sparito si rinominano in un colpo
 * solo — ed è una decisione di Ray, non del design (DS-01 §9, voce 3).
 *
 * Tutto è derivato in OKLCH dall'ambra del marchio #B4551A
 * (L 0.559 · C 0.141 · h 47.5°): `ambra2-500` È il marchio, non un valore
 * vicino. Anche i neutri stanno a 47.5° con croma ~0.01.
 *
 * REGOLE (non sono stile, sono struttura):
 *   · l'ambra è l'AZIONE e il marchio. Non è mai uno stato.
 *   · su fondo scuro si usa ambra2-300: il 500 su inchiostro fa 3.84, sotto soglia.
 *   · neutro-500 non porta testo (4.27 su carta). Bordi e icone soltanto.
 *   · si colora il lavoro da fare, non lo stato in sé: preventivo e consegnata
 *     restano grigi perché non chiedono niente a nessuno.
 *
 * Contrasti verificati:
 *   bianco su ambra2-500 4.94 · ambra2-600 su carta 6.17
 *   ambra2-300 su inchiostro 9.51 · neutro-600 su carta 5.88
 */
export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carta: "#FAF7F2",
        inchiostro: "#1C1714",
        ottone: { DEFAULT: "#A67C42", soft: "#EFE4D3", scuro: "#8A6533" },
        linea: "#E7DFD2",
        soft: "#6B5D50",
        faint: "#B9AA97",
        verde: { DEFAULT: "#127E7A", soft: "#E2F0EE" },
        ambra: { DEFAULT: "#C98A2B", soft: "#F7EEDD" },
        blu: { DEFAULT: "#5B6DA8", soft: "#E7EAF6" },
        rosso: { DEFAULT: "#B0483F", soft: "#F6E4E2" },
        // Portale Limpidia — spazio di nomi SEPARATO dai token del gestionale.
        // Stessi nomi concettuali (carta/inchiostro/ambra) ma VALORI Limpidia:
        // usare `lim-*` sul portale evita di ereditare la palette del gestionale.
        lim: {
          inchiostro: "#171512",
          carta: "#F2F2F0",
          ambra: "#B4551A",
          ambraScura: "#93430F",
          ambraSoft: "#F6E8DE",
          linea: "#E2E0DC",
          soft: "#6E6A64",
          faint: "#8B877F",
        },

        /* ══ Scale Limpidia · AGGIUNTE ══════════════════════════════════
         * Nulla qui sotto sostituisce un token di sopra.
         */

        // L'accento e il marchio. Il 500 è #B4551A, il colore di Limpidia.
        ambra2: {
          50: "#FEF3ED", 100: "#FAE2D7", 200: "#F7CAB4", 300: "#EFA783",
          400: "#D87C4C", 500: "#B4551A", 600: "#963F00", 700: "#732E00",
          800: "#521F00", 900: "#371100", 950: "#230700",
        },

        // I grigi: stessa tinta del marchio (47.5°) con croma 0.01. Non sono
        // neutri veri, sono ambra spentissima — è il meccanismo della coerenza.
        neutro: {
          50: "#F7F4F3", 100: "#EAE7E6", 200: "#D7D4D2", 300: "#BFB9B7",
          400: "#9D9693", 500: "#79736F", 600: "#625B58", 700: "#4A4442",
          800: "#342F2D", 900: "#211D1C", 950: "#12100F",
        },

        // Stati. Solo dove c'è lavoro da fare.
        // pronta / arrivato — è il momento in cui si chiama il cliente
        verde2: { 50: "#EFF7F3", 100: "#DBEDE4", 500: "#2E8666",
                  600: "#0C6E4F", 700: "#00533A" },
        // in lavorazione / ordinato — in corso, non tocca a te
        blu2:   { 50: "#F1F6FB", 100: "#DEE9F5", 500: "#4878A8",
                  600: "#31608E", 700: "#1E4870" },
        // in ritardo / errore — l'unico vero allarme
        rosso2: { 50: "#FEF1F2", 100: "#FCE0E2", 500: "#B74B5E",
                  600: "#9B3348", 700: "#7A1E33" },
      },
      fontFamily: {
        ui: ["var(--font-ui)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        // Portale: Gabarito (display) e Figtree (testo), caricati in
        // app/(portale)/layout.tsx come variabili CSS proprie.
        "lim-display": ["var(--font-lim-display)", "system-ui", "sans-serif"],
        "lim-testo": ["var(--font-lim-testo)", "system-ui", "sans-serif"],
      },

      // Spigoli: la pelle «Netta». Tutto vicino ai 5px — strumento da banco,
      // non applicazione. `rounded-full` resta pieno: serve alle pastiglie.
      // Ramo design/componenti-base.
      borderRadius: {
        DEFAULT: "5px",
        sm: "3px",
        md: "5px",
        lg: "6px",
        xl: "8px",
        "2xl": "10px",
      },

      // Movimento. Dentro il gestionale: solo conferma, mai decorazione.
      // `fuoco` è la messa a fuoco del portale e qui dentro non si usa.
      transitionDuration: { scatto: "110ms", fuoco: "240ms" },
    },
  },
  plugins: [],
} satisfies Config;
