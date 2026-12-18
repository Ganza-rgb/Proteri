import type { InputHTMLAttributes } from "react";

/** Floating-label text field. */
export function Field({ id, label, error, ...p }: { id: string; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="field" data-error={!!error}>
      <input id={id} placeholder=" " aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-err` : undefined} {...p} />
      <label htmlFor={id}>{label}</label>
      {error && (
        <span className="field__err" id={`${id}-err`}>
          {error}
        </span>
      )}
    </div>
  );
}
