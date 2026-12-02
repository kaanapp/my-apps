const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');

const PORT = 4001;
const BASE = `http://localhost:${PORT}`;
let server;

//Testten önce sunucuyu başlat ve hazır olmasını bekle

before(async () => {
    server= spawn('node', [path.join(__dirname,'..','src','server.js')], {
        env: {...process.env, PORT:String(PORT), APP_MESSAGE: 'test mesajı'}
    });
    await new Promise((resolve, reject) => {
        server.stdout.on('data',resolve);
        server.on('exit',(code) => reject (new Error(`Sunucu başlamadan kapandı (kod: ${code}`)));

    });
});

//Testlerden sonra sunucuyu başlat
after(() => server.kill());

test('/health 200 ve OK döner', async () => {
    const res = await fetch(`${BASE}/health`);
    assert.strictEqual(res.status, 200);
    assert.strictEqual(await res.text(),'OK');
});
test ('ana adres ConfigMap mesajını JSON olarak döner',async () => {
    const res = await fetch(`${BASE}/`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.mesaj, 'test mesajı');
    assert.ok(data.hostname,'hostname alanı boş olmamalı');
});