import { Callout } from "@/components/Callout";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({ title: "How ScamSwipe learning rounds work", description: "See how ScamSwipe turns realistic scenarios, instant feedback and repeatable scam patterns into a short daily awareness habit.", path: "/how-it-works" });

const steps = [
  ["Read one realistic scenario", "Each round is fictionalised and deliberately short. Look at what is being requested, how the message creates pressure, and which details you can verify independently."],
  ["Choose scam or safe", "Swipe or use the labelled buttons. There is no penalty for a wrong answer; uncertainty is part of the practice."],
  ["Learn the signal", "The answer explains the pattern and a safer next step. It avoids claiming that one clue can prove every scam."],
  ["Meet the pattern again", "Later rounds change the story while repeating useful signals, helping recognition transfer beyond a memorised example."],
];

export default function HowItWorksPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">The learning loop</span><h1>One minute.<br /><em>One useful pattern.</em></h1><p>ScamSwipe is designed for active practice: make a choice, understand the clue, and see how the tactic changes shape.</p></div></section><section className="content-section"><div className="container narrow"><div className="steps">{steps.map(([title, text]) => <article className="step" key={title}><div><h2>{title}</h2><p>{text}</p></div></article>)}</div></div><Callout title="Ready for a quick round?" placement="how-it-works">Start small and practise the pause before a real message asks you to hurry.</Callout></section></>;
}
