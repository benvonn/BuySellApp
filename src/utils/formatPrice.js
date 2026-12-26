export function formatPrice(price) {
  const normalized = String(price ?? "").trim();
  if (!normalized) {
    return "N/A";
  }
  if (normalized.toLowerCase() === "negotiable") {
    return "Negotiable";
  }
  return `$${normalized}`;
}
