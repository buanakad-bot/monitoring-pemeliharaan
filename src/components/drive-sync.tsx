import { useEffect, useMemo, useState } from "react";
import {
  Archive,
  CheckCircle2,
  Cloud,
  CloudOff,
  CloudUpload,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Loader2,
  LogOut,
  RefreshCw,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { buildBackup, parseBackup, parseJsonPayload, type FleetBackup } from "@/lib/backup";
import { usageDateYear } from "@/lib/anggaran-year";
import { formatRp } from "@/lib/format";
import {
  ensurePinnedSheets,
  isDriveConnected,
  pushBackup,
  pullBackup,
  readDriveState,
  subscribeDrive,
  type DrivePersisted,
} from "@/lib/google-drive";
import {
  DRIVE_ROOT_FOLDER_NAME,
  WORKSPACE_SPREADSHEET_TITLE,
  buildPajakStnkSheetRows,
  buildUsageSheetRows,
  buildVehicleSheetRows,
  googleWorkspaceSignIn,
  googleWorkspaceSignOut,
  isWorkspaceConnected,
  uploadAttachmentsListToDrive,
  useWorkspaceAuth,
  writeTabsToWorkspaceSpreadsheet,
  type SpreadsheetTabPayload,
} from "@/lib/google-workspace";
import { useIsAdmin } from "@/lib/auth/access-context";
import { PINNED_SHEETS_LABEL, PINNED_SHEETS_URL } from "@/lib/sheets-config";
import { pullFleetCloud, pushFleetCloud } from "@/lib/server/fleet-cloud.fns";
import { listServerUsages } from "@/lib/server/usages.fns";
import {
  applyRemoteFleet,
  ensureOfficialUsages,
  getYearBudgetReport,
  quietSetState,
  useFleetStore,
} from "@/lib/store";
import { cn } from "@/lib/utils";

function rpcError(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  if (msg.includes("<!DOCTYPE") || msg.includes("Unexpected token") || msg.includes("not valid JSON")) {
    return "Server mengembalikan halaman, bukan data. Muat ulang aplikasi, atau periksa URL Web app (/exec).";
  }
  return msg;
}

export type CloudSyncPhase = "idle" | "pulling" | "ok" | "error";

export type CloudSyncInfo = {
  phase: CloudSyncPhase;
  message: string;
  source: "drive" | "cloud" | "local" | null;
  lastPulledAt: string | null;
  lastInputAt: string | null;
  inputCount: number;
  savedBy: string | null;
  revision: number | null;
};

const EMPTY_INFO: CloudSyncInfo = {
  phase: "idle",
  message: "",
  source: null,
  lastPulledAt: null,
  lastInputAt: null,
  inputCount: 0,
  savedBy: null,
  revision: null,
};

let info: CloudSyncInfo = EMPTY_INFO;
const infoListeners = new Set<() => void>();

function setInfo(partial: Partial<CloudSyncInfo>) {
  info = { ...info, ...partial };
  infoListeners.forEach((fn) => fn());
}

export function getCloudSyncInfo() {
  return info;
}

export function subscribeCloudSync(fn: () => void) {
  infoListeners.add(fn);
  return () => {
    infoListeners.delete(fn);
  };
}

export function useCloudSyncInfo() {
  const [s, set] = useState(info);
  useEffect(() => subscribeCloudSync(() => set({ ...info })), []);
  return s;
}

function snapshotJson(): string {
  const s = useFleetStore.getState();
  return JSON.stringify(
    buildBackup({
      activeYear: s.activeYear,
      yearBudgets: s.yearBudgets,
      vehicles: s.vehicles,
      usages: s.usages,
      totalAnggaran: s.totalAnggaran,
      groupAnggaran: s.groupAnggaran,
      unitAnggaran: s.unitAnggaran,
      subsidies: s.subsidies,
      lastChangedAt: s.lastChangedAt,
      deletedVehicleIds: s.deletedVehicleIds,
      deletedVehiclePlats: s.deletedVehiclePlats,
      deletedUsageIds: s.deletedUsageIds,
      financeBatches: s.financeBatches,
      deletedFinanceBatchIds: s.deletedFinanceBatchIds,
    }),
  );
}

function backupStamp(b: FleetBackup): string {
  return b.exportedAt || "";
}

function localStamp(): string {
  return useFleetStore.getState().lastChangedAt || "";
}

function applyBackup(b: FleetBackup, mode: "merge" | "replace" = "merge") {
  return applyRemoteFleet(
    {
      activeYear: b.activeYear ?? b.tahunAnggaran,
      yearBudgets: b.yearBudgets,
      vehicles: b.vehicles,
      usages: b.usages,
      totalAnggaran: b.totalAnggaran,
      groupAnggaran: b.groupAnggaran,
      unitAnggaran: b.unitAnggaran,
      subsidies: b.subsidies,
      lastChangedAt: b.exportedAt,
      deletedVehicleIds: b.deletedVehicleIds,
      deletedVehiclePlats: b.deletedVehiclePlats,
      deletedUsageIds: b.deletedUsageIds,
      financeBatches: b.financeBatches,
      deletedFinanceBatchIds: b.deletedFinanceBatchIds,
    },
    mode,
  );
}

function lastInputIso(usages: { createdAt?: string; tanggal?: string }[]): string | null {
  let max = "";
  for (const u of usages) {
    const t = u.createdAt || u.tanggal || "";
    if (t > max) max = t;
  }
  return max || null;
}

/** Auto-upload lampiran yang belum memiliki link Drive pada satu transaksi. */
export async function autoUploadUsageAttachments(usageId: string): Promise<number> {
  if (!isWorkspaceConnected()) return 0;
  const s = useFleetStore.getState();
  const usage = s.usages.find((u) => u.id === usageId);
  if (!usage?.attachments?.length) return 0;
  const pending = usage.attachments.filter((a) => !a.driveFileId || !a.driveWebViewLink);
  if (pending.length === 0) return 0;
  const vehicle = s.vehicles.find((v) => v.id === usage.vehicleId);
  const res = await uploadAttachmentsListToDrive(usage.attachments, {
    year: usageDateYear(usage.tanggal),
    plat: vehicle?.plat,
    tanggal: usage.tanggal,
    nomorNota: usage.nomorNota,
  });
  if (res.uploadedCount > 0) {
    s.updateUsage(usage.id, { attachments: res.files });
  }
  return res.uploadedCount;
}

let syncTimer: ReturnType<typeof setTimeout> | null = null;
let syncing = false;
let startupDone = false;
let adminCanPush = false;

export function setSheetsAdminPush(on: boolean) {
  adminCanPush = on;
}

export function scheduleDriveSync(delay = 5000) {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    void pushAllRemotes();
  }, delay);
}

