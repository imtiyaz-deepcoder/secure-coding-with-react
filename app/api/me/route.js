import { getCurrentUser } from "@/lib/auth";

export async function GET() {
    const user = await getCurrentUser();
    if (!user) {
        return Response.json({ error: "Not signed in" }, { status: 401 });
    }
    return Response.json({ id: user.id, username: user.username, name: user.name, role: user.role });
}