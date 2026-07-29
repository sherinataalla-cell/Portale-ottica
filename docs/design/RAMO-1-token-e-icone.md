# Ramo 1 · `design/token-e-icone`

Primo dei nove. Non cambia una sola schermata di proposito: cambia il vocabolario
sotto, così tutti i rami successivi hanno di che parlare.

---

## Cosa contiene

1. **`tailwind.config.ts`** — palette Limpidia completa, derivata in OKLCH da `#B4551A`
2. **`components/Icone.tsx`** — 60 icone proprietarie, sostituiscono `lucide-react`

---

## 1 · I token

Il file allegato è **completo e sostituisce quello attuale**. Cosa cambia davvero:

| prima | dopo | perché |
|---|---|---|
| `ottone #A67C42` | `ambra-500 #B4551A` | un marchio, un accento. L'ottone era di un prodotto che non esiste più |
| `carta #FAF7F2` | `carta #F9EFEA` | stessa tinta del marchio (47.5°), non un beige a caso |
| `inchiostro #1C1714` | `inchiostro #1D1511` | idem: prima stava a 78°, i grigi litigavano con l'ambra |
| `ambra #C98A2B` (stato) | **eliminato come stato** | non può esistere uno stato dello stesso colore dell'azione |
| `lim-*` valori propri | stessi valori del gestionale | i nomi restano per non rompere le pagine, i valori si unificano |
| raggi Tailwind normali | tutto a 5px | è la pelle «Netta» scelta: strumento, non applicazione |

### La riassegnazione degli stati

L'unica modifica che tocca la logica visiva delle pipeline. La regola: **si colora il
lavoro da fare, non lo stato in sé.**

| stato | prima | dopo | perché |
|---|---|---|---|
| Preventivo / da ordinare | ambra | **grigio** | non è ancora cominciato, non chiede niente |
| In lavorazione / ordinato | ambra | **blu** | in corso, ma non tocca a te |
| Pronta / arrivato | verde | **verde** | è il momento in cui si chiama il cliente |
| Consegnata | verde | **grigio** | è finita: deve togliersi di mezzo |
| In ritardo / annullata | rosso | **rosso** | l'unico vero allarme |

Cinque pastiglie colorate in una tabella sono rumore. Due lo sono molto meno.

---

## 2 · La migrazione, misurata

Ho contato sul repo al commit `347dd4c`:

- **86 occorrenze di `ottone`** in **35 file** — `bg-ottone` 19, `text-ottone-scuro` 17,
  `bg-ottone-scuro` 17, `border-ottone` 13, `bg-ottone-soft` 13, `text-ottone` 6,
  `ring-ottone-soft` 1
- **24 occorrenze di `ambra`** usata come stato, in **12 file**
- **`lucide-react` importato in 22 file**

### Sostituzioni meccaniche (si fanno con find/replace)

```
bg-ottone-soft   →  bg-ambra-50
bg-ottone-scuro  →  bg-ambra-700
bg-ottone        →  bg-ambra-500
text-ottone-scuro→  text-ambra-700
text-ottone      →  text-ambra-600      ← 600, non 500: sul chiaro il 500 fa 4.6
border-ottone    →  border-ambra-500
ring-ottone-soft →  ring-ambra-100
```

Una sola trappola: **`text-ottone` diventa `text-ambra-600`, non 500.** L'ambra 500 come
testo su carta sta a 4.6 — passa per il testo grande e non per quello piccolo. Il 600
sta a 6.17 e passa sempre.

### Sostituzioni da guardare a occhio (12 file)

Le occorrenze di `ambra` come stato **non** si possono sostituire in automatico: bisogna
capire caso per caso se quella pastiglia significa «in lavorazione» (→ blu) o «preventivo»
(→ grigio). Sono ventiquattro punti in dodici file, mezz'ora di lavoro attento.

Attenzione a due file in particolare:
- **`components/ui.tsx`** — è il primitivo, quindi ci passa tutto
- **`app/(app)/agenda/page.tsx`** — la pastiglia «In attesa» di G8 è ottone per scelta
  esplicita; nel nuovo sistema una richiesta in attesa è **verde**, perché è un ricavo
  che aspetta una risposta, non un lavoro in corso

---

## 3 · Le icone

`Icone.tsx` espone la stessa firma già in uso sul portale:

```tsx
import { Icona } from "@/components/Icone";
<Icona nome="occhiale" size={17} />
```

60 icone in otto gruppi. Otto sono di ottica pura — occhiale, sole, occhio, lente,
progressiva, lente a contatto, forottero, montaggio — e **non esistono in nessuna
libreria**: sono il motivo per cui il set va disegnato invece che installato.

Tratto **1.75** su riquadro 24: lucide sta a 2, il portale a 1.7. A 17px il 2 impasta la
montatura e il forottero, l'1.7 sparisce sui monitor sbiaditi.

