"use server";

import { db } from "@/lib/db";

// Weak on purpose: no validation, and no check of who is calling
export async function closeTicket(formData) {
    const ticketId = formData.get("ticketId");
    db.prepare("UPDATE tickets SET status = 'closed' WHERE id = ?").run(ticketId);
}

// Weak on purpose: trusts both ids exactly as they arrive
export async function assignTicket(formData) {
    const ticketId = formData.get("ticketId");
    const assigneeId = formData.get("assigneeId");
    db.prepare(`
    UPDATE tickets
    SET assignedTo = ?,
        status = CASE WHEN status = 'open' THEN 'in_progress' ELSE status END
    WHERE id = ?
  `).run(assigneeId, ticketId);
}