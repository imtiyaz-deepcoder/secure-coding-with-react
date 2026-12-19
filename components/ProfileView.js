"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfileView({ profile, isOwnProfile }) {
    const router = useRouter();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: "", website: "", bio: "" });

    function startEditing() {
        setForm({ name: profile.name, website: profile.website ?? "", bio: profile.bio ?? "" });
        setEditing(true);
    }

    async function save(event) {
        event.preventDefault();
        await fetch("/api/users/me", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        setEditing(false);
        router.refresh();
    }

    // Weak on purpose: goes to whatever URL is stored, outside React's checks
    function visitWebsite() {
        window.location.href = profile.website;
    }

    if (editing) {
        return (
            <form onSubmit={save} className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
                <label className="block text-sm text-slate-600">
                    Name
                    <input
                        className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                </label>
                <label className="block text-sm text-slate-600">
                    Website
                    <input
                        className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                </label>
                <label className="block text-sm text-slate-600">
                    Bio
                    <textarea
                        className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                        rows={3}
                        value={form.bio}
                        onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    />
                </label>
                <div className="flex gap-2">
                    <button className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
                        Save
                    </button>
                    <button
                        type="button"
                        onClick={() => setEditing(false)}
                        className="rounded border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        );
    }

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-slate-900">{profile.name}</h1>
                    <p className="text-sm text-slate-500">
                        @{profile.username} · {profile.role}
                    </p>
                </div>
                {isOwnProfile && (
                    <button
                        onClick={startEditing}
                        className="rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                    >
                        Edit profile
                    </button>
                )}
            </div>

            {profile.bio && <p className="mt-4 text-slate-800">{profile.bio}</p>}

            {profile.website && (
                <div className="mt-4 flex items-center gap-3 text-sm">
                    <a href={profile.website} className="text-blue-700 underline">
                        {profile.website}
                    </a>
                    <button
                        onClick={visitWebsite}
                        className="rounded border border-slate-300 px-2 py-1 text-slate-700 hover:bg-slate-50"
                    >
                        Visit website
                    </button>
                </div>
            )}
        </div>
    );
}