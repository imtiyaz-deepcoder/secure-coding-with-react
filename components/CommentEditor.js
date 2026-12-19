"use client";

import { useRef, useState } from "react";

function ToolbarButton({ onClick, children }) {
    return (
        <button
            type="button"
            // mousedown + preventDefault keeps the text selection in the editor
            onMouseDown={(e) => {
                e.preventDefault();
                onClick();
            }}
            className="rounded px-2 py-1 text-sm text-slate-700 hover:bg-slate-100"
        >
            {children}
        </button>
    );
}

export default function CommentEditor({ ticketId, onPosted }) {
    const editorRef = useRef(null);
    const [posting, setPosting] = useState(false);

    function format(command) {
        if (command === "createLink") {
            const url = window.prompt("Link URL");
            if (url) document.execCommand("createLink", false, url);
            return;
        }
        document.execCommand(command);
    }

    async function submit() {
        const editor = editorRef.current;
        if (!editor.textContent.trim()) return;

        setPosting(true);
        await fetch(`/api/tickets/${ticketId}/comments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ bodyHtml: editor.innerHTML }),
        });
        editor.innerHTML = "";
        setPosting(false);
        onPosted();
    }

    return (
        <div className="rounded-lg border border-slate-200 bg-white">
            <div className="flex gap-1 border-b border-slate-200 px-2 py-1">
                <ToolbarButton onClick={() => format("bold")}>
                    <strong>B</strong>
                </ToolbarButton>
                <ToolbarButton onClick={() => format("italic")}>
                    <em>I</em>
                </ToolbarButton>
                <ToolbarButton onClick={() => format("createLink")}>Link</ToolbarButton>
            </div>

            <div
                ref={editorRef}
                contentEditable
                className="min-h-24 px-3 py-2 text-slate-800 outline-none [&_a]:text-blue-700 [&_a]:underline"
            />

            <div className="flex justify-end border-t border-slate-200 px-3 py-2">
                <button
                    onClick={submit}
                    disabled={posting}
                    className="rounded bg-slate-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
                >
                    {posting ? "Posting..." : "Post comment"}
                </button>
            </div>
        </div>
    );
}