
const net = require('net'); // Importa il modulo TCP
const readline = require('readline'); // Permette di leggere da tastiera

// Crea la connessione con il server sulla porta 3000
const client = net.createConnection(3000, 'localhost', () => {
    console.log('Connesso al server!');
});

// Quando il client riceve un messaggio dal server
client.on('data', (messaggio) => {

    // Visualizza il messaggio ricevuto
    console.log(messaggio.toString().trimEnd());
});

// Quando il server chiude la connessione
client.on('end', () => {
    console.log('Disconnesso dal server.');
    process.exit(0); // Termina il programma
});

// Crea un'interfaccia per leggere quello che scriviamo
const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Quando premiamo INVIO
input.on('line', (riga) => {

    // Invia il testo scritto al server
    client.write(riga + '\n');
});