async function pushAllRemotes() {
  if (syncing) return false;
  syncing = true;
  try {
    const json = snapshotJson();
    const stamp = localStamp() || new Date().toISOString();
    const jobs: Promise<unknown>[] = [];
    if (adminCanPush) {
      jobs.push(
        pushFleetCloud({
          data: {
            payload: json,
            exportedAt: stamp,
            basedOnRevision: info.revision ?? undefined,
          },
        })
          .then((r) => {
            if (r && "revision" in r) setInfo({ revision: r.revision });
          })
          .catch(() => null),
      );
    }
    if (isDriveConnected() && readDriveState().autoSync && adminCanPush) {
      jobs.push(pushBackup(json));
    }
    if (jobs.length === 0) {
      setInfo({ phase: "ok", message: "Mode lihat — tidak menulis cloud" });
      return true;
    }
    await Promise.all(jobs);
    setInfo({
      phase: "ok",
      message: "Data terbaru tersimpan",
      lastPulledAt: new Date().toISOString(),
    });
    return true;
  } catch (e) {
    setInfo({
      phase: "error",
      message: rpcError(e),
    });
    return false;
  } finally {
    syncing = false;
  }
}

export async function runDriveSync(): Promise<boolean> {
  return pushAllRemotes();
}

async function pullDriveBackup(): Promise<FleetBackup | null> {
  if (!isDriveConnected()) return null;
  try {
    return parseBackup(parseJsonPayload(await pullBackup(), "Cadangan Drive"));
  } catch {
    return null;
  }
}

async function pullServerBackup(): Promise<{
  backup: FleetBackup;
  savedBy: string | null;
  revision: number;
} | null> {
  try {
    const row = await pullFleetCloud();
    if (!row?.payload) return null;
    return {
      backup: parseBackup(parseJsonPayload(row.payload, "Cloud dinas")),
      savedBy: row.updatedByEmail,
      revision: row.revision,
    };
  } catch {
    return null;
  }
}

function pickNewest(candidates: { backup: FleetBackup; source: CloudSyncInfo["source"] }[]) {
  let best: { backup: FleetBackup; source: CloudSyncInfo["source"]; stamp: string } | null = null;
  for (const c of candidates) {
    const stamp = backupStamp(c.backup);
    const score = c.backup.usages?.length ?? 0;
    if (
      !best ||
      stamp > best.stamp ||
      (stamp === best.stamp && score > (best.backup.usages?.length ?? 0))
    ) {
      best = { ...c, stamp };
    }
  }
  return best;
}

