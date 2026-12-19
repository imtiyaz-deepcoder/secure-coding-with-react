import { getCurrentUser } from "@/lib/auth";
import { addComment, canViewTicket, getTicket } from "@/lib/data";

// Weak on purpose: trusts the cookie alone, no CSRF token,
// and stores whatever HTML it receives
export async function POST(request, { params }) {
    const user = await getCurrentUser();
    if (!user) {
        return Response.json({ error: "Not signed in" }, { status: 401 });
    }

    const { id } = await params;
    const ticket = getTicket(Number(id));
    if (!ticket || !canViewTicket(user, ticket)) {
        return Response.json({ error: "Ticket not found" }, { status: 404 });
    }

    const { bodyHtml } = await request.json();
    if (!bodyHtml?.trim()) {
        return Response.json({ error: "Comment is empty" }, { status: 400 });
    }

    addComment(ticket.id, user.id, bodyHtml);
    return Response.json({ ok: true }, { status: 201 });
}