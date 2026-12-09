
const net = require('net'); // Importa il modulo per le connessioni TCP

// Crea il server TCP
const server = net.createServer((socket) => {

    console.log('Un client si è connesso!');

    // Quando il server riceve un messaggio dal client
    socket.on('data', (messaggio) => {

        // Stampa il messaggio ricevuto nel terminale
        console.log('Messaggio ricevuto:', messaggio.toString());

        // Rimanda al client lo stesso messaggio ricevuto
        socket.write(messaggio);
    });

    // Quando il client si disconnette
    socket.on('end', () => {
        console.log('Client disconnesso.');
    });

});

// Avvia il server sulla porta 3000
server.listen(3000, () => {
    console.log('Echo Server avviato sulla porta 3000');
});

