import { getCurrentUser } from "@/lib/auth";
import { listUsers } from "@/lib/data";

// Weak on purpose: any signed-in user gets through, not just admins
export async function GET() {
    const user = await getCurrentUser();
    if (!user) {
        return Response.json({ error: "Not signed in" }, { status: 401 });
    }
    return Response.json(listUsers());
}