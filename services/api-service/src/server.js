const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;
const MESSAGE = process.env.APP_MESSAGE || 'Merhaba KAAN!';

const server = http.createServer((req, res) => {
    if (req.url === '/health') {
        res.writeHead(200);
        return res.end('OK');
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        mesaj: MESSAGE,
        hostname: os.hostname(),   // Hangi pod'un yanıt verdiğini göreceğiz!
        path: req.url,
        zaman: new Date().toISOString(),

    }));
});

server.listen(PORT, () => console.log(`Servis ${PORT} portunda başladı`));
