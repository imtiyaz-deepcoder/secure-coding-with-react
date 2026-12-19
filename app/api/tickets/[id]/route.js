import { getCurrentUser } from "@/lib/auth";
import { canViewTicket, getComments, getStaff, getTicket } from "@/lib/data";

export async function GET(request, { params }) {
    const user = await getCurrentUser();
    if (!user) {
        return Response.json({ error: "Not signed in" }, { status: 401 });
    }

    const { id } = await params;
    const ticket = getTicket(Number(id));
    if (!ticket || !canViewTicket(user, ticket)) {
        return Response.json({ error: "Ticket not found" }, { status: 404 });
    }

    return Response.json({ ticket, comments: getComments(ticket.id), staff: getStaff() });
}