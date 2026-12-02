const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const API_URL = process.env.API_URL || 'http://api-service';
const PUBLIC_DIR = path.join(__dirname,'..','public');

const pages = {'/': 'index.html','/detay': 'detay.html'};
http.createServer((req,res) => {


    if (req.url == '/health') { res.writeHead(200); return res.end('OK'); }
    if (req.url.startsWith('/api')) {
        const target = API_URL + (req.url.slice(4) || '/');
        http.get(target,(apiRes) => {
            res.writeHead(apiRes.statusCode,apiRes.headers);
            apiRes.pipe(res);
        }).on('error',()=> {
            res.writeHead(502, {'Content-Type': 'text/plain; charset=utf-8'});
            res.end('api-service erişilemiyor.');
        });
        return;
    }
    const file = pages[req.url];
    if (!file) {
        res.writeHead(404,{'Content-Type' : 'text/plain; charset=utf-8'});
            return res.end('Sayfa Bulunamadı.');
    }
    res.writeHead(200,{'Content-Type' : 'text/html; charset=utf-8'});
    fs.createReadStream(path.join(PUBLIC_DIR,file)).pipe(res);
}).listen(PORT,() => console.log(`web-service ${PORT} portunda başladı.`));