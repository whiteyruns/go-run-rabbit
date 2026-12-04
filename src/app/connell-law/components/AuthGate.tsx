"use client";

import { useState, useEffect, type ReactNode } from "react";

// A light gate for a private client preview, not real security. Change the code per pitch.
const ACCESS_CODE = "connell2026";
const KEY = "cl-auth";

export default function AuthGate({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [ready, setReady] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) === "true") setAuthed(true);
    setReady(true);
  }, []);

  if (authed) return <>{children}</>;
  if (!ready) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.toLowerCase().trim() === ACCESS_CODE) {
      sessionStorage.setItem(KEY, "true");
      setAuthed(true);
    } else {
      setError(true);
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#1F3A33", padding: 24, fontFamily: "'Instrument Sans', Arial, sans-serif" }}>
      <form onSubmit={submit} style={{ width: "100%", maxWidth: 380, background: "#F6F1E8", color: "#14201C", borderRadius: 4, padding: 32, display: "flex", flexDirection: "column", gap: 16 }}>
        <img src="/connell-law/assets/connell-lockup-primary.svg" alt="Connell Law" style={{ width: 220, height: "auto" }} />
        <div style={{ fontFamily: "'Newsreader', Georgia, serif", fontSize: 26, lineHeight: "32px" }}>Proposal preview</div>
        <p style={{ margin: 0, fontSize: 15, lineHeight: "23px", color: "#56615C" }}>Prepared by Go Run Rabbit. Enter the access code you were given.</p>
        <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13, fontWeight: 600 }}>
          Access code
          <input
            type="password"
            value={input}
            onChange={(e) => { setInput(e.target.value); setError(false); }}
            autoFocus
            style={{ height: 44, padding: "0 12px", border: "1px solid #8C8476", borderRadius: 2, background: "#FFFFFF", fontSize: 16 }}
          />
        </label>
        {error && <p role="alert" style={{ margin: 0, fontSize: 14, color: "#A8261B" }}>That code didn&apos;t work. Check it and try again.</p>}
        <button type="submit" style={{ height: 48, background: "#A94A22", color: "#FFFFFF", border: 0, borderRadius: 2, fontWeight: 600, fontSize: 15, cursor: "pointer" }}>View the proposal</button>
      </form>
    </main>
  );
}
