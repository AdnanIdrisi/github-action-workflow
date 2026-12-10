const express = require('express');

const app = express();

app.get('/hello', (req, res) => {
  res.send('Hello from Adnan Idrisi');
});

app.get('/bye', (req, res) => {
  res.send('Bye Bye!');
});

module.exports = app;
