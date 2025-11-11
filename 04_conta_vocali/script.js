/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.

//creo una funzione
function stringa(str) { //passo come parametro in input una variabile

    let counter = 0; //dichiaro una variabile contatore
    console.log("le vocali sono: ");

    //creo un ciclo
    for (let i = 0; i < str.length; i++) {
        const lettera = str.charAt(i).toLowerCase(); //creo una variabile 'lettera' a cui assegno la stringa che 
        // ho passato come parametro
        //alla funzione 

        //creo una condizione
        if (lettera == "a" || lettera == "e" || lettera == "i" || lettera == "o" || lettera == "u") {
            counter++;  //aumento la varibaile 'contatore'
            console.log(counter + " " + lettera);   //stampo in console il contatore, poi 'lettera', cioè la stringa passata
            //in input alla funzione

        }

    }

    return counter; //restituisco il valore del contatore
}


// Invoca la funzione qui e stampa il risultato in console

console.log("il numero delle vocali è: " + stringa(word));  //richiamo la funzione e gli passo come argomento
//la variabile 'word' dichiarata ad inizio codice


//Risultato atteso se si passa 'javascript': 3 (a, a, i)