export async function syncOnLaunch(opts?: { silent?: boolean }): Promise<CloudSyncInfo> {
  if (!opts?.silent) {
    setInfo({ phase: "pulling", message: "Mengambil data terakhir…" });
  }
  try {
    const local = useFleetStore.getState();
    const hereStamp = localStamp();
    const hereEmpty = (local.usages?.length ?? 0) === 0 && !(local.subsidies?.length ?? 0);

    const [drive, cloudWrap, serverUsages] = await Promise.all([
      pullDriveBackup(),
      pullServerBackup(),
      listServerUsages().catch(() => [] as import("@/types").UsageRecord[]),
    ]);
    const remote: { backup: FleetBackup; source: CloudSyncInfo["source"] }[] = [];
    if (drive) remote.push({ backup: drive, source: "drive" });
    if (cloudWrap) remote.push({ backup: cloudWrap.backup, source: "cloud" });

    const newest = pickNewest(remote);
    let uniqueLocal = false;
    if (newest) {
      const result = applyBackup(newest.backup, "merge");
      uniqueLocal = result.uniqueLocal;
    }
    const deletedUsageIds = useFleetStore.getState().deletedUsageIds ?? [];
    const deletedVehicleIds = useFleetStore.getState().deletedVehicleIds ?? [];
    if (serverUsages.length) {
      const cur = useFleetStore.getState().usages;
      const map = new Map(cur.map((u) => [u.id, u]));
      const delU = new Set(deletedUsageIds);
      const delV = new Set(deletedVehicleIds);
      for (const u of serverUsages) {
        if (delU.has(u.id) || delV.has(u.vehicleId)) continue;
        const prev = map.get(u.id);
        if (!prev) map.set(u.id, u);
        else {
          const ta = prev.updatedAt || prev.createdAt || "";
          const tb = u.updatedAt || u.createdAt || "";
          map.set(u.id, tb > ta ? u : prev);
        }
      }
      quietSetState({
        usages: ensureOfficialUsages(
          [...map.values()],
          deletedUsageIds,
          deletedVehicleIds,
          useFleetStore.getState().vehicles,
        ),
      });
    } else {
      const cur = useFleetStore.getState();
      quietSetState({
        usages: ensureOfficialUsages(
          cur.usages,
          cur.deletedUsageIds,
          cur.deletedVehicleIds,
          cur.vehicles,
        ),
      });
    }
    const afterStamp = localStamp();
    const shouldPush =
      adminCanPush &&
      (uniqueLocal || (hereStamp && newest && hereStamp >= backupStamp(newest.backup)) || (!newest && !!hereStamp));

    if (newest && (backupStamp(newest.backup) > hereStamp || uniqueLocal || hereEmpty)) {
      const after = useFleetStore.getState();
      setInfo({
        phase: "ok",
        message: uniqueLocal
          ? "Input perangkat ini digabung dengan cloud"
          : afterStamp >= backupStamp(newest.backup)
            ? "Data perangkat ini yang terbaru"
            : "Data terakhir dimuat",
        source: uniqueLocal || afterStamp >= backupStamp(newest.backup) ? "local" : newest.source,
        lastPulledAt: new Date().toISOString(),
        lastInputAt: lastInputIso(after.usages),
        inputCount: after.usages.length,
        savedBy: cloudWrap?.savedBy ?? null,
        revision: cloudWrap?.revision ?? null,
      });
      if (shouldPush) void pushAllRemotes();
      return info;
    }

    const after = useFleetStore.getState();
    setInfo({
      phase: "ok",
      message: remote.length ? "Data perangkat ini yang terbaru" : "Siap dipakai",
      source: "local",
      lastPulledAt: new Date().toISOString(),
      lastInputAt: lastInputIso(after.usages),
      inputCount: after.usages.length,
      savedBy: cloudWrap?.savedBy ?? null,
      revision: cloudWrap?.revision ?? null,
    });
    if (hereStamp) void pushAllRemotes();
    return info;
  } catch (e) {
    setInfo({ phase: "error", message: rpcError(e), source: "local" });
    return info;
  }
}

