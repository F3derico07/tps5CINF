
const net = require('net');
const readline = require('readline');

const HOST = '::1';
const PORT = 4000;

const client = net.createConnection(PORT, HOST);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

client.on('connect', () => {
    console.log('Connesso al server localhost:3002');
    console.log('Digita un messaggio e premi INVIO (o "exit" per uscire):');
});

client.on('data', (data) => {
    process.stdout.write(data.toString());
});

rl.on('line', (message) => {
    if (message.toLowerCase() === 'exit' ||
        message.toLowerCase() === 'quit') {

        console.log('Chiusura connessione...');
        rl.close();
        client.end();

    } else {
        client.write(message);
    }
});

client.on('close', () => {
    console.log('Connessione chiusa dal server');
    rl.close();
});

client.on('error', (err) => {
    console.log('Errore:', err.message);
    rl.close();
});
