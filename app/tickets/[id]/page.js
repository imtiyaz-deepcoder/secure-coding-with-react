"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import CommentEditor from "@/components/CommentEditor";
import { priorityStyles, statusStyles } from "@/lib/ticket-styles";
import { assignTicket, closeTicket } from "@/app/tickets/actions";
import { useStoredUser } from "@/hooks/useStoredUser";
import AssistantPanel from "@/components/AssistantPanel";

export default function TicketPage() {
    const { id } = useParams();
    const router = useRouter();
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const user = useStoredUser();

    const load = useCallback(async () => {
        const res = await fetch(`/api/tickets/${id}`);
        if (res.status === 401) {
            router.push("/login");
            return;
        }
        if (!res.ok) {
            setError("Ticket not found");
            return;
        }
        setData(await res.json());
    }, [id, router]);

    useEffect(() => {
        load();
    }, [load]);

    if (error) {
        return <main className="mx-auto max-w-3xl px-6 py-8 text-slate-500">{error}</main>;
    }
    if (!data) {
        return <main className="mx-auto max-w-3xl px-6 py-8 text-slate-500">Loading ticket...</main>;
    }

    const { ticket, comments, staff } = data;
    const isStaff = user?.role === "agent" || user?.role === "admin";

    return (
        <main className="mx-auto max-w-3xl px-6 py-8">
            <Link href="/tickets" className="text-sm text-slate-500 hover:text-slate-900">
                ← All tickets
            </Link>

            <div className="mt-4 rounded-lg border border-slate-200 bg-white p-6">
                <h1 className="text-xl font-semibold text-slate-900">
                    #{ticket.id} {ticket.title}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                    <span className={`rounded px-2 py-0.5 text-xs font-medium ${statusStyles[ticket.status]}`}>
                        {ticket.status.replace("_", " ")}
                    </span>
                    <span className={priorityStyles[ticket.priority]}>{ticket.priority} priority</span>
                    <span className="text-slate-500">Raised by {ticket.createdByName}</span>
                    <span className="text-slate-500">Assigned to {ticket.assignedToName ?? "nobody"}</span>
                </div>
                {/* Hidden from customers, but only in the browser */}
                {isStaff && ticket.status !== "closed" && (
                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                        <form
                            action={async (formData) => {
                                await assignTicket(formData);
                                load();
                            }}
                            className="flex items-center gap-2"
                        >
                            <input type="hidden" name="ticketId" value={ticket.id} />
                            <select
                                name="assigneeId"
                                defaultValue={ticket.assignedTo ?? ""}
                                className="rounded border border-slate-300 px-2 py-1.5 text-sm text-slate-800"
                            >
                                <option value="" disabled>
                                    Assign to...
                                </option>
                                {staff.map((person) => (
                                    <option key={person.id} value={person.id}>
                                        {person.name}
                                    </option>
                                ))}
                            </select>
                            <button className="rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-800 hover:bg-slate-50">
                                Assign
                            </button>
                        </form>

                        <form
                            action={async (formData) => {
                                await closeTicket(formData);
                                load();
                            }}
                        >
                            <input type="hidden" name="ticketId" value={ticket.id} />
                            <button className="rounded bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700">
                                Close ticket
                            </button>
                        </form>
                    </div>
                )}
            </div>

            <h2 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Comments</h2>

            <ul className="space-y-3">
                {comments.map((comment) => (
                    <li key={comment.id} className="rounded-lg border border-slate-200 bg-white p-4">
                        <div className="mb-2 text-sm">
                            <Link href={`/users/${comment.authorId}`} className="font-medium text-slate-900 hover:underline">
                                {comment.authorName}
                            </Link>
                            <span className="ml-2 text-slate-400">
                                {comment.authorRole} · {comment.createdAt}
                            </span>
                        </div>
                        {/* Weak on purpose: renders stored HTML as-is */}
                        <div
                            className="text-slate-800 [&_a]:text-blue-700 [&_a]:underline"
                            dangerouslySetInnerHTML={{ __html: comment.bodyHtml }}
                        />
                    </li>
                ))}
            </ul>
            {isStaff && <AssistantPanel ticket={ticket} comments={comments} />}

            <div className="mt-6">
                <CommentEditor ticketId={ticket.id} onPosted={load} />
            </div>

        </main>
    );
}