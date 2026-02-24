const _ = require('lodash');
const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Hello from Guide test npm project' });
});

module.exports = app;
