# WebProgramming – Τεχνολογία Διαδικτύου

Όλα τα παραδείγματα του μαθήματος σε ένα repository. Ο αριθμός κάθε φακέλου είναι ο αριθμός της αντίστοιχης παρουσίασης.

| Παρουσίαση | Φάκελος | Πώς τρέχει |
|---|---|---|
| 2. HTML | `src/02_HTML` | Στον browser: https://uthcst.github.io/WebProgramming/src/02_HTML/ |
| 3. CSS | `src/03_CSS` | Στον browser: https://uthcst.github.io/WebProgramming/src/03_CSS/ |
| 4. Javascript 1 | `src/04_Javascript_1` | Στον browser: https://uthcst.github.io/WebProgramming/src/04_Javascript_1/ |
| 5. Javascript 2 | `src/05_Javascript_2` | Στον browser: https://uthcst.github.io/WebProgramming/src/05_Javascript_2/ |
| 6. Javascript 3 | `src/06_Javascript_3` | Στον browser: https://uthcst.github.io/WebProgramming/src/06_Javascript_3/ |
| 7. Javascript 4 (ασύγχρονος, AJAX) | `src/07_Javascript_4` | Στον browser: https://uthcst.github.io/WebProgramming/src/07_Javascript_4/ |
| 8. Javascript 5 (modules, dates, regexp) | `src/08_Javascript_5` | Στον browser: https://uthcst.github.io/WebProgramming/src/08_Javascript_5/ |
| 9. Node.js | `src/09_Nodejs` | `npm run node:<όνομα>` (δες `npm start`) |
| 10. Express | `src/10_Express/express_*` | `npm run express:<όνομα>` |
| 11. React | `src/11_React/react_basic`, `src/11_React/react_router` | `npm install` και `npm run dev` μέσα στον φάκελο της εφαρμογής |
| 11. React (σελίδες html) | `src/11_React/html` | https://uthcst.github.io/WebProgramming/src/11_React/html/ |

Το GitHub Pages σερβίρει από τη ρίζα του repository (Settings → Pages → Branch `main`, φάκελος `/ (root)`). Οι κοινοί φάκελοι `data/`, `images/` και `media/` και η αρχική σελίδα `index.html` βρίσκονται στη ρίζα, ο κώδικας των μαθημάτων στο `src/`.

## Node.js και Express

Εγκατάσταση, μία φορά στη ρίζα του repository:

```
npm install
npm start            # λίστα με όλα τα διαθέσιμα παραδείγματα
npm run express:form # π.χ. το παράδειγμα της φόρμας, άνοιγμα http://localhost:4000
```

Τρέχει ένα παράδειγμα τη φορά, όλα στη θύρα 4000. Οι εφαρμογές του `src/10_Express` δέχονται άλλη θύρα με τη μεταβλητή `PORT` (π.χ. `PORT=4001 npm run express:form`). Τα παραδείγματα του `src/09_Nodejs` χρησιμοποιούν σταθερά τη θύρα 4000.

| Εντολή | Περιγραφή |
|---|---|
| `npm run express:basic` | Βασικό Express, routing |
| `npm run express:form` | Φόρμα POST |
| `npm run express:static` | Στατικά αρχεία και cookies |
| `npm run express:session` | Sessions |
| `npm run express:sanitize` | Validation και sanitization |
| `npm run express:pug` | Template engine Pug |
| `npm run express:basicAuth` | Basic authentication |
| `npm run express:cookiesAuth` | Authentication με cookies |
| `npm run express:JWTAuth` | Authentication με JWT |
| `npm run express:restFiles` | REST API με αρχεία |
| `npm run express:postgres` | REST API με PostgreSQL |

Οι εντολές του `src/09_Nodejs` περιγράφονται στο `src/09_Nodejs/README.md`.

### Εκτέλεση χωρίς `npm run`
Το `npm run` είναι απλά συντόμευση. Μετά το `npm install` στη ρίζα, κάθε παράδειγμα τρέχει κατευθείαν με `node`:
```
cd src/09_Nodejs
node serverHello.js

cd src/10_Express/express_form
node app.js
```
Λειτουργεί και από το VS Code, ανοίγοντας το αρχείο και πατώντας Run (▶) ή F5, χωρίς terminal.

### Postgres
Το `express_postgres` χρειάζεται βάση PostgreSQL: δημιούργησε τον πίνακα με το `src/10_Express/express_postgres/persons.sql`, αντίγραψε το `.env.example` σε `.env` και συμπλήρωσε τα στοιχεία σύνδεσης. Δεν τρέχει στο StackBlitz χωρίς εξωτερική βάση.

### Σημείωση ασφάλειας
Τα παραδείγματα authentication (cookies, JWT με σταθερό μυστικό, κωδικοί μέσα στον κώδικα) είναι μόνο για διδασκαλία. Σε πραγματική εφαρμογή χρειάζονται υπογεγραμμένα cookies, κρυπτογράφηση κωδικών και μυστικά από μεταβλητές περιβάλλοντος.

## React (Vite)
```
cd src/11_React/react_basic     # ή react_router
npm install
npm run dev                 # http://localhost:4000
```

## StackBlitz
- Node.js / Express: https://stackblitz.com/github/uthcst/WebProgramming?file=README.md  (ανοίγει όλο το repo· στο terminal του StackBlitz τρέχεις `npm start` και μετά `npm run <όνομα>`)
- React: https://stackblitz.com/github/uthcst/WebProgramming/tree/main/src/11_React/react_basic και https://stackblitz.com/github/uthcst/WebProgramming/tree/main/src/11_React/react_router
