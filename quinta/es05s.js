
const net = require('net');

const PORT = 4000;
const HOST = '::1';
const TIMEOUT = 15000;

let clientNumber = 0;

const server = net.createServer((socket) => {
    clientNumber++;
    const id = clientNumber;

    console.log(`\n CONNECTION #${id}`);
    console.log(` Client: ${socket.remoteAddress}:${socket.remotePort}`);
    console.log(` Local: ${socket.localAddress}:${socket.localPort}`);

    console.log(' Client connesso');

    socket.write(`Welcome! You are client #${id}\n`);

    socket.on('data', (data) => {
        const message = data.toString().trim();

        console.log(`\n DATA #${id} (${data.length} bytes)`);
        console.log(` Content: "${message}"`);

        socket.write(`ECHO: ${message}\n`);
    });

    socket.setTimeout(TIMEOUT);

    socket.on('timeout', () => {
        console.log(`\n TIMEOUT #${id}`);
        console.log(' Idle timeout reached');
        socket.destroy();
    });

    socket.on('error', (err) => {
        console.log(`\n ERROR #${id}`);
        console.log(` Message: ${err.message}`);
        console.log(` Code: ${err.code}`);
    });

    socket.on('close', (hadError) => {
        console.log('\n Client disconnesso');
        console.log(` Had error: ${hadError}`);
        console.log(` Bytes read: ${socket.bytesRead}`);
        console.log(` Bytes written: ${socket.bytesWritten}`);
    });
});

// Gestione errori del server
server.on('error', (err) => {
    console.log('\n SERVER ERROR');
    console.log(` Message: ${err.message}`);
    console.log(` Code: ${err.code}`);

    if (err.code === 'EADDRINUSE') {
        console.log(`La porta ${PORT} è già occupata.`);
    }
});

// Avvio del server
server.listen(PORT, HOST, () => {
    console.log('\n SERVER LISTENING');
    console.log(` Address: ${HOST}`);
    console.log(` Port: ${PORT}`);
    console.log(' Family: IPv6');
});

// Chiusura del server
process.on('SIGINT', () => {
    console.log('\n SHUTDOWN SIGNAL RECEIVED');
    console.log(' Closing server...');

    server.close(() => {
        console.log('\n SERVER CLOSED');
        console.log(' No longer accepting connections');
        console.log(' Server closed gracefully');
        process.exit(0);
    });

    server.closeAllConnections();
});

