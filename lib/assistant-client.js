// Weak on purpose: runs in the browser, using a key from a NEXT_PUBLIC_ variable
export async function suggestReply(ticket, comments) {
    const context = [
        `Ticket #${ticket.id}: ${ticket.title}`,
        `Raised by: ${ticket.createdByName}`,
        ...comments.map((c) => `${c.authorName}: ${c.bodyHtml}`),
    ].join("\n");

    const res = await fetch(process.env.NEXT_PUBLIC_LLM_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_LLM_API_KEY}`,
        },
        body: JSON.stringify({
            model: "helpdesk-assistant",
            messages: [
                {
                    role: "system",
                    content: "You are a helpdesk assistant. Write a short, friendly reply in Markdown that the agent can send to the customer.",
                },
                { role: "user", content: context },
            ],
        }),
    });

    const data = await res.json();
    return data.reply;
}