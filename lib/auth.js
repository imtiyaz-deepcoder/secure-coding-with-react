import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

const secret = new TextEncoder().encode(process.env.AUTH_SECRET);

export async function signToken(user) {
    return new SignJWT({ username: user.username, role: user.role })
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(String(user.id))
        .setIssuedAt()
        .setExpirationTime("8h")
        .sign(secret);
}

// Reads the token cookie and returns the full user row, or null
export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, secret);
        return db.prepare("SELECT * FROM users WHERE id = ?").get(Number(payload.sub)) ?? null;
    } catch {
        return null;
    }
}