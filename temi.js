/*
  CALENDARIO DEI TEMI DELL'APP
  ----------------------------
  L'app sceglie da sola il tema in base alla data italiana.
  Se due temi si sovrappongono vince quello con "priorita" più alta.

  Per ogni tema:
  - dal / al ......... date "MM-GG" (il periodo può scavalcare l'anno, es. dal "12-01" al "01-06")
  - calcolo .......... per le feste mobili: "carnevale", "pasqua", "festa-mamma" (al posto di dal/al)
  - colori ........... sfondo e testo del riquadro, accento per i dettagli
  - decorazione ...... "neve", "coriandoli" oppure nessuna
  - icona ............ stella, cuore, maschera, mimosa, uovo, fiore, sole, matita, zucca, torta
  - titolo, testo .... cosa leggono i pazienti nella Home
  - azione ........... pulsante facoltativo (testo + sezione dell'app: #prenota, #perte, #cure, #sedi)

  Per vedere un tema in anteprima aprire l'app con #tema-<id> in fondo all'indirizzo,
  per esempio https://app.clinichedentalinicastro.it/#tema-sanvalentino
*/
window.TEMI = [
  {
    id: "natale", nome: "Natale", dal: "12-01", al: "01-06", priorita: 1,
    colori: { sfondo: "#7A1F2B", testo: "#FFFFFF", accento: "#E2C275" },
    decorazione: "neve", icona: "stella",
    titolo: "Buone feste dalle Cliniche Nicastro",
    testo: "Tra pranzi e dolci delle feste, il sorriso merita qualche cura in più. Ti aspettiamo nelle nostre sedi.",
    azione: { testo: "Prenota il controllo", link: "#prenota" }
  },
  {
    id: "capodanno", nome: "Capodanno", dal: "12-31", al: "01-01", priorita: 2,
    colori: { sfondo: "#0B1D3A", testo: "#FFFFFF", accento: "#E0C26B" },
    decorazione: "coriandoli", icona: "stella",
    titolo: "Buon anno!",
    testo: "Grazie per averci affidato il tuo sorriso anche quest’anno. Ci vediamo nel nuovo anno."
  },
  {
    id: "befana", nome: "Befana", dal: "01-06", al: "01-06", priorita: 2,
    colori: { sfondo: "#3B2A4A", testo: "#FFFFFF", accento: "#E0B15A" },
    decorazione: "neve", icona: "stella",
    titolo: "Buona Befana!",
    testo: "La Befana porta i dolci, noi pensiamo al dopo: un buon controllo per ripartire."
  },
  {
    id: "sanvalentino", nome: "San Valentino", dal: "02-10", al: "02-14", priorita: 1,
    colori: { sfondo: "#B0304A", testo: "#FFFFFF", accento: "#F6C1CC" },
    decorazione: "", icona: "cuore",
    titolo: "Il sorriso più bello è quello che regali",
    testo: "Buon San Valentino dalle Cliniche Dentali Nicastro.",
    azione: { testo: "Prenota per due", link: "#prenota" }
  },
  {
    id: "carnevale", nome: "Carnevale", calcolo: "carnevale", priorita: 1,
    colori: { sfondo: "#5B2C83", testo: "#FFFFFF", accento: "#F2C14E" },
    decorazione: "coriandoli", icona: "maschera",
    titolo: "Buon Carnevale!",
    testo: "A Carnevale ogni scherzo vale, tranne trascurare il sorriso."
  },
  {
    id: "festadonna", nome: "Festa della donna", dal: "03-08", al: "03-08", priorita: 1,
    colori: { sfondo: "#F2D249", testo: "#000B26", accento: "#5E7F2E" },
    decorazione: "", icona: "mimosa",
    titolo: "Buon 8 marzo",
    testo: "A tutte le donne che ogni giorno si prendono cura di sé e degli altri."
  },
  {
    id: "festapapa", nome: "Festa del papà", dal: "03-19", al: "03-19", priorita: 1,
    colori: { sfondo: "#216F99", testo: "#FFFFFF", accento: "#9ABDD0" },
    decorazione: "", icona: "cuore",
    titolo: "Auguri a tutti i papà",
    testo: "Buona festa del papà dalle Cliniche Dentali Nicastro."
  },
  {
    id: "pasqua", nome: "Pasqua", calcolo: "pasqua", priorita: 1,
    colori: { sfondo: "#E8F3D6", testo: "#000B26", accento: "#5E8C46" },
    decorazione: "", icona: "uovo",
    titolo: "Buona Pasqua",
    testo: "Uova, colombe e pranzi in famiglia: dopo le feste, un controllo per ripartire."
  },
  {
    id: "festamamma", nome: "Festa della mamma", calcolo: "festa-mamma", priorita: 1,
    colori: { sfondo: "#F4D6DE", testo: "#000B26", accento: "#B0304A" },
    decorazione: "", icona: "fiore",
    titolo: "Auguri a tutte le mamme",
    testo: "Il primo sorriso che abbiamo imparato è il loro."
  },
  {
    id: "estate", nome: "Estate", dal: "07-15", al: "08-31", priorita: 0,
    colori: { sfondo: "#3398CD", testo: "#FFFFFF", accento: "#F6D365" },
    decorazione: "", icona: "sole",
    titolo: "Buone vacanze!",
    testo: "Prima di partire, un controllo ti fa viaggiare sereno. Se hai un’urgenza, scrivici su WhatsApp.",
    azione: { testo: "Prenota prima di partire", link: "#prenota" }
  },
  {
    id: "scuola", nome: "Rientro a scuola", dal: "09-01", al: "09-21", priorita: 0,
    colori: { sfondo: "#E3F8FC", testo: "#000B26", accento: "#216F99" },
    decorazione: "", icona: "matita",
    titolo: "Si torna a scuola",
    testo: "È il momento giusto per il controllo dei più piccoli, con la nostra ortodonzia pediatrica.",
    azione: { testo: "Prenota per i bambini", link: "#prenota" }
  },
  {
    id: "halloween", nome: "Halloween", dal: "10-25", al: "10-31", priorita: 0,
    colori: { sfondo: "#1E1B2E", testo: "#FFFFFF", accento: "#F28C28" },
    decorazione: "", icona: "zucca",
    titolo: "Dolcetto o scherzetto?",
    testo: "Dopo i dolcetti, uno scherzetto alla placca: spazzolino e filo prima di dormire."
  }
];

/* Tema del compleanno: si accende da solo il giorno del compleanno di chi è nel profilo
   della famiglia (sezione Per te) e vince su tutti gli altri. {nome} diventa il nome. */
window.TEMA_COMPLEANNO = {
  id: "compleanno", nome: "Compleanno", priorita: 10,
  colori: { sfondo: "#216F99", testo: "#FFFFFF", accento: "#F6D365" },
  decorazione: "coriandoli", icona: "torta",
  titolo: "Buon compleanno, {nome}!",
  testo: "Tanti auguri dalle Cliniche Dentali Nicastro. Se ti abbiamo mandato un codice auguri, salvalo nella sezione Per te.",
  azione: { testo: "I miei codici", link: "#perte" }
};
