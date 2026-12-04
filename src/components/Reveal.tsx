import type { ReactNode } from "react";

// Scroll animation lives in CSS (.reveal in globals.css); delay kept so callers need no change.
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
