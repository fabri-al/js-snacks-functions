/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const nome = 'Mario';


// Dichiara la funzione qui.

//creo una funzine
function saluti(str) { //gli passo come parametro in entrata una variabile che conterrà il nome 

    const giornata = new Date(); //creo una variabile con la data corrente
    giornata.getHours(); //restituisce l'ora di una data

    //creo una condizione
    if (giornata < 13) { //se l'ora è minore di 13 allora
        console.log("buongiorno") //stampa "buongiorno"
    }

    else if (giornata < 18) { //se l'ora è minore di 18 allora
        console.log("buon pomeriggio")  //stampa "buon pomeriggio"
    }

    else { // altrimenti se diversa dalle condizioni precedenti
        console.log("buonasera"); //stampa "buonasera"
    }

    return `${nome}`; //ritorna il valore della variabile, ovvero "Mario"

}


// Invoca la funzione qui e stampa il risultato in console
console.log(saluti(nome));  //richiamo la funzione


//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.