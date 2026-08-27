"use client";

export default function Toast({ message }: { message: string }) {
  return (
    <div className={message ? "toast toast--on" : "toast"} role="status" aria-live="polite">
      {message}
    </div>
  );
}
