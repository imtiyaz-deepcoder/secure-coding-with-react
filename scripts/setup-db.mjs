import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "helpdesk.db");

// Start fresh every time
fs.mkdirSync(dataDir, { recursive: true });
for (const suffix of ["", "-wal", "-shm"]) {
  fs.rmSync(dbPath + suffix, { force: true });
}

const db = new Database(dbPath);
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE users (
    id            INTEGER PRIMARY KEY,
    username      TEXT NOT NULL UNIQUE,
    passwordHash  TEXT NOT NULL,
    name          TEXT NOT NULL,
    role          TEXT NOT NULL CHECK (role IN ('customer', 'agent', 'admin')),
    website       TEXT,
    bio           TEXT,
    internalNotes TEXT
  );

  CREATE TABLE tickets (
    id         INTEGER PRIMARY KEY,
    title      TEXT NOT NULL,
    status     TEXT NOT NULL DEFAULT 'open',
    priority   TEXT NOT NULL DEFAULT 'normal',
    createdBy  INTEGER NOT NULL REFERENCES users(id),
    assignedTo INTEGER REFERENCES users(id),
    createdAt  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE comments (
    id        INTEGER PRIMARY KEY,
    ticketId  INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
    authorId  INTEGER NOT NULL REFERENCES users(id),
    bodyHtml  TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

// Users: password for each is <username>123, e.g. alice123
const users = [
  {
    username: "priya",
    name: "Priya Patel",
    role: "customer",
    website: "https://priya.example",
    bio: "Office manager, Leeds branch.",
    internalNotes: "Asked for a refund twice this year.",
  },
  {
    username: "keith",
    name: "Keith Walton",
    role: "customer",
    website: "https://keith.example",
    bio: "Contractor, finance team.",
    internalNotes: "Contractor account. Review access in March.",
  },
  {
    username: "sam",
    name: "Sam Brooks",
    role: "agent",
    website: "https://sam.example",
    bio: "Support agent, EMEA shift.",
    internalNotes: "Team lead from next quarter.",
  },
  {
    username: "albus",
    name: "Albus Lewis",
    role: "admin",
    website: "https://albus.example",
    bio: "Helpdesk administrator.",
    internalNotes: "Has break-glass access to production.",
  },
];

const insertUser = db.prepare(`
  INSERT INTO users (username, passwordHash, name, role, website, bio, internalNotes)
  VALUES (@username, @passwordHash, @name, @role, @website, @bio, @internalNotes)
`);

for (const user of users) {
  insertUser.run({
    ...user,
    passwordHash: bcrypt.hashSync(`${user.username}123`, 10),
  });
}

// Tickets (user ids: 1 alice, 2 mallory, 3 sam, 4 ada)
const insertTicket = db.prepare(`
  INSERT INTO tickets (title, status, priority, createdBy, assignedTo)
  VALUES (?, ?, ?, ?, ?)
`);

insertTicket.run("Cannot connect to the office VPN", "open", "high", 1, 3);
insertTicket.run("Printer on floor 2 shows offline", "open", "normal", 1, null);
insertTicket.run("Expense report export is empty", "in_progress", "normal", 2, 3);
insertTicket.run("Request access to the finance share", "open", "low", 2, null);

// Comments: rich text, stored as HTML
const insertComment = db.prepare(`
  INSERT INTO comments (ticketId, authorId, bodyHtml) VALUES (?, ?, ?)
`);

insertComment.run(1, 1, "<p>The VPN client says <strong>authentication failed</strong> since this morning.</p>");
insertComment.run(1, 3, "<p>Thanks Priya. Can you try signing out and back in? If it still fails, send a screenshot.</p>");
insertComment.run(3, 2, "<p>The export file downloads, but it has <em>no rows</em> in it.</p>");

const count = (table) => db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n;
console.log(`Database ready: ${count("users")} users, ${count("tickets")} tickets, ${count("comments")} comments`);

db.close();