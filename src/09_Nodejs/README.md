# 9. Node.js – παραδείγματα

Εγκατάσταση (μία φορά, στη ρίζα του repository): `npm install`

Εκτέλεση (από τη ρίζα του repository): `npm run node:<όνομα>`, π.χ. `npm run node:hello`. Η λίστα εμφανίζεται με `npm start`. Ή μέσα στον φάκελο: `node <αρχείο>` και άνοιγμα του http://localhost:4000 (εκτός αν αναφέρεται άλλη διεύθυνση).

| Αρχείο | Περιγραφή |
|---|---|
| serverHello.js | Ο πιο απλός HTTP server (http module) |
| serverModule.js, myModule.js | Δικό μας module (CommonJS) |
| serverMessages.js, modules/messages.js | Δικό μας module σε υποφάκελο (το app.js των διαφανειών) |
| serverModuleES.mjs | Το ίδιο με ES6 modules (import) |
| serverUrlQuery.js | Query string: http://localhost:4000/?year=2022&month=October |
| serverHtml.js | Επιστρέφει το www/home.html |
| serverFileServer.js | Επιστρέφει στατικές σελίδες html από το www (π.χ. /page1) |
| serverFiles.js | Αποθήκευση και ανάγνωση JSON με το fs module |
| serverNpm.js | Χρήση του πακέτου upper-case |
| serverCombined.js | Συνδυασμός fs και upper-case |
| serverEvents.js | EventEmitter |
| serverWebSocket.js + www/webSocket.html | WebSockets (port 4001). Εκκίνηση `node serverWebSocket.js` και άνοιγμα της www/webSocket.html (π.χ. μέσω του expressStatic.js) |
| expressHello.js, expressRouting.js | Express: βασικό και routing |
| expressStatic.js | Στατικά αρχεία από το www (και /pictures από το www/images) |
| expressHandlePost.js | Φόρμα POST: http://localhost:4000/addBookForm |
| expressCookieAuthentication.js | Login με cookie (χρήστες user1/password1, user2/password2) |
| expressStaticBasicAuth.js | Basic authentication στο /api/test (το όνομα χρήστη πρέπει να είναι ίδιο με τον κωδικό) |
| expressPersons.js | REST api για τη σελίδα www/personsForm.html (δεδομένα στη μνήμη) |

Οι σελίδες html βρίσκονται στον φάκελο `www`.
