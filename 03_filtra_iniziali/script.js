/* Scrivi una funzione che accetti un'array di stringhe e una lettera e 
restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];


//creo la funzione con 2 parametri in input
function arrayString(newArray, letter) {

    const resultArray = []; //creo un nuovo array

    //creo un ciclo
    for (let i = 0; i < newArray.length; i++) { 
        const iniziale = newArray[i][0].toLowerCase(); //assegno l'array ad una variabile
        //assegno il primo elemento dell'array ad una variabile e gli applico.toLowerCase()
       
        //creo una codnzione
        if (iniziale === letter.toLowerCase()) { 
            
            resultArray.push(newArray[i]); 

        }
         
}

 return resultArray;

}

console.log(arrayString(names, "a"));


//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]