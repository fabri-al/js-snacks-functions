/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
function arrayString(newArray) {

    for (let i = 0; i < newArray.length; i++) {
        const element = newArray[i].charAt(0);
        console.log(element);
        
    }


}

// Invoca la funzione qui e stampa il risultato in console

arrayString(names);


//Risultato atteso: ["A", "L", "M", "A", "G", "A"]