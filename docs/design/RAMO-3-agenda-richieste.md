# Ramo 3 · `design/agenda-richieste`

**È il ramo che G8 stava aspettando.** La fase G8 scrive testualmente:

> Riuso dei token e delle classi esistenti (`PillStatoApp`, palette ottone/ambra,
> `Badge`/`tintaFonte`): **nessuno stile nuovo — l'aspetto verrà sostituito da una
> passata di design già preparata.**

Questa è quella passata. Dipende dai rami 1 e 2.

Tre file, nessun altro: `app/(app)/agenda/page.tsx`, `components/AgendaUI.tsx`,
`components/AzioniAgenda.tsx`. Niente `lib/`, niente `supabase/`, niente `tests/`.
**Il blocco di lettura dei dati della pagina è identico riga per riga** — 91 righe
verificate con `diff`. Cambia solo il JSX.

---

## 1 · Dove stanno le azioni, e perché non nella striscia

Nella tavola 08 avevo argomentato che l'inbox delle richieste andasse nella barra
scura accanto all'utente. Voi l'avete messa dentro l'agenda. Avete ragione voi, e
la conseguenza è una regola di forma:

**la striscia porta al giorno, il giorno decide.**

La striscia dei sospesi guarda da oggi in avanti — una richiesta può essere fra
cinque giorni. Accettarla da lì vorrebbe dire dire sì a un appuntamento senza
vedere in che giornata cade. Quindi la striscia è **solo un elenco di link**, e
`Accetta`/`Rifiuta` vivono nella riga del giorno, dove intorno c'è il resto degli
appuntamenti di quel giorno.

---

## 2 · Cosa cambia a vista

| | prima | dopo |
|---|---|---|
| Striscia sospesi | scatola ottone, bordo su quattro lati | **filetto a sinistra verde**, nessun contorno |
| Riga `in_attesa` | fondo ottone tenue | filetto a sinistra verde + fondo verde tenue |
| Pastiglia «In attesa» | ottone, da `lib/utils` | **verde**, dal sistema visivo |
| Azioni della riga | colonna a destra, bottoni da 26px | **fascia sotto la riga, bersagli da 44px** |
| «Si sovrappone» | pallino ambra da 8px + `title` | **pastiglia rossa con icona e parola** |
| «Prendi come cliente» | due bottoni stretti a destra | **pannello a tre vie, filetto a sinistra** |
| Navigazione del giorno | bersagli da 32px | 44px |
| Icone | `lucide-react` | `components/Icone.tsx` |

### 2.1 · La striscia e la riga: verde, non ottone

L'ottone non esiste più, ma la sostituzione non è meccanica. Una richiesta dal
portale **non** è «un lavoro in corso» (che sarebbe blu) e **non** è un accento
(che sarebbe ambra): è un ricavo che aspetta una risposta. Nel sistema è
esattamente la stessa cosa di una busta *pronta* — qualcuno aspetta che tu faccia
una mossa. Quindi verde, come «Pronta · avvisa».

Il filetto a sinistra invece del bordo tutto attorno, per lo stesso motivo per cui
l'ha l'errore: la striscia non è una scatola con dentro delle cose, è **una cosa
arrivata**, e va letta prima del resto.

Il filetto sulle righe **c'è sempre**, trasparente quando non serve. Se comparisse
solo sulle righe in attesa, tutte le altre si sposterebbero di tre pixel quando
una richiesta arriva o viene accettata.

### 2.2 · `PillStatoApp` non legge più i colori da `lib/`

Prima la pastiglia prendeva `bg` e `fg` come esadecimali da `STATI_APPUNTAMENTO`
in `lib/utils.ts` e li applicava con `style=`. `lib/` è fuori perimetro, quindi
quei colori non li potevo cambiare — e la pastiglia sarebbe rimasta ottone dentro
una riga verde.

La divisione che ho fatto risolve il nodo senza toccare `lib/`:

- **l'etichetta** resta il vocabolario di `lib/utils` (`statoDi(...).label`). Il
  nome di uno stato è un dato, non una scelta di design;
- **il colore** viene dal sistema visivo, tramite `Badge` e una mappa
  `stato → tinta` in `AgendaUI.tsx`.

