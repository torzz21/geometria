# Geometria per l’appello

Sito per preparare l’appello di Geometria (Fisica): lezioni animate, domande di teoria da scrivere e correggere con una griglia, esercizi con numeri sempre nuovi e simulazione d’esame.
Si apre con un doppio clic su `index.html`. Serve la rete per le formule (MathJax); una volta pubblicato si può installare sul telefono e usare anche senza rete.

- `lezioni/ID.js`: una lezione per file. Regole in `strumenti/LEZIONI.md`, modello `lezioni/cambio.js`. L’elenco è in `motore/elenco.js`, con i rimandi esercizio → slide. `motore/lezioni.js`: motore, piano, spazio 3D, matrici animate.
- `esercizi/ARGOMENTO.js`: ricette ed esercizi. `genera(r)` crea una variante: tutto il caso passa da `r`; `dati` contiene i dati del testo; `sim` è il posto nella simulazione (1 sottospazi e sistemi, 2 applicazioni lineari, 3 autovalori e prodotto scalare, 4 geometria affine; le coniche solo se riaccese). `motore/algebra.js`: conti esatti, LaTeX, lettura delle risposte. `motore/esercizi.js`: correzione, allenamento, simulazione, pagina iniziale.
- `esercizi/teoria.js`: domande aperte (tipo `aperta`: `punti` è la griglia con cui ci si corregge, `lez` la slide in cui se ne parla) e vero/falso (ogni affermazione ha una chiave e la sua prova esatta in `VF` di `strumenti/verifica.py`).
- **Forma dell’esame 2026–27** (riferita dallo studente, non ufficiale): più teoria, niente coniche. Perciò il gruppo `coniche` ha `fuori: true`: resta visibile, ma entra in allenamento, simulazione e percentuale solo con l’interruttore della pagina iniziale. L’allenamento generale è metà teoria e metà esercizi. Le prove pronte sono in `PROVE` di `motore/esercizi.js`.
- Verifiche dopo ogni modifica:
  - esercizi: `python3 strumenti/verifica.py 100` ricalcola da zero le risposte con sympy; `--guasti` controlla che il verificatore si accorga degli errori. Un esercizio nuovo ha bisogno della sua funzione in `strumenti/verifica.py`;
  - lezioni: `python3 strumenti/conti/ID.py` (numeri), `python3 strumenti/prova_lezioni.py controlla ID` (ogni passo, schermo largo e telefono), `… foto ID CARTELLA` per guardare le scene;
  - collegamenti: `node strumenti/rimandi.js`.
- Aggiungendo un file: metterlo in `index.html` (non serve per le lezioni) e nell’elenco `FILE` di `sw.js`. A ogni pubblicazione aumentare `COPIA` in `sw.js`.
- Pubblicazione: repository pubblico `torzz21/geometria`, online su https://torzz21.github.io/geometria/. Va caricato tutto tranne `strumenti/`. Le modifiche locali **non** arrivano online da sole: su richiesta si caricano dal pannello Browser (`github.com/torzz21/geometria/upload/main/CARTELLA`), un file alla volta aspettando che compaia nell’elenco, poi si confrontano i file online con quelli locali.
- Lezioni ed esercizi sono scritti da zero: non mettere qui testi o PDF del docente.
