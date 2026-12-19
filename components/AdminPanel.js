"use client";

import { useCallback, useEffect, useState } from "react";

const roles = ["customer", "agent", "admin"];

export default function AdminPanel() {
    const [users, setUsers] = useState(null);

    const load = useCallback(async () => {
        const res = await fetch("/api/admin/users");
        setUsers(await res.json());
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    async function changeRole(userId, role) {
        await fetch(`/api/admin/users/${userId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role }),
        });
        load();
    }

    if (!users) {
        return <p className="text-slate-500">Loading users...</p>;
    }

    return (
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                    <tr>
                        <th className="px-4 py-3 font-medium">#</th>
                        <th className="px-4 py-3 font-medium">Name</th>
                        <th className="px-4 py-3 font-medium">Username</th>
                        <th className="px-4 py-3 font-medium">Role</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td className="px-4 py-3 text-slate-500">{user.id}</td>
                            <td className="px-4 py-3 text-slate-900">{user.name}</td>
                            <td className="px-4 py-3 text-slate-700">{user.username}</td>
                            <td className="px-4 py-3">
                                <select
                                    value={user.role}
                                    onChange={(e) => changeRole(user.id, e.target.value)}
                                    className="rounded border border-slate-300 px-2 py-1 text-slate-800"
                                >
                                    {roles.map((role) => (
                                        <option key={role} value={role}>
                                            {role}
                                        </option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}