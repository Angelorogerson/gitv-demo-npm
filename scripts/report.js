'use strict';

// Development helper: prints the low-stock report. Usage: node scripts/report.js --threshold 10
const minimist = require('minimist');
const { items } = require('../src/app');
const { lowStock } = require('../src/inventory');

const args = minimist(process.argv.slice(2), { default: { threshold: 10 } });
console.log(JSON.stringify(lowStock(items, Number(args.threshold)), null, 2));
