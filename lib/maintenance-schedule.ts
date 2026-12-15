const wibOffset = 7 * 60 * 60 * 1000;

export function isGraduationInstant(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00\.000Z$/.test(value)) return false;
  const instant = new Date(value);
  return Number.isFinite(instant.getTime()) && instant.toISOString() === value;
}

export function graduationInputValue(instant: string | null) {
  return instant ? new Date(Date.parse(instant) + wibOffset).toISOString().slice(0, 16) : "";
}

export function parseGraduationInput(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const instant = new Date(value + ":00+07:00");
  if (!Number.isFinite(instant.getTime())) return null;
  const iso = instant.toISOString();
  return isGraduationInstant(iso) && graduationInputValue(iso) === value ? iso : null;
}
