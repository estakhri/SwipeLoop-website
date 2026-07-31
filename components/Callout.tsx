import type { ReactNode } from "react";
import { StoreLink } from "@/components/StoreLink";

export function Callout({ title, children, placement }: { title: string; children: ReactNode; placement: string }) {
  return (
    <aside className="content-callout">
      <div><span className="eyebrow">Try the pattern</span><h2>{title}</h2><p>{children}</p></div>
      <StoreLink placement={placement}>Practise in ScamSwipe <span aria-hidden="true">→</span></StoreLink>
    </aside>
  );
}