export function DriveAutoSync() {
  const hydrated = useFleetStore((s) => s.hydrated);
  const usages = useFleetStore((s) => s.usages);
  const sync = useCloudSyncInfo();
  const isAdmin = useIsAdmin();

  useEffect(() => {
    setSheetsAdminPush(isAdmin);
  }, [isAdmin]);

  useEffect(() => {
    if (!hydrated) return;
    if (startupDone) return;
    startupDone = true;
    ensurePinnedSheets();
    void syncOnLaunch()
      .then((res) => {
        if (res.inputCount > 0) {
          toast.success(res.message || "Data terakhir dimuat", {
            description: `${res.inputCount} catatan penginputan${
              res.lastInputAt
                ? ` · terakhir ${new Date(res.lastInputAt).toLocaleString("id-ID")}`
                : ""
            }`,
          });
        }
      })
      .catch((e) => {
        toast.error(rpcError(e));
      });
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const unsub = useFleetStore.subscribe((next, prev) => {
      if (
        next.activeYear === prev.activeYear &&
        next.yearBudgets === prev.yearBudgets &&
        next.vehicles === prev.vehicles &&
        next.usages === prev.usages &&
        next.subsidies === prev.subsidies &&
        next.groupAnggaran === prev.groupAnggaran &&
        next.unitAnggaran === prev.unitAnggaran &&
        next.totalAnggaran === prev.totalAnggaran &&
        next.deletedVehicleIds === prev.deletedVehicleIds &&
        next.deletedUsageIds === prev.deletedUsageIds &&
        next.financeBatches === prev.financeBatches
      ) {
        return;
      }
      setInfo({
        inputCount: next.usages.length,
        lastInputAt: lastInputIso(next.usages),
      });
      scheduleDriveSync();
    });
    const onVis = () => {
      if (document.visibilityState === "visible") {
        void syncOnLaunch({ silent: true }).catch(() => null);
      } else {
        scheduleDriveSync(200);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      unsub();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [hydrated]);

  if (!hydrated || sync.phase !== "pulling") return null;

  return (
    <div className="fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 mx-auto w-[min(92vw,28rem)] md:bottom-6">
      <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2.5 shadow-lg">
        <Loader2 className="size-4 animate-spin text-accent shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg">Menyinkronkan data terakhir</p>
          <p className="text-xs text-fg-muted truncate">
            Google Drive & cloud dinas · {usages.length} catatan di perangkat ini
          </p>
        </div>
      </div>
    </div>
  );
}

function useDriveState() {
  const [state, setState] = useState<DrivePersisted>(() => readDriveState());
  useEffect(() => subscribeDrive(() => setState(readDriveState())), []);
  return state;
}

export function DriveStatusChip() {
  const state = useDriveState();
  const workspace = useWorkspaceAuth();
  const sync = useCloudSyncInfo();
  const persistOk = useFleetStore((s) => s.persistOk);
  const connected = workspace.connected || isDriveConnected(state);
  return (
    <a
      href="/rekap#workspace"
      className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg"
      title={
        workspace.connected
          ? `Google Drive & Sheets terhubung (${workspace.meta.email || "Akun Google"})`
          : sync.message || "Status sinkron"
      }
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          !persistOk
            ? "bg-danger"
            : sync.phase === "pulling"
              ? "bg-accent animate-pulse"
              : workspace.connected
                ? "bg-success"
                : sync.phase === "error" || state.lastError
                  ? "bg-danger"
                  : connected
                    ? "bg-success"
                    : "bg-fg-subtle",
        )}
      />
      {!persistOk
        ? "Gagal menyimpan"
        : workspace.connected
          ? "Drive & Sheets aktif"
          : sync.phase === "pulling"
            ? "Sinkron…"
            : connected
              ? "Tersimpan"
              : "Tersimpan lokal"}
    </a>
  );
}

export function DriveStatusBanner() {
  const state = useDriveState();
  const workspace = useWorkspaceAuth();
  const sync = useCloudSyncInfo();
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-success/30 bg-success/10 px-3 py-2 text-sm">
      <span className="text-fg">
        {workspace.connected
          ? `Google Drive & Sheets aktif (${workspace.meta.email || "Akun Google"}) — dokumentasi auto-tersimpan`
          : `Terhubung otomatis ke ${PINNED_SHEETS_LABEL}`}
        {sync.savedBy ? ` · terakhir oleh ${sync.savedBy}` : ""}
        {state.lastSyncAt || sync.lastPulledAt
          ? ` · ${new Date(state.lastSyncAt || sync.lastPulledAt || "").toLocaleString("id-ID")}`
          : ""}
      </span>
      <a href="/rekap#workspace" className="text-xs font-medium text-accent hover:underline">
        Kelola Drive & Sheets
      </a>
    </div>
  );
}

function OfficialGoogleSignInButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className="gsi-material-button"
      onClick={onClick}
      disabled={disabled}
    >
      <div className="gsi-material-button-state" />
      <div className="gsi-material-button-content-wrapper">
        <div className="gsi-material-button-icon">
          <svg
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            style={{ display: "block" }}
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
            <path fill="none" d="M0 0h48v48H0z" />
          </svg>
        </div>
        <span className="gsi-material-button-contents">Sign in with Google</span>
        <span style={{ display: "none" }}>Sign in with Google</span>
      </div>
    </button>
  );
}

