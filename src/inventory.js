'use strict';

const _ = require('lodash');

/** Groups items by category and sums their quantities. */
function totalsByCategory(items) {
  return _.mapValues(_.groupBy(items, 'category'), (group) => _.sumBy(group, 'quantity'));
}

/** Returns items whose quantity is below the threshold, sorted by name. */
function lowStock(items, threshold) {
  return _.sortBy(
    items.filter((item) => item.quantity < threshold),
    'name',
  );
}

/** Normalizes a free-text item name: trimmed, single spaces, lower case. */
function normalizeName(name) {
  return _.toLower(_.trim(name).replace(/\s+/g, ' '));
}

module.exports = { totalsByCategory, lowStock, normalizeName };
