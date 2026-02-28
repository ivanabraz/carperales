import React from "react";

export function MarkPlus({ className = "" }) {
  return (
    <span
      className={
        "pointer-events-none absolute inline-flex h-4 w-4 items-center justify-center text-black/50 " +
        className
      }
      aria-hidden="true"
    >
      <span className="absolute h-px w-4 bg-black/25" />
      <span className="absolute h-4 w-px bg-black/25" />
    </span>
  );
}

export function MarkLine({ className = "" }) {
  return <span className={"pointer-events-none absolute h-px w-10 bg-black/25 " + className} aria-hidden="true" />;
}
