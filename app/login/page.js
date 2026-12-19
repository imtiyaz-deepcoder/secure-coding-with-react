"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });
        const data = await res.json();

        if (!res.ok) {
            setError(data.error);
            return;
        }

        // Weak on purpose: token readable by any script on the page
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        document.cookie = `token=${data.token}; path=/`;

        router.push("/tickets");
        router.refresh();
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50">
            <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-lg bg-white p-8 shadow">
                <h1 className="text-xl font-semibold text-slate-900">Globomantics Helpdesk</h1>
                <p className="text-sm text-slate-500">Sign in to continue</p>

                <input
                    className="w-full rounded border border-slate-300 px-3 py-2"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    className="w-full rounded border border-slate-300 px-3 py-2"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button className="w-full rounded bg-slate-900 py-2 font-medium text-white hover:bg-slate-700">
                    Sign in
                </button>
            </form>
        </main>
    );
}
