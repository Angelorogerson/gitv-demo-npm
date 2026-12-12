'use strict';

const express = require('express');
const { totalsByCategory, lowStock } = require('./inventory');

const items = [
  { name: 'Bolts', category: 'hardware', quantity: 120 },
  { name: 'Nuts', category: 'hardware', quantity: 8 },
  { name: 'Glue', category: 'supplies', quantity: 3 },
  { name: 'Tape', category: 'supplies', quantity: 40 },
];

function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.get('/totals', (req, res) => res.json(totalsByCategory(items)));
  app.get('/low-stock', (req, res) => {
    const threshold = Number.parseInt(req.query.threshold, 10) || 10;
    res.json(lowStock(items, threshold));
  });

  return app;
}

module.exports = { createApp, items };
