// A white rounded box that wraps whatever is placed inside it.
// <Card>...</Card> renders its children, so any content can reuse the same look.
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string; // extra classes, e.g. a hover effect
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <article className={`overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm ${className}`}>
      {children}
    </article>
  );
}
