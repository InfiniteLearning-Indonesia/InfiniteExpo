import { adminJson, requireAdmin } from "@/lib/api/require-admin";
import { isGraduationInstant } from "@/lib/maintenance-schedule";
import { readGraduationSchedule, readMaintenance, writeGraduationSchedule, writeMaintenance } from "@/lib/maintenance";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  try {
    const [status, graduationAt] = await Promise.all([readMaintenance(), readGraduationSchedule()]);
    return adminJson({ ...status, graduationAt });
  } catch {
    return adminJson({ message: "Pengaturan maintenance belum bisa dibaca. Coba lagi." }, 503);
  }
}

export async function PUT(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  const body: { enabled?: unknown; graduationAt?: unknown } | null = await request.json().catch(() => null);

  try {
    if (typeof body?.enabled === "boolean" && body.graduationAt === undefined) {
      if (await writeMaintenance(body.enabled)) return adminJson({ enabled: body.enabled, writable: true });
    } else if (body?.enabled === undefined && (body?.graduationAt === null || isGraduationInstant(body?.graduationAt))) {
      if (await writeGraduationSchedule(body.graduationAt)) return adminJson({ graduationAt: body.graduationAt });
    } else {
      return adminJson({ message: "Isi satu pengaturan dengan status maintenance atau tanggal dan jam graduation yang valid." }, 400);
    }
    return adminJson({ message: "Penyimpanan pengaturan belum dikonfigurasi." }, 503);
  } catch {
    return adminJson({ message: "Pengaturan gagal disimpan. Coba lagi." }, 503);
  }
}