function buildArchive2026AndActiveTabs(mode: "archive2026" | "activeOnly", activeYear: number): {
  tabs: SpreadsheetTabPayload[];
  summaryLines: string[];
} {
  const rep2026 = getYearBudgetReport(2026);
  const rep2027 = getYearBudgetReport(2027);
  const repActive = activeYear === 2026 ? rep2026 : activeYear === 2027 ? rep2027 : getYearBudgetReport(activeYear);

  const ringkasanRows: (string | number)[][] = [
    ["Sesi Tahun Anggaran", "Total Unit", "Total Pagu (Rp)", "Total Terpakai (Rp)", "Sisa Anggaran (Rp)", "Realisasi (%)", "Catatan"],
    [
      "TA 2026 (Arsip)",
      rep2026.stats.totalKendaraan,
      rep2026.stats.totalAnggaran,
      rep2026.stats.totalTerpakai,
      rep2026.stats.totalSisa,
      `${rep2026.stats.progress}%`,
      `${rep2026.usages.length} catatan historis 2026`,
    ],
    [
      "TA 2027 (Sesi Baru)",
      rep2027.stats.totalKendaraan,
      rep2027.stats.totalAnggaran,
      rep2027.stats.totalTerpakai,
      rep2027.stats.totalSisa,
      `${rep2027.stats.progress}%`,
      rep2027.stats.totalAnggaran === 0
        ? "Anggaran 2027 masih kosong (Rp 0) · riwayat & pajak tetap tersimpan"
        : `${rep2027.usages.length} catatan TA 2027`,
    ],
  ];

  if (mode === "archive2026") {
    const tabs: SpreadsheetTabPayload[] = [
      { title: "Ringkasan TA", rows: ringkasanRows },
      { title: "Arsip 2026 - Kendaraan", rows: buildVehicleSheetRows(2026, rep2026.vehicles) },
      { title: "Arsip 2026 - Riwayat", rows: buildUsageSheetRows(rep2026.vehicles, rep2026.usages, 2026) },
      { title: "Arsip 2026 - Pajak & STNK", rows: buildPajakStnkSheetRows(2026, rep2026.vehicles) },
      { title: "TA 2027 - Kendaraan", rows: buildVehicleSheetRows(2027, rep2027.vehicles) },
      { title: "TA 2027 - Riwayat", rows: buildUsageSheetRows(rep2027.vehicles, rep2027.usages, 2027) },
    ];
    return {
      tabs,
      summaryLines: [
        `• Ringkasan TA (2026 & 2027)`,
        `• Arsip 2026 - Kendaraan (${rep2026.vehicles.length} unit, Pagu ${formatRp(rep2026.stats.totalAnggaran)})`,
        `• Arsip 2026 - Riwayat (${rep2026.usages.length} nota & link Drive dokumentasi)`,
        `• Arsip 2026 - Pajak & STNK (${rep2026.vehicles.length} unit)`,
        `• TA 2027 - Kendaraan & TA 2027 - Riwayat (${rep2027.usages.length} catatan)`,
      ],
    };
  }

  const prefix = activeYear === 2026 ? "Arsip 2026" : `TA ${activeYear}`;
  const tabs: SpreadsheetTabPayload[] = [
    { title: "Ringkasan TA", rows: ringkasanRows },
    { title: `${prefix} - Kendaraan`, rows: buildVehicleSheetRows(activeYear, repActive.vehicles) },
    { title: `${prefix} - Riwayat`, rows: buildUsageSheetRows(repActive.vehicles, repActive.usages, activeYear) },
    { title: `${prefix} - Pajak & STNK`, rows: buildPajakStnkSheetRows(activeYear, repActive.vehicles) },
  ];
  return {
    tabs,
    summaryLines: [
      `• Ringkasan TA`,
      `• ${prefix} - Kendaraan (${repActive.vehicles.length} unit)`,
      `• ${prefix} - Riwayat (${repActive.usages.length} catatan)`,
      `• ${prefix} - Pajak & STNK (${repActive.vehicles.length} unit)`,
    ],
  };
}

