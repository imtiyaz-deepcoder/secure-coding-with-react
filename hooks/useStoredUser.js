"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback) {
    window.addEventListener("storage", callback);
    return () => window.removeEventListener("storage", callback);
}

// Weak on purpose: the user (and role) comes from localStorage, which anyone can edit
export function useStoredUser() {
    const raw = useSyncExternalStore(
        subscribe,
        () => localStorage.getItem("user"),
        () => null
    );
    return raw ? JSON.parse(raw) : null;
}