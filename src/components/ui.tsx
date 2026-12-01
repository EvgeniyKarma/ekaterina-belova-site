import type { ReactNode } from "react";
export function BookingButton({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button className={`button ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
export function CopyButton({
  copy,
  copied,
}: {
  copy: () => Promise<void>;
  copied: boolean;
}) {
  return (
    <button className="button button-secondary copy-button" onClick={copy}>
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        focusable="false"
      >
        {copied ? (
          <path d="m5 12 4 4L19 6" />
        ) : (
          <>
            <rect x="8" y="8" width="12" height="13" rx="1.5" />
            <path d="M16 8V3H3v13h5" />
          </>
        )}
      </svg>
      <span>{copied ? "Сообщение скопировано" : "Скопировать сообщение"}</span>
    </button>
  );
}
export function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m6 6 12 12M6 18 18 6" />
    </svg>
  );
}
