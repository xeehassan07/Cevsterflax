import { cn } from "@/lib/cn";
import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

type InputProps = {
  label: string;
  error?: string;
  hint?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  containerClassName?: string;
} & InputHTMLAttributes<HTMLInputElement>;

/**
 * Accessible labelled input. Renders a visible <label>, the input itself,
 * and inline error text wired via aria-describedby.
 */
const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    hint,
    leading,
    trailing,
    id,
    className,
    containerClassName,
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      <label
        htmlFor={inputId}
        className="text-small font-medium text-ink-muted"
      >
        {label}
      </label>
      <div
        className={cn(
          "flex items-center gap-2 rounded-control border bg-base/60 px-3.5 transition-colors",
          "focus-within:border-brand",
          error ? "border-danger/70" : "border-line",
        )}
      >
        {leading ? (
          <span className="shrink-0 text-ink-muted">{leading}</span>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={cn(error ? errorId : undefined, hint ? hintId : undefined)}
          className={cn(
            "h-12 w-full bg-transparent text-body text-ink placeholder:text-ink-faint",
            "focus:outline-none disabled:opacity-60",
            className,
          )}
          {...rest}
        />
        {trailing ? <span className="shrink-0">{trailing}</span> : null}
      </div>
      {error ? (
        <p id={errorId} className="text-small text-danger" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-small text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  );
});

export default Input;