Gli esadecimali in `lib/utils.ts` restano intatti: semplicemente non pilotano più
questa pastiglia. **È il modello da riusare per `STATI_BUSTA` e `STATI_LAC`**, e
significa che il copia-incolla chiesto in RAMO-2 §5 per gli appuntamenti non serve
più. Per le altre due pipeline sì, finché non hanno lo stesso trattamento.

La firma di `PillStatoApp` non cambia: `{ stato: string }`.

### 2.3 · «Si sovrappone» era invisibile a chi lo doveva leggere

Un pallino ambra da 8px con la spiegazione dentro un attributo `title`. Sul
tablet — che è **la** postazione — il passaggio del mouse non esiste, quindi
quell'avviso non si poteva leggere. E per un daltonico deutan ambra e rosso hanno
contrasto reciproco 1.02: erano lo stesso segno.

Ora è una pastiglia rossa con **icona e parola**: tre canali invece di uno.
Nessuna informazione critica viaggia sul colore da sola, e chi non legge la parola
non è rallentato da essa.

### 2.4 · Le azioni: da 26px a 44px

Prima `Accetta`, `Rifiuta` e il campo del motivo stavano incolonnati a destra
sotto la pastiglia, in bottoni alti 26px con un campo di testo da 128px in mezzo.
Su un tablet, con un dito, era un tiro al bersaglio — e le tre azioni di un
appuntamento prenotato erano quattro bersagli in una colonna larga un terzo di
schermo.

Ora le azioni prendono la riga intera, sotto il contenuto, staccate da un filetto:
44px di altezza, 8px fra due bersagli, campo del motivo a 16px di corpo (sotto i
16 iOS zooma la pagina appena lo tocchi).

Quando non c'è niente da fare — stati finali — `AzioniAppuntamento` rende `null`
e la fascia non esiste: una riga chiusa non porta un filetto che separa il vuoto.

### 2.5 · `Accetta` non è ambra, ed era una scelta di G8

G8 l'aveva messo ambra. L'ho cambiato in inchiostro, e non è un dettaglio.
**L'ambra compare al massimo due volte per schermata**, e questa schermata la
spende già su «Nuovo appuntamento». Con cinque richieste in un giorno ci
sarebbero cinque bottoni ambra: l'accento smette di indicare qualcosa nel
momento in cui è ovunque.

La riga in attesa si fa notare da sola — filetto verde, fondo tenue, pastiglia
verde. Il bottone deve solo essere raggiungibile, e a 44px lo è.

---

## 3 · «Prendi come cliente»: la schermata a tre vie

È il momento in cui il portale diventa clientela, ed è un atto **separato**
dall'accettazione. La separazione è il punto: fino a lì la persona che ha
prenotato non è di nessuno.

La 018 introduce `cliente_per_telefono`, che cerca un cliente proprio con lo
stesso numero normalizzato. Se lo trova, **la scelta è a tre vie e nessuna è
ovvia**:

| via | forma | perché |
|---|---|---|
| **Collega quello** | scura, l'unica | la persona è già tua. Un doppione in anagrafica si paga per anni |
| **Crea nuovo** | chiara | omonimo, o un numero di casa condiviso fra madre e figlio. Succede, e non è un errore |
| **Non ora** | senza contorno | l'appuntamento resta, la persona non diventa cliente. Non è un annullamento e non chiede conferma |

**«Non ora» è nuova.** Prima le vie erano due, e una scelta a due vie senza uscita
è una trappola: chi non sa quale delle due sia giusta non ha modo di rimandare, e
finisce per premere quella sbagliata. Non chiama il server: richiude e lascia
tutto com'era.

Il pannello porta il **filetto a sinistra**, come l'errore — lo stesso meccanismo,
una cosa che va letta prima delle altre e che non si chiude in una scatola. Ambra
perché è una decisione da prendere, e lì l'accento sta al posto suo.

Sopra i bottoni c'è **la conseguenza, detta prima di far scegliere**: «Collegarlo
tiene una scheda sola. Crearne uno nuovo ne fa due, e vanno bene: un numero di
casa può essere di due persone». È la riga che trasforma la scelta da indovinello
in scelta.

