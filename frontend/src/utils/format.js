export function compactNumber(value) {
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export function copyToClipboard(value) {
  return navigator.clipboard.writeText(String(value));
}
