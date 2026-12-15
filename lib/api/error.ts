import { isAxiosError } from "axios";

export function apiErrorMessage(error: unknown, fallback: string) {
  if (!isAxiosError<{ message?: unknown }>(error)) return fallback;
  if (error.response?.status === 401) return "Sesi berakhir. Masuk kembali sebagai admin.";
  if (error.response?.status === 403) return "Akses khusus admin.";
  if (!error.response || error.response.status >= 500) return fallback;
  const message = error.response.data?.message;
  return typeof message === "string" && message.trim() ? message : fallback;
}