**Il consenso commerciale non si scrive**, e lo dico qui perché è la cosa che si
sbaglia per prima: chi prenota una visita non ha acconsentito a ricevere
pubblicità. Il consenso si raccoglie al banco, guardando la persona.

---

## 4 · Due guardie hanno cambiato il disegno

Vale la pena scriverlo perché è il tipo di cosa che non si trova leggendo i
documenti.

**`G19c` mi ha impedito di estrarre un componente.** Avevo messo il pannello in
`components/PrendiComeCliente.tsx`, che è dove uno se lo aspetta. La guardia
`G19c` in `tests/unit/guardie.test.ts` legge **`components/AzioniAgenda.tsx` per
nome** e verifica che contenga `prendiComeCliente`, cioè che passi dall'azione
server e non dalla RPC di scrittura verso `persone`/registro. Spostando il codice
la guardia diventava vera a vuoto: sorvegliava un file dove non c'era più niente
da sorvegliare.

Ho rimesso il pannello dentro `AzioniAgenda.tsx`. Il file è più lungo, e va bene:
è una guardia di sicurezza, e una passata di design non ha alcun motivo per
spostare il codice che una guardia guarda. Se un giorno l'estrazione serve
davvero, si sposta la guardia insieme al codice — e la si sposta chi ha in carico
`tests/`, non chi fa design.

**Gli E2E fissano la copy.** `e2e/g8b-richieste-agenda.spec.ts` si aggancia a
stringhe esatte: `Accetta`, `Rifiuta`, `Completato`, `Non presentato`,
`Prendi come cliente`, `Collega quello`, `Crea nuovo`, il segnaposto
`Motivo (facolt.)`, `con questo numero`, `Preso come cliente ✓`, e
`1 richiesta in sospeso`. Le ho conservate tutte alla lettera.

Una in particolare è più fragile di quanto sembri: il test dice

> `exact`: sullo stesso giorno il nome compare DUE volte — nella riga
> («Carla Sospesa») e nella striscia dei sospesi («· Carla Sospesa»)

cioè **il `·` davanti al nome nella striscia fa parte del contratto di test**.
Togliendolo, `getByText(nome, { exact: true })` troverebbe due nodi e il test
cadrebbe per ambiguità. Ho tenuto la struttura di testo della striscia identica e
cambiato solo colore, spaziatura e corpo.

---

## 5 · Cosa ho lasciato indietro, e perché

- **`Preso come cliente ✓` tiene il glifo di spunta nel testo.** Andrebbe fatto
  come icona più parola, che è la grammatica del sistema; ma la stringa è quella
  su cui si aggancia l'E2E, e mettere anche `Icona spunta` accanto farebbe due
  spunte. Resta il glifo finché non si può toccare l'E2E.
- **Le sale (fase 014).** L'appuntamento appartiene a una sala; un negozio con due
  salette ha un'agenda a due colonne. Qui la colonna è una sola, come prima.
  Non l'ho disegnata perché **è una domanda da fare a un ottico con due sale**,
  non da decidere a tavolino — vedi `dati-mancanti.md` §5.1.
- **I quattro numeri della giornata** non sono qui: vivono in «Oggi», e il
  conteggio delle richieste va esposto fuori dall'agenda (`dati-mancanti.md` §1).
- **La riassegnazione di `STATI_BUSTA` e `STATI_LAC`** resta da fare, e ora c'è
  il modello: §2.2. Vale un ramo suo, perché tocca ordini, buste e magazzino.

---

## 6 · Prima della PR

- [x] Parte da `design/componenti-base`, che parte da `main` aggiornato
- [x] Nessun file in `supabase/`, `lib/` o `tests/` modificato
- [x] Il blocco di lettura della pagina è identico (91 righe, verificate con `diff`)
- [x] Tutte le stringhe su cui si agganciano gli E2E conservate alla lettera
- [x] `npx tsc --noEmit` verde · `npm test` 141 verdi · `npm run build` verde
- [ ] **L'anteprima guardata da telefono e da tablet** — non l'ho potuta aprire:
      le anteprime nascono dai rami sul repo di Ray, e questi rami stanno altrove.
      È la voce che resta aperta, e su questo ramo pesa più che sugli altri due,
      perché tutto il lavoro è sui bersagli da 44px e sul comportarsi bene quando
      la riga va a capo.
