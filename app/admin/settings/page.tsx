"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Switch } from "radix-ui";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context/AuthContext";
import { graduationInputValue, parseGraduationInput } from "@/lib/maintenance-schedule";

type MaintenanceStatus = { enabled: boolean; writable: boolean; graduationAt: string | null };
type Setting = "visibility" | "graduation";

async function requestMaintenance<T>(token: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch("/api/admin/maintenance", {
    ...options,
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}`, ...options.headers },
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message);
  return result;
}

export default function AdminSettingsPage() {
  const { token } = useAuth();
  const [status, setStatus] = useState<MaintenanceStatus | null>(null);
  const [draft, setDraft] = useState<boolean | null>(null);
  const [graduationDraft, setGraduationDraft] = useState<string | null>(null);
  const [saving, setSaving] = useState<Setting | null>(null);
  const [saved, setSaved] = useState<Setting | null>(null);
  const [error, setError] = useState("");
  const [graduationError, setGraduationError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    requestMaintenance<MaintenanceStatus>(token, { signal: controller.signal })
      .then(setStatus)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : "Status maintenance gagal dimuat.");
        }
      });
    return () => controller.abort();
  }, [token, reload]);

  const enabled = draft ?? status?.enabled ?? false;
  const savedGraduation = graduationInputValue(status?.graduationAt ?? null);
  const graduation = graduationDraft ?? savedGraduation;

  async function save(event: FormEvent<HTMLFormElement>, setting: Setting) {
    event.preventDefault();
    if (!token || !status?.writable || saving) return;
    if (setting === "visibility" ? enabled === status.enabled : graduation === savedGraduation) return;

    const graduationAt = setting === "graduation" && graduation ? parseGraduationInput(graduation) : null;
    const setSaveError = setting === "visibility" ? setError : setGraduationError;
    if (setting === "graduation" && graduation && !graduationAt) {
      setSaveError("Masukkan tanggal dan jam graduation yang valid.");
      return;
    }
    setSaveError("");
    setSaved(null);
    setSaving(setting);
    try {
      const update = await requestMaintenance<Partial<MaintenanceStatus>>(token, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(setting === "visibility" ? { enabled } : { graduationAt }),
      });
      setStatus((current) => current && { ...current, ...update });
      if (setting === "visibility") setDraft(null);
      else setGraduationDraft(null);
      setSaved(setting);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Pengaturan gagal disimpan.");
    } finally {
      setSaving(null);
    }
  }

  return (
    <section lang="id" className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pengaturan</h1>
        <p className="mt-2 text-sm text-foreground/70">Atur kapan pameran dapat diakses pengunjung.</p>
      </header>

      <form onSubmit={(event) => save(event, "visibility")} className="space-y-5 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <label htmlFor="maintenance-mode" className="font-semibold">Mode maintenance</label>
            <p id="maintenance-description" className="text-sm leading-relaxed text-foreground/70">
              Saat aktif, pengunjung melihat pengumuman “Best Project sedang ditetapkan”. Admin tetap bisa masuk dan bekerja.
            </p>
          </div>
          <Switch.Root
            id="maintenance-mode"
            aria-describedby="maintenance-description"
            checked={enabled}
            disabled={!status?.writable || saving !== null}
            onCheckedChange={(checked) => {
              setDraft(checked);
              setSaved(null);
            }}
            className="relative h-7 w-12 shrink-0 rounded-full border border-border bg-secondary p-0.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 data-[state=checked]:bg-accent motion-reduce:transition-none"
          >
            <Switch.Thumb className="block size-5 rounded-full bg-primary shadow-sm transition-transform data-[state=checked]:translate-x-5 data-[state=checked]:bg-accent-foreground motion-reduce:transition-none" />
          </Switch.Root>
        </div>

        {status && (
          <p className="text-sm" role="status">
            {saved === "visibility" && "Tersimpan. "}
            {status.enabled ? "Maintenance aktif." : "Pameran terbuka untuk publik."}
          </p>
        )}
        {!status && !error && <p className="text-sm" role="status">Memuat pengaturan…</p>}
        {status && !status.writable && <p className="text-sm">Penyimpanan maintenance belum dihubungkan.</p>}
        {error && <p className="text-sm text-destructive" role="alert">{error}</p>}

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <Button type="submit" size="lg" disabled={!status?.writable || status.enabled === enabled || saving !== null}>
            {saving === "visibility" ? "Menyimpan…" : "Simpan mode maintenance"}
          </Button>
          {status && <Button asChild variant="outline" size="lg"><a href="/" target="_blank" rel="noopener noreferrer">Lihat situs publik</a></Button>}
          {!status && error && (
            <Button type="button" variant="outline" size="lg" onClick={() => {
              setError("");
              setReload((count) => count + 1);
            }}>Coba lagi</Button>
          )}
        </div>
      </form>

      <form onSubmit={(event) => save(event, "graduation")} className="space-y-4 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="space-y-1">
          <label htmlFor="graduation-at" className="font-semibold">Tanggal dan jam graduation (WIB)</label>
          <p id="graduation-description" className="text-sm leading-relaxed text-foreground/70">
            Jadwal ini hanya mengatur hitung mundur. Pameran dibuka saat admin menonaktifkan maintenance, termasuk setelah hitung mundur habis.
          </p>
        </div>
        {graduationError && <p className="text-sm text-destructive" role="alert">{graduationError}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <input
            id="graduation-at"
            type="datetime-local"
            aria-describedby="graduation-description"
            value={graduation}
            disabled={!status?.writable || saving !== null}
            onChange={(event) => {
              setGraduationDraft(event.target.value);
              setSaved(null);
            }}
            className="min-h-11 max-w-full rounded-xl border border-border bg-background px-3 text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          />
          {graduation && <Button type="button" variant="outline" size="lg" disabled={!status?.writable || saving !== null} onClick={() => {
            setGraduationDraft("");
            setSaved(null);
          }}>Kosongkan</Button>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="lg" disabled={!status?.writable || graduation === savedGraduation || saving !== null}>
            {saving === "graduation" ? "Menyimpan…" : "Simpan jadwal"}
          </Button>
          {saved === "graduation" && <p className="text-sm" role="status">{status?.graduationAt ? "Jadwal tersimpan." : "Jadwal dihapus."}</p>}
        </div>
      </form>
    </section>
  );
}
