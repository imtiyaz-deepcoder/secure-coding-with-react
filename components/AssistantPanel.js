"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { suggestReply } from "@/lib/assistant-client";

export default function AssistantPanel({ ticket, comments }) {
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSuggest() {
        setLoading(true);
        setReply(await suggestReply(ticket, comments));
        setLoading(false);
    }

    return (
        <div className="mt-6 rounded-lg border border-violet-200 bg-violet-50 p-4">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-violet-900">Reply assistant</h2>
                <button
                    onClick={handleSuggest}
                    disabled={loading}
                    className="rounded bg-violet-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-violet-600 disabled:opacity-50"
                >
                    {loading ? "Thinking..." : "Suggest reply"}
                </button>
            </div>

            {reply && (
                // Weak on purpose: raw HTML allowed, and any link or image address is accepted
                <div className="mt-4 space-y-2 rounded bg-white p-4 text-slate-800 [&_a]:text-blue-700 [&_a]:underline">
                    <ReactMarkdown rehypePlugins={[rehypeRaw]}>{reply}</ReactMarkdown>
                </div>
            )}
        </div>
    );
}