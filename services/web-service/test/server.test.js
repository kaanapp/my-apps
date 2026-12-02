const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const path = require('node:path');

const PORT = 4002;
const BASE = `http://localhost:${PORT}`;
let server;

before(async () => {
    server= spawn('node', [path.join(__dirname,'..','src','server.js')], {
        //API URL bilerek ulaşılamayan bir adrese yönlendiriliyor.
        env: {...process.env, PORT:String(PORT), APP_URL: 'http://localhost:1'}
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
test('ana sayfada buton var', async () => {
    const res = await fetch(`${BASE}/`);
    assert.strictEqual(res.status, 200);
    assert.match(await res.text(),/<button/);
});
test('detay sayfası açılıyor', async () => {
    const res = await fetch(`${BASE}/detay`);
    assert.strictEqual(res.status, 200);
});
test('olmayan sayfa 404 döner', async () => {
    const res = await fetch(`${BASE}/notaccess`);
    assert.strictEqual(res.status, 404);
});
test ('api-service yoksa /api 502 döner',async () => {
    const res = await fetch(`${BASE}/api`);
    assert.strictEqual(res.status, 502);
});