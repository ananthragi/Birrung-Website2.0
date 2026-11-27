"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export function AdminLoginForm() {
  const search = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    let response: Response;
    try {
      response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
    } catch {
      setBusy(false);
      setError("Network error. Is the dev server running?");
      return;
    }
    setBusy(false);
    let data: { error?: string } = {};
    try {
      data = (await response.json()) as { error?: string };
    } catch {
      setError(response.ok ? "Login failed" : `Login failed (${response.status})`);
      return;
    }
    if (!response.ok) {
      setError(data.error ?? "Login failed");
      return;
    }
    const next = search.get("next") || "/admin";
    // Full navigation so the session cookie is sent on the next document request
    // (client router + refresh can race and leave /admin stuck loading in dev).
    window.location.assign(next);
  }

  return (
    <form className="admin-form admin-card" onSubmit={onSubmit}>
      <p className="admin-muted">Sign in to edit website content, preview drafts, and publish blog posts.</p>
      <label>
        Email
        <input type="email" name="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {error ? <p role="alert">{error}</p> : null}
      <button type="submit" className="admin-btn admin-btn-primary" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}