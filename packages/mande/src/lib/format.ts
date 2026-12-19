/** Format a naira amount: whole numbers without decimals, otherwise two. */
export function mjmNaira(n: number): string {
  const d = Math.round(n) === n ? 0 : 2;
  return "\u20a6" + n.toLocaleString("en-NG", { minimumFractionDigits: d, maximumFractionDigits: d });
}

/** Format an amount held in kobo (1/100 naira). */
export function mjmKobo(kobo: number): string {
  return mjmNaira(kobo / 100);
}
