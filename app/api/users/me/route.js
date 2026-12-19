import { getCurrentUser } from "@/lib/auth";
import { updateProfile } from "@/lib/data";

// Weak on purpose: the website is saved without any check
export async function PUT(request) {
    const user = await getCurrentUser();
    if (!user) {
        return Response.json({ error: "Not signed in" }, { status: 401 });
    }

    const { name, website, bio } = await request.json();
    if (!name?.trim()) {
        return Response.json({ error: "Name is required" }, { status: 400 });
    }

    updateProfile(user.id, { name: name.trim(), website, bio });
    return Response.json({ ok: true });
}