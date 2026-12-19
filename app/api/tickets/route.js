import { getCurrentUser } from "@/lib/auth";
import { getTicketsForUser } from "@/lib/data";

// Weak on purpose: trusts whatever origin asks, and allows cookies
function corsHeaders(request) {
    const origin = request.headers.get("origin");
    if (!origin) return {};
    return {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Credentials": "true",
        Vary: "Origin",
    };
}

export async function OPTIONS(request) {
    return new Response(null, {
        status: 204,
        headers: {
            ...corsHeaders(request),
            "Access-Control-Allow-Methods": "GET, POST",
            "Access-Control-Allow-Headers": "Content-Type",
        },
    });
}

export async function GET(request) {
    const user = await getCurrentUser();
    if (!user) {
        return Response.json({ error: "Not signed in" }, { status: 401, headers: corsHeaders(request) });
    }
    return Response.json(getTicketsForUser(user), { headers: corsHeaders(request) });
}