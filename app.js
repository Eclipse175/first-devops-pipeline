const express = require('express');
const app = express();

// When someone visits the homepage, say hello
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// A health check page — the pipeline uses this to confirm the app is alive
app.get('/health', (req, res) => {
  res.send('OK');
});

module.exports = app;