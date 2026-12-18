# Risposte — Laboratorio 04.04 (Flask + Angular)

1. **Perché Flask si definisce un microframework? Quali pacchetti hai aggiunto in questo laboratorio e a che cosa serve ciascuno?**
   Si chiama microframework perché ha solo le cose base per fare un server web e un'API, senza roba inutile già installata: poi aggiungi tu solo i pacchetti che ti servono. In questo lab ho aggiunto:
   - `flask`: serve per creare il server e gli endpoint.
   - `flask-cors`: serve per attivare CORS e permettere ad Angular di leggere i dati da un'altra porta.
   - `pandas`: serve per leggere il file `dati.csv` come tabella e trasformarlo in JSON.

2. **Descrivi che cosa succede davvero quando Angular fa la GET a `/api/profilo`: dal `subscribe()` alla pagina aggiornata. In quale punto interviene CORS?**
   Quando Angular fa `subscribe()`, il browser manda una richiesta `GET` a Flask (`/api/profilo`). Flask esegue la funzione e risponde con il JSON del profilo e codice `200`. Proprio qui interviene CORS nel browser: controlla se la risposta di Flask ha l'header `Access-Control-Allow-Origin`. Se c'è, il browser passa i dati ad Angular; il `next` aggiorna il signal con `this.profilo.set(dati)` e Angular ridisegna la pagina con i nuovi dati.

3. **Perché con la proprietà semplice la pagina restava “In attesa dei dati” anche se la console mostrava il profilo? Perché premendo Ricarica il profilo compariva? Perché i signal risolvono il problema?**
   Con la proprietà semplice Angular non si accorge che il dato è cambiato quando arriva la risposta dal server, quindi non aggiorna la pagina da solo (anche se il dato in console c'è già). Quando clicchi "Ricarica" il clic forza Angular a ridisegnare la pagina e il profilo compare. Con il signal invece basta `set()` perché avvisa subito Angular di aggiornare la vista.

4. **Al Passo 8 il browser segnalava un errore, ma il terminale di Flask registrava `200`. Come si spiega? Che cosa dimostra su chi applica la regola CORS?**
   Flask ha ricevuto la richiesta senza problemi e ha risposto correttamente (`200`), quindi lato server ha funzionato tutto. Però nella risposta mancava l'header CORS e il browser ha bloccato i dati non passandoli ad Angular. Questo dimostra che il blocco CORS lo fa il browser e non il server.

5. **Perché in Codespaces la porta 5000 deve essere Public, mentre la 4200 può restare privata?**
   Perché la `4200` la apri direttamente tu nel browser che è già loggato su GitHub. Le chiamate API verso la `5000` partono da un'altra origine senza quel login, quindi se la porta resta privata vengono bloccate.

6. **Perché l’indirizzo del backend sta nei file di environment e non direttamente nel servizio? Perché qui questi file possono andare su GitHub, mentre nel laboratorio 04.02 no?**
   Si mette in `environment` così è scritto in un solo posto: se cambia indirizzo (tipo da locale a Codespaces) lo modifichi una volta sola e non in tutti i file. Qui possiamo caricarli su GitHub perché c'è solo un indirizzo normale, mentre nel lab 04.02 c'erano chiavi API segrete.

7. **Che cosa restituisce `df.to_dict(orient="records")`? Perché questa forma è comoda per il frontend?**
   Restituisce una lista di dizionari, uno per ogni riga del CSV, con i nomi delle colonne come chiavi. È comoda perché in JSON diventa subito un array di oggetti TypeScript che possiamo leggere facilmente con `@for` nella tabella.

8. **Perché `cittaFiltrate` è un `computed` e non un metodo che modifica il signal `citta`?**
   Perché se modificassimo `citta` perderemmo le righe scartate dal filtro. Con `computed`, invece, `citta` tiene sempre tutti i dati completi e `cittaFiltrate` si ricalcola da solo ogni volta che scriviamo qualcosa nel filtro.

9. **Che cosa contiene il tuo `requirements.txt`? Scrivi i comandi con cui un compagno ricrea l’ambiente del backend dopo aver clonato il repository.**
   Contiene tutte le librerie Python installate nel `.venv` (`flask`, `flask-cors`, `pandas` e le loro dipendenze). Per ricreare l'ambiente da zero si fa:
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   python app.py
