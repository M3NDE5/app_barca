export const dayKey = (s: string): string => s.slice(0, 10);
export const hasTime = (s: string): boolean => s.length > 10;

export function parseDate(s: string): Date {
  if (!hasTime(s)) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date(s);
}

export const formatDay = (s: string): string =>
  parseDate(s).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });

export const formatTime = (s: string): string =>
  parseDate(s).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });

export function lastName(full: string): string {
  const parts = full.split(" ");
  if (parts.length === 1) return full;
  const prev = parts[parts.length - 2];
  if (prev === prev.toLowerCase()) return `${prev} ${parts[parts.length - 1]}`;
  return parts[parts.length - 1];
}

export function slug(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ageFrom(birthDate: string | null): number | null {
  if (!birthDate) return null;
  const b = new Date(birthDate);
  const n = new Date();
  let age = n.getFullYear() - b.getFullYear();
  const m = n.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && n.getDate() < b.getDate())) age--;
  return age;
}
