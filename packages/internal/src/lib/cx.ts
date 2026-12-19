import { useCallback, useState } from "react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Controlled-or-uncontrolled value. Pass `value` to control it; otherwise `defaultValue` seeds internal state. */
export function useControllable<T>(value: T | undefined, defaultValue: T): [T, (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
    },
    [controlled],
  );
  return [controlled ? (value as T) : inner, set];
}

export function naira(n: number, dp = 2): string {
  return (
    "\u20a6" +
    Number(n).toLocaleString("en-NG", { minimumFractionDigits: dp, maximumFractionDigits: dp })
  );
}
