# App pazienti · Cliniche Dentali Nicastro

App web per i pazienti delle Cliniche Dentali Nicastro, pubblicata con GitHub Pages su
https://app.clinichedentalinicastro.it

- `index.html` – l'app (Home, Cure, Prenota, Sedi, Per te)
- `manifest.webmanifest`, `icons/` – installazione sulla schermata Home
- `sw.js` – funzionamento offline (aumentare `VERSION` a ogni modifica)
- `temi.js` – calendario dei temi stagionali
- `assets/` – logo e fotografie
- `CNAME` – dominio personalizzato

## Link appuntamento
`https://app.clinichedentalinicastro.it/?d=GG/MM/AAAA&o=HH:MM&s=tanucci|centostelle|spezzano`
Parametri facoltativi: `t` tipo, `n` nome, `m` durata in minuti, `dr` medico.
L'appuntamento si salva nell'app e si aggiunge al calendario del telefono.

## Prenotazione online
Gli indirizzi delle pagine AppuntamentiOnline vanno in `BOOKING_URLS` dentro `index.html`.

## Temi stagionali
Il calendario è in `temi.js`: Natale (1 dic - 6 gen), Capodanno, Befana, San Valentino, Carnevale e Pasqua
(date calcolate ogni anno), 8 marzo, festa del papà, festa della mamma, estate, rientro a scuola, Halloween,
più il tema del compleanno di chi è nel profilo famiglia. Anteprima: aggiungere `#tema-<id>` all'indirizzo.

## Privacy
Nessun dato viene inviato a server: profilo, familiari, appuntamenti e codici restano nel browser del paziente.
