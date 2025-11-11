/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito (es. "Ciao [nome]") */
const userName = 'Mario';

// Dichiara la funzione qui.
function nomeString(name) {
    console.log(("Ciao " + userName )); 
}

//funzione che restituisce nome inserito nel prompt
/* function nomeString(name) {
    const nomeString = prompt("inserisci il nome");
    console.log(("Ciao " + nomeString )); 
}
 */

// Invoca la funzione qui e stampa il risultato in console
nomeString();


//Risultato atteso se si passa 'Mario': // ciao Mario
