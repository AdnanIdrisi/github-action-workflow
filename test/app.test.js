const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const app = require('../app');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('GET /hello responds with the greeting', async () => {
  const response = await fetch(`${baseUrl}/hello`);

  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'Hello from Adnan Idrisi! Welcome Back to my Node.js Express App!');
});

test('GET /bye responds with the goodbye', async () => {
  const response = await fetch(`${baseUrl}/bye`);

  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'Bye Bye!');
});
