"use client";

import { useId, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Answer = "scam" | "safe";

export function DemoCard({ placement = "hero" }: { placement?: string }) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [started, setStarted] = useState(false);
  const feedbackId = useId();

  function answerCard(value: Answer) {
    if (!started) {
      setStarted(true);
      trackEvent("demo_started", { placement, variant: "pressure-message" });
    }
    setAnswer(value);
    trackEvent("demo_answered", { placement, answer: value, correct: value === "scam", cardId: "pressure-message-01" });
  }

  return (
    <article className="demo-shell" aria-labelledby="demo-title">
      <div className="demo-topline">
        <span className="eyebrow">Quick round · 1 of 3</span>
        <span aria-label="30 seconds">00:30</span>
      </div>
      <div className="message-preview">
        <div className="message-avatar" aria-hidden="true">!</div>
        <div>
          <strong>Account Notice</strong>
          <span>Just now</span>
        </div>
        <p id="demo-title">Your account will close today. Confirm your details now using this link.</p>
      </div>
      <p className="demo-question">Would you treat this message as scam or safe?</p>
      <div className="demo-actions" role="group" aria-describedby={feedbackId}>
        <button aria-pressed={answer === "scam"} className="choice choice-scam" onClick={() => answerCard("scam")}><span aria-hidden="true">←</span> Scam</button>
        <button aria-pressed={answer === "safe"} className="choice choice-safe" onClick={() => answerCard("safe")}>Safe <span aria-hidden="true">→</span></button>
      </div>
      <div id={feedbackId} className={`demo-feedback ${answer ? "visible" : ""}`} aria-live="polite">
        {answer === "scam" ? <><strong>Good pause.</strong> Unexpected urgency and a sign-in link are reasons to verify separately.</> : null}
        {answer === "safe" ? <><strong>Look again.</strong> The threat and urgent link are warning signs. Open the official app independently.</> : null}
        {!answer ? <span>Choose an answer to reveal the pattern.</span> : null}
      </div>
      <noscript><p className="demo-fallback"><strong>Answer: scam.</strong> Unexpected urgency plus a link requesting details are reasons to verify in the official app instead.</p></noscript>
    </article>
  );
}
