import { db } from "@/lib/db";

const ticketSelect = `
  SELECT t.*, c.name AS createdByName, a.name AS assignedToName
  FROM tickets t
  JOIN users c ON c.id = t.createdBy
  LEFT JOIN users a ON a.id = t.assignedTo
`;

export function getTicketsForUser(user) {
    if (user.role === "customer") {
        return db.prepare(`${ticketSelect} WHERE t.createdBy = ? ORDER BY t.id DESC`).all(user.id);
    }
    return db.prepare(`${ticketSelect} ORDER BY t.id DESC`).all();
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

export function getStaff() {
    return db.prepare("SELECT id, name FROM users WHERE role IN ('agent', 'admin') ORDER BY name").all();
}

// Weak on purpose: returns every column, including passwordHash and internalNotes
export function getUserById(id) {
    return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
}

export function updateProfile(userId, { name, website, bio }) {
    db.prepare("UPDATE users SET name = ?, website = ?, bio = ? WHERE id = ?").run(
        name,
        website || null,
        bio || null,
        userId
    );
}

export function listUsers() {
    return db.prepare("SELECT id, username, name, role FROM users ORDER BY id").all();
}

export function setUserRole(userId, role) {
    db.prepare("UPDATE users SET role = ? WHERE id = ?").run(role, userId);
}