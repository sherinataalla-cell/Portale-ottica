import {
  STATI_APPUNTAMENTO,
  TIPI_APPUNTAMENTO,
  TIPI_RICHIAMO,
  statoDi,
} from "@/lib/utils";
import { Badge } from "@/components/ui";

/** Ora HH:MM di PARETE italiana da un timestamp ISO (Europe/Rome, non UTC del
 *  processo): l'appuntamento delle 10:00 si legge «10:00» anche in produzione,
 *  qualunque sia l'istante assoluto salvato. Vedi lib/utils § fuso / TODO §6. */
const FMT_ORA_ROMA = new Intl.DateTimeFormat("it-IT", {
  timeZone: "Europe/Rome",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function oraDi(iso: string): string {
  return FMT_ORA_ROMA.format(new Date(iso));
}

export function oraFine(iso: string, durataMin: number): string {
  return FMT_ORA_ROMA.format(new Date(new Date(iso).getTime() + durataMin * 60000));
}

export function etichettaTipoApp(tipo: string): string {
  return TIPI_APPUNTAMENTO[tipo] ?? tipo;
}

export function etichettaTipoRichiamo(tipo: string): string {
  return TIPI_RICHIAMO[tipo] ?? tipo;
}

/**
 * Tinta della pastiglia di stato, dal sistema visivo.
 *
 * L'ETICHETTA resta il vocabolario di `lib/utils` (`STATI_APPUNTAMENTO`): il
 * nome dello stato è un dato, non una scelta di design. Il COLORE invece è
 * nostro, e per questo non lo leggiamo più dagli esadecimali scritti a mano
 * dentro quella lista — che restano lì, intatti, perché `lib/` è fuori
 * perimetro, ma non pilotano più questa pastiglia.
 *
 * La regola è quella di sistema: si colora il lavoro da fare, non lo stato.
 *  · in_attesa → VERDE. Era ottone «per saltare all'occhio» (G8 §3). L'ottone
 *    non esiste più, e una richiesta dal portale è la stessa cosa di una busta
 *    pronta: qualcuno aspetta che tu faccia una mossa. È il verde a dirlo.
 *  · prenotato → blu: in agenda, non tocca a te adesso.
 *  · completato e annullato → grigi. Sono finiti: si togliono di mezzo. Un
 *    appuntamento annullato non è un guasto, è una cosa che succede.
 *  · mancato → rosso. È l'unico vero buco: uno slot che nessuno ha usato.
 */
const TINTA_STATO_APP: Record<string, "verde" | "blu" | "neutro" | "rosso"> = {
  in_attesa: "verde",
  prenotato: "blu",
  completato: "neutro",
  mancato: "rosso",
  annullato: "neutro",
};

export function PillStatoApp({ stato }: { stato: string }) {
  const s = statoDi(STATI_APPUNTAMENTO, stato);
  return <Badge tinta={TINTA_STATO_APP[stato] ?? "neutro"}>{s.label}</Badge>;
}
