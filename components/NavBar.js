"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

function subscribe(callback) {
    window.addEventListener("storage", callback);
    return () => window.removeEventListener("storage", callback);
}

export default function NavBar() {
    const pathname = usePathname();
    const router = useRouter();

    // Weak on purpose: the role comes from localStorage, which the user can edit
    const rawUser = useSyncExternalStore(
        subscribe,
        () => localStorage.getItem("user"),
        () => null
    );
    const user = rawUser ? JSON.parse(rawUser) : null;

    if (pathname === "/login") return null;

    function signOut() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        document.cookie = "token=; path=/; max-age=0";
        router.push("/login");
        router.refresh();
    }

    return (
        <header className="border-b border-slate-200 bg-white">
            <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-3">
                <Link href="/tickets" className="font-semibold text-slate-900">
                    Globomantics Helpdesk
                </Link>
                <Link href="/tickets" className="text-sm text-slate-600 hover:text-slate-900">
                    Tickets
                </Link>
                {user?.role === "admin" && (
                    <Link href="/admin" className="text-sm text-slate-600 hover:text-slate-900">
                        Admin
                    </Link>
                )}

                {user && (
                    <div className="ml-auto flex items-center gap-4">
                        <Link href={`/users/${user.id}`} className="text-sm text-slate-600 hover:text-slate-900">
                            {user.name} ({user.role})
                        </Link>
                        <button onClick={signOut} className="text-sm text-slate-600 hover:text-slate-900">
                            Sign out
                        </button>
                    </div>
                )}
            </nav>
        </header>
    );
}