import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { signToken } from "@/lib/auth";

export async function POST(request) {
    const { username, password } = await request.json();

    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);
    if (!user || !bcrypt.compareSync(password ?? "", user.passwordHash)) {
        return Response.json({ error: "Invalid username or password" }, { status: 401 });
    }

    const token = await signToken(user);

    return Response.json({
        token,
        user: { id: user.id, username: user.username, name: user.name, role: user.role },
    });
}