import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3.5 rounded-[18px] border bg-white px-7 py-16 text-center">
      <svg viewBox="0 0 160 70" width="160" height="70" aria-hidden="true">
        <path
          d="M14 52 C 50 52, 50 18, 86 18 S 120 52, 146 18"
          fill="none"
          stroke="#C9D3F7"
          strokeWidth="4"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <circle
          cx="14"
          cy="52"
          r="8"
          fill="#FFFFFF"
          stroke="#2F5BFF"
          strokeWidth="4"
        />
        <circle cx="146" cy="18" r="9" fill="#FFB21A" />
      </svg>

      <div className="flex flex-col gap-1.5">
        <h2 className="font-heading text-[22px] font-bold">{title}</h2>
        <p className="text-muted-foreground max-w-70 text-[15px] leading-normal">
          {description}
        </p>
      </div>

      {action}
    </div>
  );
}
