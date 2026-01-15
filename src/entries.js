const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const ENTRIES_PATH = path.join(DATA_DIR, 'entries.json');

function loadEntries() {
  try {
    if (!fs.existsSync(ENTRIES_PATH)) {
      fs.writeFileSync(ENTRIES_PATH, '[]');
      return [];
    }
    const content = fs.readFileSync(ENTRIES_PATH, 'utf8');
    if (!content.trim()) {
      return [];
    }
    return JSON.parse(content);
  } catch (error) {
    console.error('Error loading entries:', error.message);
    return [];
  }
}

function saveEntries(entries) {
  try {
    fs.writeFileSync(ENTRIES_PATH, JSON.stringify(entries, null, 2));
  } catch (error) {
    console.error('Error saving entries:', error.message);
    throw error;
  }
}

function addEntry(entry) {
  const entries = loadEntries();
  entries.push(entry);
  saveEntries(entries);
}

function filterEntries(filter) {
  const entries = loadEntries();
  if (!filter) {
    return entries;
  }
  return entries.filter(entry => entry.category === filter);
}

function getRecentEntries(limit = 50) {
  const entries = loadEntries();
  return entries.slice(-limit).reverse();
}

function getRecentEntriesByFilter(filter, limit = 50) {
  const entries = filterEntries(filter);
  return entries.slice(-limit).reverse();
}

function clearEntries() {
  saveEntries([]);
}

module.exports = {
  loadEntries,
  saveEntries,
  addEntry,
  filterEntries,
  getRecentEntries,
  getRecentEntriesByFilter,
  clearEntries,
  ENTRIES_PATH
};