export function GoogleWorkspaceCard() {
  const workspace = useWorkspaceAuth();
  const activeYear = useFleetStore((s) => s.activeYear);
  const usages = useFleetStore((s) => s.usages);
  const vehicles = useFleetStore((s) => s.vehicles);
  const updateUsage = useFleetStore((s) => s.updateUsage);
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmKind, setConfirmKind] = useState<"archive2026" | "activeOnly" | "uploadDocs" | null>(
    null,
  );

  const attachmentStats = useMemo(() => {
    let total = 0;
    let synced = 0;
    for (const u of usages) {
      for (const a of u.attachments ?? []) {
        total += 1;
        if (a.driveFileId && a.driveWebViewLink) synced += 1;
      }
    }
    return { total, synced, pending: total - synced };
  }, [usages]);

  async function handleGoogleSignIn() {
    setBusy("signin");
    try {
      const res = await googleWorkspaceSignIn();
      toast.success("Google Drive & Google Sheets terhubung", {
        description: res.user.email || "Akun Google siap digunakan",
      });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal masuk dengan Google");
    } finally {
      setBusy(null);
    }
  }

  async function handleGoogleSignOut() {
    setBusy("signout");
    try {
      await googleWorkspaceSignOut();
      toast.success("Koneksi akun Google diputuskan");
    } finally {
      setBusy(null);
    }
  }

  async function runConfirmAction() {
    const kind = confirmKind;
    if (!kind) return;
    setConfirmKind(null);

    if (kind === "archive2026" || kind === "activeOnly") {
      setBusy(kind);
      try {
        const { tabs } = buildArchive2026AndActiveTabs(kind, activeYear);
        const result = await writeTabsToWorkspaceSpreadsheet(tabs, {
          markArchive2026: kind === "archive2026",
        });
        toast.success(
          kind === "archive2026"
            ? "Data TA 2026 berhasil ditarik ke Google Sheets sebagai Arsip 2026"
            : `Data TA ${activeYear} berhasil disimpan ke Google Sheets`,
          {
            description: `${result.title} · ${result.updatedTabs.length} tab diperbarui`,
          },
        );
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Gagal menulis ke Google Sheets");
      } finally {
        setBusy(null);
      }
      return;
    }

    if (kind === "uploadDocs") {
      setBusy("uploadDocs");
      try {
        const vehMap = new Map(vehicles.map((v) => [v.id, v]));
        let totalUploaded = 0;
        let totalFailed = 0;
        for (const u of usages) {
          const pending = (u.attachments ?? []).filter(
            (a) => !a.driveFileId || !a.driveWebViewLink,
          );
          if (pending.length === 0) continue;
          const veh = vehMap.get(u.vehicleId);
          const res = await uploadAttachmentsListToDrive(u.attachments ?? [], {
            year: usageDateYear(u.tanggal),
            plat: veh?.plat,
            tanggal: u.tanggal,
            nomorNota: u.nomorNota,
          });
          if (res.uploadedCount > 0) {
            updateUsage(u.id, { attachments: res.files });
          }
          totalUploaded += res.uploadedCount;
          totalFailed += res.failedCount;
        }
        if (totalFailed > 0) {
          toast.warning(`Terunggah ${totalUploaded} file, ${totalFailed} gagal`);
        } else {
          toast.success(`${totalUploaded} dokumentasi tersimpan di Google Drive`, {
            description: `Folder ${DRIVE_ROOT_FOLDER_NAME}/Dokumentasi TA ...`,
          });
        }
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Gagal unggah dokumentasi ke Drive");
      } finally {
        setBusy(null);
      }
    }
  }

  const previewArchive = useMemo(
    () =>
      confirmKind === "archive2026" || confirmKind === "activeOnly"
        ? buildArchive2026AndActiveTabs(confirmKind, activeYear)
        : null,
    [confirmKind, activeYear],
  );

  return (
    <Card id="workspace" className="border-accent/35 bg-accent-soft/25 scroll-mt-20">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-accent text-accent-fg">
              <FileSpreadsheet className="size-5" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-base sm:text-lg">
                Google Drive &amp; Google Sheets Pribadi
              </CardTitle>
              <CardDescription className="mt-1">
                Dokumentasi nota/SPK/foto &amp; bukti pajak otomatis disimpan di folder Google
                Drive, dan data kendaraan serta riwayat disinkronkan ke Google Sheets Anda.
              </CardDescription>
            </div>
          </div>
          {workspace.connected && (
            <Button
              variant="ghost"
              size="sm"
              disabled={busy !== null}
              onClick={() => void handleGoogleSignOut()}
            >
              <LogOut className="size-3.5" />
              Ganti akun
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {!workspace.connected ? (
          <div className="flex flex-col items-start gap-3 rounded-[var(--radius-sm)] border border-border bg-bg-elevated p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-fg">
                Belum terhubung ke Google Drive &amp; Google Sheets
              </p>
              <p className="text-xs text-fg-muted">
                Masuk dengan akun Google Anda agar setiap unggah dokumentasi otomatis masuk Drive
                dan Anda bisa menarik arsip TA 2026 ke Google Sheets.
              </p>
            </div>
            <OfficialGoogleSignInButton
              onClick={() => void handleGoogleSignIn()}
              disabled={busy === "signin"}
            />
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-success/30 bg-bg-elevated px-3 py-2.5 text-sm">
              <div className="flex items-center gap-2 min-w-0">
                <Cloud className="size-4 shrink-0 text-success" />
                <div className="min-w-0">
                  <p className="font-medium text-fg truncate">
                    Terhubung: {workspace.meta.email || "Akun Google"}
                  </p>
                  <p className="text-xs text-fg-muted">
                    Folder Drive: <span className="font-medium">{DRIVE_ROOT_FOLDER_NAME}</span> ·{" "}
                    {attachmentStats.synced}/{attachmentStats.total} dokumentasi tersimpan di Drive
                    {workspace.meta.lastArchive2026At
                      ? ` · Arsip 2026 terakhir ${new Date(workspace.meta.lastArchive2026At).toLocaleString("id-ID")}`
                      : ""}
                  </p>
                </div>
              </div>
              {workspace.meta.spreadsheetUrl && (
                <a
                  href={workspace.meta.spreadsheetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-border px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-bg-subtle"
                >
                  Buka Google Sheet
                  <ExternalLink className="size-3" />
                </a>
              )}
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <Button
                variant="accent"
                className="h-auto min-h-11 py-2 text-left justify-start"
                disabled={busy !== null}
                onClick={() => setConfirmKind("archive2026")}
              >
                {busy === "archive2026" ? (
                  <Loader2 className="size-4 shrink-0 animate-spin" />
                ) : (
                  <Archive className="size-4 shrink-0" />
                )}
                <span>Tarik Arsip 2026 ke Sheets</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto min-h-11 py-2 text-left justify-start"
                disabled={busy !== null}
                onClick={() => setConfirmKind("activeOnly")}
              >
                {busy === "activeOnly" ? (
                  <Loader2 className="size-4 shrink-0 animate-spin" />
                ) : (
                  <RefreshCw className="size-4 shrink-0" />
                )}
                <span>Simpan Sesi TA {activeYear} ke Sheets</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto min-h-11 py-2 text-left justify-start"
                disabled={busy !== null || attachmentStats.pending === 0}
                onClick={() => setConfirmKind("uploadDocs")}
              >
                {busy === "uploadDocs" ? (
                  <Loader2 className="size-4 shrink-0 animate-spin" />
                ) : (
                  <FolderOpen className="size-4 shrink-0" />
                )}
                <span>
                  Unggah Dokumentasi ke Drive
                  {attachmentStats.pending > 0 ? ` (${attachmentStats.pending})` : " (Semua tersimpan)"}
                </span>
              </Button>
            </div>
          </div>
        )}
      </CardContent>

      <Dialog open={confirmKind !== null} onOpenChange={(v) => !v && setConfirmKind(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {confirmKind === "archive2026"
                ? "Tarik & Arsipkan Data 2026 ke Google Sheets?"
                : confirmKind === "activeOnly"
                  ? `Simpan Data TA ${activeYear} ke Google Sheets?`
                  : "Unggah Semua Dokumentasi ke Google Drive?"}
            </DialogTitle>
            <DialogDescription>
              {confirmKind === "uploadDocs"
                ? `${attachmentStats.pending} file dokumentasi lokal akan diunggah ke folder Google Drive "${DRIVE_ROOT_FOLDER_NAME}/Dokumentasi TA ..." dan tautannya ditautkan ke riwayat.`
                : `Data di spreadsheet Google "${WORKSPACE_SPREADSHEET_TITLE}" akan diperbarui pada tab berikut:`}
            </DialogDescription>
          </DialogHeader>
          {previewArchive && (
            <div className="rounded-[var(--radius-sm)] border border-border bg-bg-subtle p-3 text-xs space-y-1">
              {previewArchive.summaryLines.map((line) => (
                <p key={line} className="text-fg">
                  {line}
                </p>
              ))}
              <p className="pt-1 text-fg-muted">
                Tab dengan nama tersebut di Google Sheets Anda akan diperbarui dengan data terbaru.
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmKind(null)}>
              Batal
            </Button>
            <Button variant="accent" onClick={() => void runConfirmAction()}>
              Lanjutkan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

export function DriveBackupCard() {
  const state = useDriveState();
  const restoreFromBackup = useFleetStore((s) => s.restoreFromBackup);
  const [busy, setBusy] = useState<string | null>(null);
  const [restoreConfirmBackup, setRestoreConfirmBackup] = useState<FleetBackup | null>(null);
  const isAdmin = useIsAdmin();

  useEffect(() => {
    ensurePinnedSheets();
  }, []);

  async function handleSyncNow() {
    if (!isAdmin) {
      toast.error("Hanya admin yang boleh sinkron ke Sheets");
      return;
    }
    setBusy("sync");
    try {
      setSheetsAdminPush(true);
      ensurePinnedSheets();
      await syncOnLaunch();
      await pushAllRemotes();
      toast.success("Sudah tersinkron ke Sheets resmi");
    } catch (e) {
      toast.error(rpcError(e));
    } finally {
      setBusy(null);
    }
  }

  async function handleRestore() {
    if (!isAdmin) {
      toast.error("Hanya admin yang boleh memulihkan data");
      return;
    }
    setBusy("restore");
    try {
      ensurePinnedSheets();
      const backup = parseBackup(parseJsonPayload(await pullBackup(), "Sheets resmi"));
      setRestoreConfirmBackup(backup);
    } catch (e) {
      toast.error(rpcError(e));
    } finally {
      setBusy(null);
    }
  }

  function confirmRestore() {
    const backup = restoreConfirmBackup;
    if (!backup) return;
    setRestoreConfirmBackup(null);
    restoreFromBackup({
      activeYear: backup.activeYear ?? backup.tahunAnggaran,
      yearBudgets: backup.yearBudgets,
      vehicles: backup.vehicles,
      usages: backup.usages,
      totalAnggaran: backup.totalAnggaran,
      groupAnggaran: backup.groupAnggaran,
      unitAnggaran: backup.unitAnggaran,
      subsidies: backup.subsidies,
      lastChangedAt: backup.exportedAt,
      deletedVehicleIds: backup.deletedVehicleIds,
      deletedVehiclePlats: backup.deletedVehiclePlats,
      deletedUsageIds: backup.deletedUsageIds,
      financeBatches: backup.financeBatches,
      deletedFinanceBatchIds: backup.deletedFinanceBatchIds,
    });
    toast.success("Data dipulihkan dari Sheets resmi");
  }

  return (
    <div className="space-y-4">
      <GoogleWorkspaceCard />

      <Card id="drive" className="border-border bg-bg-elevated scroll-mt-20">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-bg-subtle text-fg">
              <CloudUpload className="size-5" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-base sm:text-lg">Cadangan Sheets Dinas (Apps Script)</CardTitle>
              <CardDescription className="mt-1">
                Semua akun otomatis terhubung ke cadangan cloud dinas. Hanya admin yang boleh
                mengirim/ubah data cadangan ini.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-bg-subtle/40 px-3 py-2.5">
            {state.lastError ? (
              <CloudOff className="size-4 text-danger shrink-0" />
            ) : (
              <CheckCircle2 className="size-4 text-success shrink-0" />
            )}
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium text-fg">{PINNED_SHEETS_LABEL}</p>
              <p className="text-xs text-fg-muted break-all">{PINNED_SHEETS_URL}</p>
              {state.lastSyncAt && (
                <p className="text-xs text-fg-muted">
                  terakhir {new Date(state.lastSyncAt).toLocaleString("id-ID")}
                </p>
              )}
              {state.lastError && <p className="text-xs text-danger mt-0.5">{state.lastError}</p>}
            </div>
          </div>

          {isAdmin ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <Button
                variant="outline"
                className="h-11"
                disabled={busy !== null}
                onClick={() => void handleSyncNow()}
              >
                {busy === "sync" ? <Loader2 className="size-4 animate-spin" /> : <RefreshCw className="size-4" />}
                Kirim ke Sheets Dinas
              </Button>
              <Button
                variant="outline"
                className="h-11"
                disabled={busy !== null}
                onClick={() => void handleRestore()}
              >
                {busy === "restore" ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
                Pulihkan dari Sheets Dinas
              </Button>
            </div>
          ) : (
            <p className="text-sm text-fg-muted">
              Anda hanya bisa melihat. Perubahan ke Sheets cadangan dilakukan oleh admin.
            </p>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={restoreConfirmBackup !== null}
        onOpenChange={(v) => !v && setRestoreConfirmBackup(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Pulihkan dari Sheets resmi?</DialogTitle>
            <DialogDescription>
              Data di perangkat ini akan diganti dengan cadangan ({restoreConfirmBackup?.vehicles.length ?? 0}{" "}
              kendaraan · {restoreConfirmBackup?.usages.length ?? 0} riwayat).
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRestoreConfirmBackup(null)}>
              Batal
            </Button>
            <Button variant="accent" onClick={confirmRestore}>
              Pulihkan sekarang
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
