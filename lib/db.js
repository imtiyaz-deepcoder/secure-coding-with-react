import Database from "better-sqlite3";
import path from "node:path";

const dbPath = path.join(process.cwd(), "data", "helpdesk.db");

// Reuse one connection across hot reloads in dev
const globalForDb = globalThis;

export const db = globalForDb.helpdeskDb ?? new Database(dbPath);
db.pragma("foreign_keys = ON");

if (process.env.NODE_ENV !== "production") {
    globalForDb.helpdeskDb = db;
}

export function canViewTicket(user, ticket) {
    return user.role !== "customer" || ticket.createdBy === user.id;
}

export function getTicket(id) {
    return db.prepare(`${ticketSelect} WHERE t.id = ?`).get(id);
}

export function getComments(ticketId) {
    return db
        .prepare(`
      SELECT cm.id, cm.bodyHtml, cm.createdAt, cm.authorId,
             u.name AS authorName, u.role AS authorRole
      FROM comments cm
      JOIN users u ON u.id = cm.authorId
      WHERE cm.ticketId = ?
      ORDER BY cm.id
    `)
        .all(ticketId);
}

export function addComment(ticketId, authorId, bodyHtml) {
    db.prepare("INSERT INTO comments (ticketId, authorId, bodyHtml) VALUES (?, ?, ?)").run(
        ticketId,
        authorId,
        bodyHtml
    );
}