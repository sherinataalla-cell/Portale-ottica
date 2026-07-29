"use client";

import { useActionState, useState } from "react";
import {
  eventoAppuntamento,
  accettaRichiesta,
  rifiutaRichiesta,
  prendiComeCliente,
} from "@/lib/actions";
import { Errore } from "@/components/ui";

/* Le tre forme di bottone dell'agenda.
 *
 * 44px minimi, 8px fra due bersagli: la postazione è un tablet e prima queste
 * azioni stavano in una colonna a destra, alte 26px, con un campo di testo in
 * mezzo. Al banco, con un dito, era un tiro al bersaglio.
 *
 * `Accetta` NON è ambra, e va spiegato perché era la scelta di G8. L'ambra
 * compare al massimo due volte per schermata, e questa schermata la spende già
 * su «Nuovo appuntamento». Con cinque richieste in un giorno ci sarebbero
 * cinque bottoni ambra: l'accento smette di indicare qualcosa nel momento in
 * cui è ovunque. La riga in attesa si fa notare da sola — filetto verde, fondo
 * tenue, pastiglia verde — e il bottone deve solo essere raggiungibile. */
const BTN_BASE =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded px-4 text-sm font-semibold transition-colors duration-scatto disabled:cursor-not-allowed disabled:opacity-50";
const BTN_SCURO = `${BTN_BASE} bg-inchiostro text-carta hover:bg-black`;
const BTN_CHIARO = `${BTN_BASE} border border-linea bg-white text-inchiostro hover:border-faint hover:bg-carta`;
const BTN_ROSSO = `${BTN_BASE} border border-rosso2-500/40 bg-white text-rosso2-700 hover:bg-rosso2-50`;
/* Senza contorno: «Non ora» non è una via di mezzo fra le altre due, è il
 * permesso di non scegliere. Deve essere raggiungibile e non invitante. */
const BTN_NUDO = `${BTN_BASE} text-soft hover:bg-white`;

/* Il campo del motivo. Facoltativo, e si vede che è facoltativo: nessun
 * asterisco, nessun bordo di allarme. 16px di corpo perché sotto i 16 iOS
 * zooma la pagina appena lo tocchi. */
const CAMPO_MOTIVO =
  "min-h-[44px] w-44 rounded border border-linea bg-white px-3 text-base text-inchiostro placeholder:text-faint focus:border-ambra2-500 focus:outline-none focus:ring-2 focus:ring-ambra2-100";

/**
 * Le azioni sulla riga d'agenda sono consapevoli dello stato (§7):
 *  · in_attesa → Accetta / Rifiuta (le transizioni nuove);
 *  · prenotato → Completato / Non presentato / Annulla (le tre di sempre) e, se la
 *    riga viene dal portale ed è ancora libera, «Prendi come cliente» (§6);
 *  · stati finali → niente.
 *
 * Rende `null` senza contorno quando non c'è niente da fare: una riga chiusa
 * non porta il filetto di separazione di una fascia vuota.
 */
export function AzioniAppuntamento({
  id,
  stato,
  prenotazioneId,
  prendibile,
}: {
  id: string;
  stato: string;
  prenotazioneId?: string | null;
  prendibile?: boolean; // prenotazione accettata dal portale, non ancora presa come cliente
}) {
  if (stato === "in_attesa") return <Fascia><AzioniInAttesa id={id} /></Fascia>;
  if (stato === "prenotato")
    return (
      <Fascia>
        <AzioniPrenotato id={id} />
        {prenotazioneId && prendibile && (
          <PrendiComeCliente prenotazioneId={prenotazioneId} />
        )}
      </Fascia>
    );
  return null;
}

/** La fascia delle azioni: staccata dal contenuto della riga da un filetto,
 *  non da un fondo diverso. Su carta tinta un secondo fondo è già rumore. */
function Fascia({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-3 space-y-3 border-t border-linea pt-3">{children}</div>
  );
}

