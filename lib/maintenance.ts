import { randomUUID } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { isGraduationInstant } from "./maintenance-schedule";

const maintenanceKey = "exhibitionMaintenance";
const graduationKey = "exhibitionGraduationAt";
const localFile = resolve(".maintenance.local");
type SettingKey = typeof maintenanceKey | typeof graduationKey;

function getStorage() {
  // Local development must never write to the live site settings.
  if (process.env.NODE_ENV === "development" && !process.env.VERCEL) {
    return { kind: "local", writable: true } as const;
  }

  const connection = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG;
  if (!connection) return { kind: "default", writable: false } as const;

  const url = new URL(connection);
  const token = url.searchParams.get("token");
  const id = /^\/([\w-]+)\/?$/.exec(url.pathname)?.[1];
  if (
    url.protocol !== "https:" ||
    !["global-config.vercel.com", "edge-config.vercel.com"].includes(url.host) ||
    url.username || url.password || !id || !token
  ) {
    throw new Error("Invalid maintenance configuration");
  }

  const writeToken = process.env.MAINTENANCE_VERCEL_TOKEN;
  return { kind: "vercel", url, id, token, writeToken, writable: Boolean(writeToken) } as const;
}

function localSettingFile(key: SettingKey) {
  return key === maintenanceKey ? localFile : localFile + ".graduation";
}

async function readSetting(storage: ReturnType<typeof getStorage>, key: SettingKey, fallback: boolean | null): Promise<unknown> {
  if (storage.kind === "local") {
    try {
      return JSON.parse(await readFile(localSettingFile(key), "utf8"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }

  if (storage.kind === "vercel") {
    const url = new URL(`/${storage.id}/item/${key}`, storage.url.origin);
    const response = await fetch(url, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${storage.token}` },
      redirect: "error",
      signal: AbortSignal.timeout(2000),
    });
    if (response.ok) return response.json();
    else if (response.status !== 404) throw new Error("Unable to read maintenance status");
  }

  return fallback;
}

export async function readMaintenance() {
  const storage = getStorage();
  const enabled = await readSetting(storage, maintenanceKey, process.env.EXHIBITION_MAINTENANCE !== "false");
  if (typeof enabled !== "boolean") throw new Error("Invalid maintenance status");
  return { enabled, writable: storage.writable };
}

export async function readGraduationSchedule() {
  const instant = await readSetting(getStorage(), graduationKey, null);
  if (instant !== null && !isGraduationInstant(instant)) throw new Error("Invalid graduation schedule");
  return instant;
}

async function writeSetting(key: SettingKey, value: boolean | string | null) {
  const storage = getStorage();
  if (!storage.writable) return false;

  if (storage.kind === "local") {
    const destination = localSettingFile(key);
    const temporaryFile = `${destination}.${randomUUID()}.tmp`;
    try {
      await writeFile(temporaryFile, JSON.stringify(value), { flag: "wx" });
      await rename(temporaryFile, destination);
    } finally {
      await rm(temporaryFile, { force: true });
    }
    return true;
  }

  const resource = storage.url.hostname === "edge-config.vercel.com" ? "edge-config" : "global-config";
  const url = new URL(`https://api.vercel.com/v1/${resource}/${storage.id}/items`);
  const teamId = process.env.MAINTENANCE_VERCEL_TEAM_ID;
  if (teamId) url.searchParams.set("teamId", teamId);

  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${storage.writeToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items: [{ operation: "upsert", key, value }] }),
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Unable to save maintenance status");
  return true;
}

export const writeMaintenance = (enabled: boolean) => writeSetting(maintenanceKey, enabled);
export const writeGraduationSchedule = (instant: string | null) => writeSetting(graduationKey, instant);
