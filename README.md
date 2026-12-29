# Esercizi di Geometria

Sito di esercizi per l'appello di Geometria (Fisica): numeri sempre nuovi, correzione, aiuti, soluzioni con i passaggi, simulazione d'esame.
Si apre con un doppio clic su `index.html`. Serve la rete per le formule (MathJax); una volta pubblicato si può installare sul telefono e usare anche senza rete.

- `motore/algebra.js`: conti esatti, scrittura in LaTeX, lettura delle risposte. `motore/esercizi.js`: correzione, allenamento, simulazione.
- `esercizi/ARGOMENTO.js`: ricette ed esercizi. `genera(r)` crea una variante: tutto il caso passa da `r`; `dati` contiene i dati del testo; `sim` è il posto nella simulazione (1 sottospazi e sistemi, 2 applicazioni lineari, 3 autovalori e prodotto scalare, 4 geometria affine e coniche).
- Verifica dopo ogni modifica: `python3 strumenti/verifica.py 100` ricalcola da zero le risposte con sympy; `--guasti` controlla che il verificatore si accorga degli errori. Un esercizio nuovo ha bisogno della sua funzione in `strumenti/verifica.py`.
- Aggiungendo un file: metterlo in `index.html` e in `FILE` dentro `sw.js`, e aumentare `COPIA`.
- Pubblicazione: va caricato tutto tranne `strumenti/`. Gli esercizi sono scritti da zero sul modello degli appelli: non mettere qui testi o PDF del docente.