/** Le tre di sempre su un appuntamento prenotato (comportamento pre-G8). */
function AzioniPrenotato({ id }: { id: string }) {
  const [sc, runC, inC] = useActionState(eventoAppuntamento.bind(null, id, "completa"), null);
  const [sm, runM, inM] = useActionState(eventoAppuntamento.bind(null, id, "mancato"), null);
  const [sa, runA, inA] = useActionState(eventoAppuntamento.bind(null, id, "annulla"), null);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <form action={runC}>
          <button type="submit" disabled={inC} className={BTN_SCURO}>
            {inC ? "…" : "Completato"}
          </button>
        </form>
        <form action={runM}>
          <button type="submit" disabled={inM} className={BTN_CHIARO}>
            {inM ? "…" : "Non presentato"}
          </button>
        </form>
        <form action={runA} className="flex flex-wrap items-center gap-2">
          <input name="motivo" placeholder="Motivo (facolt.)" className={CAMPO_MOTIVO} />
          <button type="submit" disabled={inA} className={BTN_ROSSO}>
            {inA ? "…" : "Annulla"}
          </button>
        </form>
      </div>
      <Errore msg={sc?.errore ?? sm?.errore ?? sa?.errore} />
    </div>
  );
}

/** Accetta / Rifiuta su una richiesta in attesa (§4/§5).
 *
 *  Le due azioni stanno QUI, dentro il giorno, e non nella striscia dei
 *  sospesi in cima: una richiesta si accetta guardando il giorno in cui
 *  cadrebbe. Separarle dal calendario vorrebbe dire due schermate per un
 *  gesto solo. La striscia porta al giorno, il giorno decide. */
function AzioniInAttesa({ id }: { id: string }) {
  const [sac, runAcc, inAcc] = useActionState(accettaRichiesta.bind(null, id), null);
  const [srf, runRif, inRif] = useActionState(rifiutaRichiesta.bind(null, id), null);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <form action={runAcc}>
          <button type="submit" disabled={inAcc} className={BTN_SCURO}>
            {inAcc ? "…" : "Accetta"}
          </button>
        </form>
        <form action={runRif} className="flex flex-wrap items-center gap-2">
          <input name="motivo" placeholder="Motivo (facolt.)" className={CAMPO_MOTIVO} />
          <button type="submit" disabled={inRif} className={BTN_ROSSO}>
            {inRif ? "…" : "Rifiuta"}
          </button>
        </form>
      </div>
      <Errore msg={sac?.errore ?? srf?.errore} />
    </div>
  );
}

/**
 * «Prendi come cliente» — il momento in cui il portale diventa clientela.
 *
 * È un atto separato dall'accettazione, e la separazione è il punto: fino a
 * qui la persona che ha prenotato **non è di nessuno**. Per questo non è una
 * voce in un menù a tendina né un bottone in mezzo agli altri: quando la
 * biforcazione si apre, si apre una schermata.
 *
 * La biforcazione è vera. `cliente_per_telefono` (migrazione 018) cerca un
 * cliente PROPRIO con lo stesso numero normalizzato: se c'è, la scelta è a
 * **tre vie**, e nessuna delle tre è ovvia —
 *
 *   · «Collega quello»  la persona è già tua, evita il doppione. Consigliata,
 *                       e quindi l'unica scura: un doppione in anagrafica si
 *                       paga per anni.
 *   · «Crea nuovo»      omonimo, o un numero di famiglia condiviso fra madre
 *                       e figlio. Succede, e non è un errore.
 *   · «Non ora»         l'appuntamento resta, la persona non diventa cliente.
 *                       Non è un annullamento e non chiede conferma: è
 *                       semplicemente la scelta di non decidere adesso.
 *
 * Forma: **filetto a sinistra**, come l'errore. È lo stesso meccanismo — una
 * cosa che va letta prima delle altre e che non deve chiudersi in una scatola.
 * Ambra perché è una decisione da prendere, non uno stato: qui l'accento sta
 * al posto suo.
 *
 * Marcatura di consenso, per memoria: l'atto NON scrive il consenso
 * commerciale. Chi prenota una visita non ha acconsentito a ricevere
 * pubblicità, e il consenso si raccoglie al banco guardando la persona.
 */