Cinque icone contengono i due punti del marchio, e solo perché lì i due punti **sono** la
cosa rappresentata: `prescrizione` (i centri ottici sulla riga OD/OS), `forottero` (le
lastrine sull'asse), `occhiale` (le lenti sul ponte), `agenda` (due giorni segnati),
`tre-punti`. Nelle altre cinquantacinque non compaiono.

### Il costo, dichiarato

Lucide ha più di mille icone, questo set ne ha sessanta. Il giorno che serve «duplica riga»
non c'è e va disegnata seguendo le regole scritte in testa al file — non presa altrove, o
in sei mesi il set si sporca. È un costo vero e va accettato sapendolo.

Due non le ho fatte apposta: **tessera sanitaria** e **voucher convenzione**. Arrivano con
la fase fiscale e la fase 5, e meritano un significato preciso invece di riciclare «sconto».

---

## 4 · Prima della PR

- [ ] Parte da `main` aggiornato
- [ ] Nessun file in `supabase/` o `lib/` toccato
- [ ] `lucide-react` fuori da `package.json` **solo quando l'ultimo import è sparito**
- [ ] Le 24 occorrenze di `ambra`-stato riviste una per una, non in automatico
- [ ] L'anteprima guardata **da telefono**
- [ ] Il commento di ritorno, entrambe le voci

---

## 5 · Cosa non fa questo ramo

Non ristiliza niente. Dopo il merge le schermate saranno **le stesse di prima ma ambra
invece che ottone**, con qualche pastiglia di stato diversa. Il guscio, le scatole e le
figure arrivano dai rami 2, 3 e 4.

Se dopo il merge qualcosa sembra sbagliato, è il ramo 2 che manca — non un errore qui.

---

## 6 · Verifica sul repo — cosa è cambiato rispetto al pacchetto

Scritto applicando il ramo su `347dd4c`. Sei punti in cui la realtà del repo non
coincideva col pacchetto di consegna.

### 6.1 · I token si aggiungono, non si sostituiscono

Il `tailwind.config.ts` allegato **sostituiva** i token: cambiava `carta`,
`inchiostro`, `linea`, `soft`, `faint`, toglieva `ottone` e riportava `lim-*`
sui valori del gestionale.

Non si può, e non è un'opinione: c'è una guardia in CI che lo vieta —
`G13c` in `tests/unit/guardie.test.ts`, che confronta i token uno per uno e
dice testualmente «la consegna vieta di toccarli "nemmeno una virgola"».
La stessa guardia verifica anche che `lim-*` **non** collida col gestionale,
cioè esattamente l'unificazione che il file allegato faceva. E DS-01 §9 voce 3
mette quella scelta in capo a Ray, non al design.

Il `PIANO-RAMI.md` invece l'aveva previsto: al ramo 1 chiede scale
«`ambra2-*` e `neutro-*` **additive**». Ho seguito il piano.

Quindi in questo ramo:

| | |
|---|---|
| aggiunto | `ambra2-{50…950}`, `neutro-{50…950}`, `verde2/blu2/rosso2-{50,100,500,600,700}` |
| aggiunto | `transitionDuration: { scatto: 110ms, fuoco: 240ms }` |
| invariato | `carta`, `inchiostro`, `linea`, `soft`, `faint`, `ottone`, `verde`, `ambra`, `blu`, `rosso`, tutto `lim-*` |

**Perché il suffisso `2`.** I nomi `ambra`, `verde`, `blu`, `rosso` sono già
occupati da coppie `DEFAULT`/`soft` che la guardia congela come frammento
contiguo: aggiungere una chiave dentro quegli oggetti la rompe lo stesso.
Le scale nuove vivono accanto. È brutto e va detto: `ambra2-500` non è un
nome che si difende. Il giorno che l'ultimo uso delle vecchie sparisce si
rinomina tutto in un colpo, ed è una riga di `sed` più il ritocco alla guardia.
Quel giorno lo decide Ray.

`ottone` resta nel config ma **non è più usato da nessuna classe**
dell'applicazione. È il ponte che LEGGIMI chiedeva: «l'ottone resta finché
l'ultimo componente vecchio non è sostituito».

### 6.2 · L'inventario era corto di uno, e mancava un esadecimale

- **87 occorrenze di classe, non 86.** Mancava `divide-ottone`, una sola, in
  `app/(app)/agenda/page.tsx:132`.
- **`accent-[#A67C42]`** in `components/WizardVendita.tsx:265` — l'ottone
  scritto a mano come esadecimale dentro una classe arbitraria. Non compare
  cercando `ottone`, e sarebbe sopravvissuto a qualunque find/replace sui token.
  Ora è `accent-ambra2-500`.
- **`app/globals.css`** portava la vecchia palette come esadecimale letterale:
  `body` a `#faf7f2`/`#1c1714` e `::selection` a `#efe4d3`. `body` resta
  com'è — sono i token che non si toccano; `::selection` passa ad
  `ambra2-100`, perché seguiva l'accento e l'accento è cambiato.

### 6.3 · La striscia dei sospesi: ottone → verde, non ambra

In `app/(app)/agenda/page.tsx` le cinque occorrenze della striscia G8
(righe 125, 126, 127, 132, 183) **non** sono passate ad ambra come le altre:
sono andate a `verde2`, come prescrive RAMO-1 §2 e come ripete RAMO-2 sui
`STATI_APPUNTAMENTO`. Una richiesta in attesa è un ricavo che aspetta una
risposta, non un lavoro in corso.

### 6.4 · Le occorrenze di `ambra`-stato, una per una

Erano undici, in sette file. Non ventiquattro: il conteggio del pacchetto
includeva anche gli usi di `ambra` come **azione**, che restano ambra.

| dove | cosa marcava | ora | perché |
|---|---|---|---|
| `agenda:205` | pallino «si sovrappone» | `rosso2-500` | è un conflitto da risolvere, non un accento |
| `cassa/vendite/[id]:43` | pastiglia «Riallineamento» | `tinta="blu"` | è un'eccezione contabile da notare |
| `cassa/vendite/[id]:46` | «la giornata è già chiusa» | `blu2` | avviso di conseguenza |
| `WizardVendita:272` | idem, in scrittura | `blu2` | idem |
| `AzioniVendita:21` | «il magazzino non rientra» | `blu2-700` | conseguenza, non allarme |
| `WizardChiusura:16` | scarto di cassa ≤ 5 cent | `blu2-700` | vedi sotto |
| `WizardChiusura:132` | caparre senza metodo | `blu2-700` | avviso di conteggio |
| `clienti/[id]:259` · `dashboard:115,133` | inviti ad andare ai richiami | **restano ambra** | sono azioni, ed è esattamente il posto dell'ambra |
| `ui.tsx` `badgeTinte` | tinte `ambra` e `ottone` | `ambra2-50/700` | il primitivo: ci passa tutto |

**Un buco vero del sistema, da decidere.** `coloreDiff` in `WizardChiusura`
è una scala a tre: verde sotto mezzo centesimo, *qualcosa* fino a cinque,
rosso oltre. Quel *qualcosa* era ambra e non può più esserlo. Ho messo blu,
ma blu nel sistema vuol dire «in corso, non tocca a te» — e uno scarto di
cassa tocca eccome. **Fra blu e rosso manca un gradino di avvertimento**, e
non c'è nel documento. Va deciso: o si accetta che il rosso copra anche gli
scarti piccoli, o serve un giallo/ocra che non litighi con l'ambra del marchio.

### 6.5 · Le pastiglie `tinta="ottone"` restano, per ora

Cinque punti di chiamata usano ancora `<Badge tinta="ottone">`: i tipi di
richiamo (`richiami/page.tsx` ×3), il tutore legale (`clienti/[id]:151`) e il
tipo di prescrizione (`PrescrizioneCard:26`). La chiave `ottone` in
`badgeTinte` sopravvive come alias e punta all'ambra, quindi **niente si
rompe** e lo schermo resta identico a prima.

Sono però categorie, non azioni: nel sistema nuovo vanno a `neutro`. È lavoro
del **ramo 2**, che riscrive `badgeTinte`. Qui non le tocco perché questo ramo
promette di non cambiare nessuna schermata.

### 6.6 · Le icone: `lucide-react` resta, e mancavano due segni

`components/Icone.tsx` è in questo ramo ma **non è ancora usato da nessuno**,
ed è voluto: la migrazione tocca 22 file e cambierebbe ogni schermata, cioè
l'opposto di quello che questo ramo promette. Va nel suo ramo.

Per prepararla ho fatto l'inventario che nel pacchetto non c'era: **22 file
importano lucide, per 22 icone distinte.** Ecco la corrispondenza col set:

| lucide | set | nota |
|---|---|---|
| Banknote · Clock · Mail · MessageCircle · Minus · Pencil · Plus · Printer · Search · Settings · Trash2 | `contanti` `attesa` `email` `messaggio` `meno` `matita` `piu` `stampa` `cerca` `impostazioni` `cestino` | corrispondenza piena |
| Phone | `richiami` | il cornetto, non `telefono` (che è il cellulare) |
| ChevronLeft · ChevronRight | `freccia-sx` · `freccia-dx` | la freccia ha l'asta: si guarda a occhio |
| CalendarPlus · BookmarkPlus · PackagePlus · UserPlus | `agenda` `nota` `scatola` `clienti` | **il «+» si perde**: o si accetta, o servono quattro varianti |
| PackageSearch | `magazzino` | approssimazione |
| SlidersHorizontal | `filtro` | approssimazione |
| MapPin | **`luogo`** | non esisteva: disegnata qui |
| Wand2 | **`rapido`** | non esisteva: disegnata qui |

Le due nuove seguono la grammatica dichiarata in testa al file — riquadro 24,
area viva 2–22, tratto 1.75, `currentColor`, nessun riempimento — e non sono
prese altrove. `luogo` è un segno di recapito, non di geolocalizzazione:
niente mappe e niente distanze, paletto 4.

Il set sale così a **62**. Restano fuori apposta tessera sanitaria e voucher
convenzione, come già scritto al §3.

### 6.7 · Verifiche passate

```
npx tsc --noEmit          verde
npm test                  141 test verdi, 0 falliti  (compresa G13c)
npm run build             verde, tutte le rotte compilate
```
