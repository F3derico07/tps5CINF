const a = 10, b = 2;

// ogni arrow restituisce il risultato dell'operazione
const somma = () => a + b;
const moltiplicazione = () => a * b;
const divisione = () => a / b;
const sottrazione = () => a - b;

// le funzioni sono valori: le metto in un array
const operazioni = [somma, moltiplicazione, divisione, sottrazione];

// ciclo for: eseguo ogni funzione contenuta nell'array
for (let i = 0; i < operazioni.length; i++) {
  console.log(`operazione ${i}: ${operazioni[i]()}`);
}
