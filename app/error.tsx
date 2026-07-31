"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    void fetch("/api/client-error", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: error.message.slice(0, 300), digest: error.digest, path: window.location.pathname }),
    });
  }, [error]);
  return <section className="not-found"><span className="eyebrow">Something went wrong</span><h1>That swipe didn’t land.</h1><p>The issue has been isolated from the rest of the experience. You can try the page again safely.</p><button className="button button-primary" onClick={reset}>Try again</button></section>;
}
