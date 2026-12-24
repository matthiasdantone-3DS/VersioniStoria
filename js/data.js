// Dati delle storie e delle loro versioni/adattamenti.
// Ogni versione ha: id, storiaId, tipo, titolo, anno, autore/creatore, descrizione, differenze.

window.STORIES = [
  {
    id: "dune",
    titolo: "Dune",
    autore: "Frank Herbert",
    descrizione: "La saga di Dune: il pianeta desertico Arrakis, la spezia, i Fremen e la dinastia Atreides. Qui mettiamo in fila libro, film e serie.",
    copertina: "🪐"
  },
  {
    id: "harry-potter",
    titolo: "Harry Potter",
    autore: "J. K. Rowling",
    descrizione: "Il maghetto di Hogwarts: libri, film e lo spettacolo teatrale. Differenze tra pagina e schermo.",
    copertina: "⚡"
  },
  {
    id: "signore-anelli",
    titolo: "Il Signore degli Anelli",
    autore: "J. R. R. Tolkien",
    descrizione: "La Terra di Mezzo: dal libro alla trilogia di Peter Jackson e alla serie TV.",
    copertina: "💍"
  }
];

window.VERSIONS = [
  // DUNE
  { id: "dune-libro-1965", storiaId: "dune", tipo: "libro", titolo: "Dune", anno: 1965, creatore: "Frank Herbert", descrizione: "Romanzo originale. Paul Atreides arriva su Arrakis. Vincitore del premio Hugo e Nebula.", differenze: [
    "Punto di vista interno e pensieri dei personaggi.",
    "Molte sottotrame e personaggi secondari.",
    "Finale con Paul che accetta il jihad (guerra santa).",
    "Descrizioni dettagliate dell'ecologia di Arrakis."
  ]},
  { id: "dune-messiah-1969", storiaId: "dune", tipo: "libro", titolo: "Dune Messiah", anno: 1969, creatore: "Frank Herbert", descrizione: "Secondo libro. Paul è imperatore, affronta una cospirazione.", differenze: [
    "Tempi più lenti e riflessivi.",
    "Focus su politica e religione.",
    "Paul perde la vista ma 'vede' con la prescienza."
  ]},
  { id: "dune-children-1976", storiaId: "dune", tipo: "libro", titolo: "Children of Dune", anno: 1976, creatore: "Frank Herbert", descrizione: "Terzo libro. I figli di Paul, Leto II e Ghanima.", differenze: [
    "Leto II inizia la trasformazione in verme della sabbia.",
    "Tempi di vita allungati.",
    "La 'Strada Dorata' come tema centrale."
  ]},
  { id: "dune-film-1984", storiaId: "dune", tipo: "film", titolo: "Dune (1984)", anno: 1984, creatore: "David Lynch", descrizione: "Primo adattamento cinematografico, con Kyle MacLachlan.", differenze: [
    "Taglia molte sottotrame del libro.",
    "Aggiunge elementi visivi surreali (Lynch).",
    "Il finale è più lineare e meno ambiguo.",
    "Durata ~2h17, più corto del libro."
  ]},
  { id: "dune-tv-2000", storiaId: "dune", tipo: "serie", titolo: "Frank Herbert's Dune", anno: 2000, creatore: "John Harrison", descrizione: "Miniserie TV in 3 parti.", differenze: [
    "Più fedele al libro rispetto al film del 1984.",
    "Ripristina personaggi e sottotrame tagliate.",
    "Effetti speciali più modesti.",
    "Termina con il jihad di Paul."
  ]},
  { id: "dune-tv-2003", storiaId: "dune", tipo: "serie", titolo: "Children of Dune", anno: 2003, creatore: "Greg Yaitanes", descrizione: "Miniserie che adatta Dune Messiah e Children of Dune.", differenze: [
    "Combina due libri in una sola serie.",
    "Mostra la trasformazione di Leto II.",
    "Più fedele ai libri rispetto al film 1984."
  ]},
  { id: "dune-film-2021", storiaId: "dune", tipo: "film", titolo: "Dune (2021)", anno: 2021, creatore: "Denis Villeneuve", descrizione: "Prima parte, con Timothée Chalamet. Copre circa la metà del libro.", differenze: [
    "Copre solo la prima metà del libro.",
    "Effetti visivi moderni e realistici.",
    "Chani ha un ruolo più visibile fin dall'inizio.",
    "Musica di Hans Zimmer."
  ]},
  { id: "dune-film-2024", storiaId: "dune", tipo: "film", titolo: "Dune: Parte Due", anno: 2024, creatore: "Denis Villeneuve", descrizione: "Seconda parte, completa l'adattamento del primo libro.", differenze: [
    "Completa il primo libro.",
    "Mostra il jihad di Paul in modo più esplicito.",
    "Alia bambina non è ancora nata (a differenza del libro).",
    "Finale più aperto per un terzo film."
  ]},

  // HARRY POTTER
  { id: "hp-libro-1", storiaId: "harry-potter", tipo: "libro", titolo: "Harry Potter e la Pietra Filosofale", anno: 1997, creatore: "J. K. Rowling", descrizione: "Primo libro della saga.", differenze: [
    "Introduce Hogwarts, Voldemort e la magia.",
    "Molti dettagli sul mondo magico."
  ]},
  { id: "hp-film-1", storiaId: "harry-potter", tipo: "film", titolo: "Harry Potter e la Pietra Filosofale", anno: 2001, creatore: "Chris Columbus", descrizione: "Primo film, con Daniel Radcliffe.", differenze: [
    "Taglia diverse sottotrame (es. Quidditch esteso).",
    "Aggiunge scene visive spettacolari.",
    "Peeves il poltergeist è assente."
  ]},
  { id: "hp-libro-7", storiaId: "harry-potter", tipo: "libro", titolo: "Harry Potter e i Doni della Morte", anno: 2007, creatore: "J. K. Rowling", descrizione: "Ultimo libro.", differenze: [
    "Battaglia di Hogwarts dettagliata.",
    "Morte di molti personaggi."
  ]},
  { id: "hp-film-7", storiaId: "harry-potter", tipo: "film", titolo: "Harry Potter e i Doni della Morte - Parte 2", anno: 2011, creatore: "David Yates", descrizione: "Ultimo film.", differenze: [
    "Diviso in due film.",
    "Battaglia più cinematografica.",
    "Epilogo 19 anni dopo."
  ]},
  { id: "hp-teatro", storiaId: "harry-potter", tipo: "fumetto", titolo: "Harry Potter e la Maledizione dell'Erede (teatro)", anno: 2016, creatore: "J. K. Rowling et al.", descrizione: "Spettacolo teatrale (pubblicato come copione).", differenze: [
    "Continua la storia con i figli di Harry.",
    "Formato teatrale, non romanzo."
  ]},

  // SIGNORE DEGLI ANELLI
  { id: "lotr-libro-1", storiaId: "signore-anelli", tipo: "libro", titolo: "La Compagnia dell'Anello", anno: 1954, creatore: "J. R. R. Tolkien", descrizione: "Primo libro.", differenze: [
    "Prosa lenta e descrittiva.",
    "Tom Bombadil presente.",
    "Molti canti e poesie."
  ]},
  { id: "lotr-film-1", storiaId: "signore-anelli", tipo: "film", titolo: "La Compagnia dell'Anello", anno: 2001, creatore: "Peter Jackson", descrizione: "Primo film della trilogia.", differenze: [
    "Taglia Tom Bombadil.",
    "Aggiunge scene d'azione (miniere di Moria).",
    "Arwen ha un ruolo più grande."
  ]},
  { id: "lotr-film-2", storiaId: "signore-anelli", tipo: "film", titolo: "Le Due Torri", anno: 2002, creatore: "Peter Jackson", descrizione: "Secondo film.", differenze: [
    "Battaglia di Helm's Deep ampliata.",
    "Faramir più conflittuale rispetto al libro."
  ]},
  { id: "lotr-film-3", storiaId: "signore-anelli", tipo: "film", titolo: "Il Ritorno del Re", anno: 2003, creatore: "Peter Jackson", descrizione: "Terzo film.", differenze: [
    "Omissione dei capitoli della Contea.",
    "Finali multipli."
  ]},
  { id: "lotr-serie", storiaId: "signore-anelli", tipo: "serie", titolo: "Gli Anelli del Potere", anno: 2022, creatore: "J. D. Payne & Patrick McKay", descrizione: "Serie TV prequel.", differenze: [
    "Ambientata migliaia di anni prima.",
    "Personaggi originali aggiunti.",
    "Non basata direttamente su un libro specifico."
  ]}
];
