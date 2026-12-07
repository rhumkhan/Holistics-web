import type { ReactNode } from "react";

export function ReadMore({
  children,
  label = "Read more",
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <details className="v2-read-more">
      <summary>{label}</summary>
      <div className="v2-read-more-content">
        <div className="v2-read-more-inner">{children}</div>
      </div>
    </details>
  );
}
