# Receptjes voor Jonas

Plantaardige recepten voor Jonas, met Pesto de kinker als mascotte.

- `index.html`: de hele site (HTML, CSS en JavaScript)
- `photos/`, `art/`, `fonts/`: foto's, receptillustraties en lettertypes (Fraunces en Nunito, SIL Open Font License)
- `js/firebase.js`: Firebase Auth en Firestore Lite (gebundeld uit het npm-pakket `firebase`)
- `Receptjes-voor-Jonas.pdf`: het kookboek

Inloggen gaat met Firebase Authentication (e-mail en wachtwoord, naam wordt `naam@example.com`).
De spelerdata staat per account in Firestore onder `spelers/{uid}`.
Het nummer en de webhook van de noodlijn staan in `geheim/noodlijn` en zijn alleen leesbaar na het inloggen.
