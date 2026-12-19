"use client";

import { lazy, Suspense } from "react";
import { useStoredUser } from "@/hooks/useStoredUser";

// The panel's code only downloads when this line runs
const AdminPanel = lazy(() => import("@/components/AdminPanel"));

export default function AdminPage() {
    const user = useStoredUser();

    // Weak on purpose: the only gate is a role read in the browser
    if (user?.role !== "admin") {
        return <main className="mx-auto max-w-5xl px-6 py-8 text-slate-500">You do not have access to this page.</main>;
    }

    return (
        <main className="mx-auto max-w-5xl px-6 py-8">
            <h1 className="mb-6 text-2xl font-semibold text-slate-900">Admin: users</h1>
            <Suspense fallback={<p className="text-slate-500">Loading admin panel...</p>}>
                <AdminPanel />
            </Suspense>
        </main>
    );
}