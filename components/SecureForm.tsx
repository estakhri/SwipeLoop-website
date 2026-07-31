"use client";

import { FormEvent, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Kind = "support" | "deletion";

export function SecureForm({ kind }: { kind: Kind }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const opened = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;

    try {
      const tokenResponse = await fetch("/api/csrf", { credentials: "same-origin", cache: "no-store" });
      if (!tokenResponse.ok) throw new Error("Could not prepare the secure form");
      const { token } = await tokenResponse.json() as { token: string };
      const payload = Object.fromEntries(new FormData(form).entries());
      const response = await fetch(`/api/${kind}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json", "x-csrf-token": token },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { message?: string; caseId?: string };
      if (!response.ok) throw new Error(result.message ?? "We could not send your request");
      setMessage(`${result.message} Reference: ${result.caseId}.`);
      setState("success");
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not send your request");
      setState("error");
    }
  }

  return (
    <form className="secure-form" onSubmit={submit} onFocus={() => {
      if (opened.current) return;
      opened.current = true;
      if (kind === "deletion") trackEvent("deletion_started", { placement: "deletion_form" });
      else trackEvent("support_opened", { placement: "support_form" });
    }}>
      <div className="form-row">
        <label>Full name <input name="name" autoComplete="name" minLength={2} maxLength={80} required /></label>
        <label>Email address <input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
      </div>
      {kind === "support" ? (
        <>
          <label>What can we help with?
            <select name="category" defaultValue="app-help" required>
              <option value="app-help">App help</option>
              <option value="content-feedback">Content feedback</option>
              <option value="privacy">Privacy question</option>
              <option value="accessibility">Accessibility</option>
              <option value="other">Something else</option>
            </select>
          </label>
          <label>Message <textarea name="message" rows={6} minLength={10} maxLength={2000} required /></label>
          <p className="form-hint">Please do not include passwords, payment details, identity documents or other sensitive information.</p>
        </>
      ) : (
        <>
          <label>Request type
            <select name="requestType" defaultValue="delete" required>
              <option value="delete">Delete my account and associated data</option>
              <option value="access">Access a copy of my data</option>
              <option value="correct">Correct my account data</option>
            </select>
          </label>
          <label>Optional context <textarea name="message" rows={4} maxLength={1000} /></label>
          <p className="form-hint">We will reply with a secure verification step. This response does not confirm whether an account exists.</p>
        </>
      )}
      <label className="honeypot" aria-hidden="true">Leave this field empty<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label>
      <label className="checkbox-label"><input type="checkbox" name="acknowledged" value="true" required /> I understand this form is not for emergencies or reporting active financial loss.</label>
      <button className="button button-primary" disabled={state === "sending"} type="submit">
        {state === "sending" ? "Sending…" : kind === "support" ? "Send support request" : "Start secure request"}
      </button>
      {message ? <p className={`form-status ${state}`} role="status">{message}</p> : null}
    </form>
  );
}
