import { getCurrentUser } from "@/lib/auth";
import { setUserRole } from "@/lib/data";

// Weak on purpose: any signed-in user can change anyone's role
export async function PATCH(request, { params }) {
    const user = await getCurrentUser();
    if (!user) {
        return Response.json({ error: "Not signed in" }, { status: 401 });
    }

    const { id } = await params;
    const { role } = await request.json();
    setUserRole(Number(id), role);
    return Response.json({ ok: true });
}