function PrendiComeCliente({ prenotazioneId }: { prenotazioneId: string }) {
  const [fase, setFase] = useState<"idle" | "proposta" | "fatto">("idle");
  const [prop, setProp] = useState<{ id: string; nome: string; cognome: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function avvia() {
    setBusy(true);
    setErr(null);
    const r = await prendiComeCliente(prenotazioneId, "auto");
    setBusy(false);
    if ("errore" in r) setErr(r.errore);
    else if ("proposta" in r) {
      setProp(r.proposta);
      setFase("proposta");
    } else setFase("fatto");
  }

  async function conferma(scelta: "nuovo" | { collega: string }) {
    setBusy(true);
    setErr(null);
    const r = await prendiComeCliente(prenotazioneId, scelta);
    setBusy(false);
    if ("errore" in r) setErr(r.errore);
    else setFase("fatto");
  }

  /* ── Fatto ───────────────────────────────────────────────────────────
   * Non un avviso che scompare: una riga di stato che resta. Verde perché è
   * una buona notizia conclusa, e la spunta perché a colpo d'occhio si legge
   * prima del testo. */
  if (fase === "fatto")
    /* La spunta è nel testo e non è un'icona: `Preso come cliente ✓` è la
       stringa su cui si aggancia l'E2E di G8. Metterci anche `Icona spunta`
       farebbe due spunte accanto, quindi resta il glifo. Andrebbe rifatto
       come icona + parola quando si può toccare l'E2E — vedi RAMO-3 §5. */
    return (
      <p className="text-sm font-semibold text-verde2-700">Preso come cliente ✓</p>
    );

  /* ── La scelta a tre vie ─────────────────────────────────────────── */
  if (fase === "proposta" && prop)
    return (
      <div className="rounded-r border-l-[3px] border-ambra2-500 bg-ambra2-50 px-4 py-3">
        <p className="text-sm text-inchiostro">
          C&apos;è già{" "}
          <span className="font-semibold">
            {prop.cognome} {prop.nome}
          </span>{" "}
          con questo numero.
        </p>
        {/* La conseguenza, detta prima di far scegliere: è l'informazione che
            rende la scelta una scelta invece di un indovinello. */}
        <p className="mt-0.5 text-xs text-soft">
          Collegarlo tiene una scheda sola. Crearne uno nuovo ne fa due, e vanno
          bene: un numero di casa può essere di due persone.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => conferma({ collega: prop.id })}
            className={BTN_SCURO}
          >
            {busy ? "…" : "Collega quello"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => conferma("nuovo")}
            className={BTN_CHIARO}
          >
            {busy ? "…" : "Crea nuovo"}
          </button>
          {/* Terza via. Nessuna chiamata al server: richiude e lascia le cose
              come stanno. L'appuntamento resta accettato in ogni caso. */}
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setFase("idle");
              setProp(null);
              setErr(null);
            }}
            className={BTN_NUDO}
          >
            Non ora
          </button>
        </div>
        <div className="mt-2">
          <Errore msg={err} />
        </div>
      </div>
    );

  /* ── L'innesco ───────────────────────────────────────────────────────
   * Chiaro, non ambra: l'ambra di questa schermata è già spesa sul pulsante
   * «Nuovo appuntamento» in testata. Qui basta che si veda ed è raggiungibile. */
  return (
    <div className="flex flex-col items-start gap-1">
      <button type="button" disabled={busy} onClick={avvia} className={BTN_CHIARO}>
        {busy ? "…" : "Prendi come cliente"}
      </button>
      <Errore msg={err} />
    </div>
  );
}
