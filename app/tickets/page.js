"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { statusStyles, priorityStyles } from "@/lib/ticket-styles";

export default function TicketsPage() {
    const router = useRouter();
    const [tickets, setTickets] = useState(null);

    useEffect(() => {
        fetch("/api/tickets").then(async (res) => {
            if (res.status === 401) {
                router.push("/login");
                return;
            }
            setTickets(await res.json());
        });
    }, [router]);

    if (!tickets) {
        return <main className="mx-auto max-w-5xl px-6 py-8 text-slate-500">Loading tickets...</main>;
    }

    return (
        <main className="mx-auto max-w-5xl px-6 py-8">
            <h1 className="mb-6 text-2xl font-semibold text-slate-900">Tickets</h1>

            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-4 py-3 font-medium">#</th>
                            <th className="px-4 py-3 font-medium">Title</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium">Priority</th>
                            <th className="px-4 py-3 font-medium">Raised by</th>
                            <th className="px-4 py-3 font-medium">Assigned to</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {tickets.map((ticket) => (
                            <tr key={ticket.id} className="hover:bg-slate-50">
                                <td className="px-4 py-3 text-slate-500">{ticket.id}</td>
                                <td className="px-4 py-3">
                                    <Link href={`/tickets/${ticket.id}`} className="font-medium text-slate-900 hover:underline">
                                        {ticket.title}
                                    </Link>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`rounded px-2 py-0.5 text-xs font-medium ${statusStyles[ticket.status]}`}>
                                        {ticket.status.replace("_", " ")}
                                    </span>
                                </td>
                                <td className={`px-4 py-3 ${priorityStyles[ticket.priority]}`}>{ticket.priority}</td>
                                <td className="px-4 py-3 text-slate-700">{ticket.createdByName}</td>
                                <td className="px-4 py-3 text-slate-700">{ticket.assignedToName ?? "Unassigned"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {tickets.length === 0 && <p className="px-4 py-6 text-sm text-slate-500">No tickets yet.</p>}
            </div>
        </main>
    );
}