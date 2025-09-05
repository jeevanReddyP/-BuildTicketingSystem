const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "../db.json");

function safeRead() {
  try {
    const raw = fs.readFileSync(dbPath, "utf-8");
    return raw.trim() ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
}

function nextId(items) {
  if (!items.length) return 1;
  return Math.max(...items.map(i => i.id)) + 1;
}

module.exports = {
  findAll: () => safeRead(),
  findById: (id) => safeRead().find(t => t.id === id),
  create: (payload) => {
    const items = safeRead();
    const ticket = { id: nextId(items), ...payload };
    items.push(ticket);
    writeDB(items);
    return ticket;
  },
  update: (id, updates) => {
    const items = safeRead();
    const idx = items.findIndex(t => t.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...updates };
    writeDB(items);
    return items[idx];
  },
  remove: (id) => {
    const items = safeRead();
    const idx = items.findIndex(t => t.id === id);
    if (idx === -1) return null;
    const removed = items.splice(idx, 1)[0];
    writeDB(items);
    return removed;
  }
};
