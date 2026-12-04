import { useEffect, useState } from "react";
import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type Auth,
  type User,
} from "firebase/auth";
import firebaseConfig from "../../firebase-applet-config.json";
import { usageDateYear } from "@/lib/anggaran-year";
import { isPajakSudahBayar, isStnkSudahBayar } from "@/lib/tax";
import { ATTACHMENT_KIND_LABELS, type UsageAttachment } from "@/lib/workflow";
import { getServiceKind, SERVICE_KIND_LABELS } from "@/lib/service";
import { CATEGORY_LABELS, STATUS_LABELS, type UsageRecord, type VehicleWithStats } from "@/types";

export const WORKSPACE_SCOPES = [
  "https://www.googleapis.com/auth/drive.file",
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/userinfo.email",
] as const;

export const DRIVE_ROOT_FOLDER_NAME = "PK Dishub Banten";
export const WORKSPACE_SPREADSHEET_TITLE = "PK Dishub Banten — Data & Arsip";

const WORKSPACE_META_KEY = "pk-dishub-workspace-meta-v1";

export type WorkspaceMeta = {
  email: string;
  rootFolderId: string;
  docFolderByYear: Record<string, string>;
  spreadsheetId: string;
  spreadsheetUrl: string;
  spreadsheetTitle: string;
  lastDriveDocSyncAt: string | null;
  lastSheetSyncAt: string | null;
  lastArchive2026At: string | null;
};

const EMPTY_META: WorkspaceMeta = {
  email: "",
  rootFolderId: "",
  docFolderByYear: {},
  spreadsheetId: "",
  spreadsheetUrl: "",
  spreadsheetTitle: WORKSPACE_SPREADSHEET_TITLE,
  lastDriveDocSyncAt: null,
  lastSheetSyncAt: null,
  lastArchive2026At: null,
};

let cachedAccessToken: string | null = null;
let cachedUser: User | null = null;
let needsAuthState = true;
let isSigningIn = false;
let authListenerStarted = false;

const listeners = new Set<() => void>();

function notifyWorkspace() {
  listeners.forEach((fn) => fn());
}

export function subscribeWorkspace(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function readWorkspaceMeta(): WorkspaceMeta {
  if (typeof window === "undefined") return EMPTY_META;
  try {
    const raw = localStorage.getItem(WORKSPACE_META_KEY);
    if (!raw) return EMPTY_META;
    const parsed = JSON.parse(raw) as Partial<WorkspaceMeta>;
    return {
      ...EMPTY_META,
      ...parsed,
      docFolderByYear: parsed.docFolderByYear ?? {},
    };
  } catch {
    return EMPTY_META;
  }
}

export function writeWorkspaceMeta(partial: Partial<WorkspaceMeta>): WorkspaceMeta {
  const prev = readWorkspaceMeta();
  const next: WorkspaceMeta = {
    ...prev,
    ...partial,
    docFolderByYear: {
      ...prev.docFolderByYear,
      ...(partial.docFolderByYear ?? {}),
    },
  };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(WORKSPACE_META_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }
  notifyWorkspace();
  return next;
}

function getFirebaseAppInstance(): FirebaseApp {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

function getFirebaseAuthInstance(): Auth {
  return getAuth(getFirebaseAppInstance());
}

function createGoogleProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  for (const scope of WORKSPACE_SCOPES) {
    provider.addScope(scope);
  }
  provider.setCustomParameters({
    prompt: "consent select_account",
    include_granted_scopes: "true",
  });
  return provider;
}

export function initWorkspaceAuth(): () => void {
  if (typeof window === "undefined") return () => {};
  const auth = getFirebaseAuthInstance();
  if (!authListenerStarted) {
    authListenerStarted = true;
    onAuthStateChanged(auth, (user) => {
      cachedUser = user;
      if (user) {
        if (cachedAccessToken) {
          needsAuthState = false;
        } else if (!isSigningIn) {
          cachedAccessToken = null;
          needsAuthState = true;
        }
      } else {
        cachedAccessToken = null;
        needsAuthState = true;
      }
      notifyWorkspace();
    });
  }
  return () => {};
}

export async function googleWorkspaceSignIn(): Promise<{ user: User; accessToken: string }> {
  const auth = getFirebaseAuthInstance();
  const provider = createGoogleProvider();
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error("Token akses Google Drive & Sheets tidak diterima. Coba ulangi izin Google.");
    }
    cachedAccessToken = credential.accessToken;
    cachedUser = result.user;
    needsAuthState = false;
    if (result.user.email) {
      writeWorkspaceMeta({ email: result.user.email });
    }
    notifyWorkspace();
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function googleWorkspaceSignOut(): Promise<void> {
  if (typeof window === "undefined") return;
  const auth = getFirebaseAuthInstance();
  await auth.signOut();
  cachedAccessToken = null;
  cachedUser = null;
  needsAuthState = true;
  notifyWorkspace();
}

export function getWorkspaceAccessToken(): string | null {
  return cachedAccessToken;
}

export function isWorkspaceConnected(): boolean {
  return Boolean(cachedAccessToken && !needsAuthState);
}

export function useWorkspaceAuth() {
  const [snap, setSnap] = useState(() => ({
    user: cachedUser,
    token: cachedAccessToken,
    needsAuth: needsAuthState || !cachedAccessToken,
    connected: Boolean(cachedAccessToken && !needsAuthState),
    meta: readWorkspaceMeta(),
  }));

  useEffect(() => {
    initWorkspaceAuth();
    const refresh = () => {
      setSnap({
        user: cachedUser,
        token: cachedAccessToken,
        needsAuth: needsAuthState || !cachedAccessToken,
        connected: Boolean(cachedAccessToken && !needsAuthState),
        meta: readWorkspaceMeta(),
      });
    };
    refresh();
    return subscribeWorkspace(refresh);
  }, []);

  return snap;
}

async function googleFetch(url: string, init: RequestInit = {}): Promise<Response> {
  if (!cachedAccessToken) {
    needsAuthState = true;
    notifyWorkspace();
    throw new Error("Silakan klik Sign in with Google terlebih dahulu untuk menghubungkan Drive & Sheets.");
  }
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${cachedAccessToken}`);
  const res = await fetch(url, { ...init, headers });
  if (res.status === 401) {
    cachedAccessToken = null;
    needsAuthState = true;
    notifyWorkspace();
    throw new Error("Sesi Google Drive & Sheets berakhir. Klik Sign in with Google lagi.");
  }
  return res;
}

async function googleJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await googleFetch(url, init);
  if (!res.ok) {
    const raw = await res.text().catch(() => "");
    let parsedMsg = "";
    try {
      const parsed = JSON.parse(raw) as { error?: { message?: string } };
      parsedMsg = parsed.error?.message ?? "";
    } catch {
      parsedMsg = raw.slice(0, 220);
    }
    throw new Error(parsedMsg || `Google API error ${res.status}`);
  }
  if (res.status === 204) return {} as T;
  return (await res.json()) as T;
}

function escapeDriveQuery(val: string): string {
  return val.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

async function findDriveItem(query: string): Promise<{ id: string; name: string; webViewLink?: string } | null> {
  const q = encodeURIComponent(query);
  const data = await googleJson<{ files?: { id: string; name: string; webViewLink?: string }[] }>(
    `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,webViewLink)&pageSize=1&spaces=drive`,
  );
  return data.files?.[0] ?? null;
}

export async function findOrCreateDriveFolder(name: string, parentId?: string): Promise<string> {
  const parentClause = parentId ? ` and '${escapeDriveQuery(parentId)}' in parents` : "";
  const existing = await findDriveItem(
    `name='${escapeDriveQuery(name)}' and mimeType='application/vnd.google-apps.folder'${parentClause} and trashed=false`,
  );
  if (existing?.id) return existing.id;

  const created = await googleJson<{ id: string }>("https://www.googleapis.com/drive/v3/files", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      mimeType: "application/vnd.google-apps.folder",
      ...(parentId ? { parents: [parentId] } : {}),
    }),
  });
  return created.id;
}

export async function ensureDocumentationFolder(year: number): Promise<{
  rootId: string;
  folderId: string;
  folderName: string;
}> {
  const meta = readWorkspaceMeta();
  let rootId = meta.rootFolderId;
  if (!rootId) {
    rootId = await findOrCreateDriveFolder(DRIVE_ROOT_FOLDER_NAME);
  }
  const yearKey = String(year);
  const folderName = `Dokumentasi TA ${year}`;
  let folderId = meta.docFolderByYear[yearKey];
  if (!folderId) {
    folderId = await findOrCreateDriveFolder(folderName, rootId);
  }
  writeWorkspaceMeta({
    rootFolderId: rootId,
    docFolderByYear: { [yearKey]: folderId },
  });
  return { rootId, folderId, folderName };
}

function sanitizeFilenamePart(val: string): string {
  return val
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

async function dataUrlToBlob(dataUrl: string, fallbackMime: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  if (blob.type) return blob;
  return new Blob([blob], { type: fallbackMime || "application/octet-stream" });
}

export async function uploadAttachmentToDrive(
  att: UsageAttachment,
  opts: { year: number; plat?: string; tanggal?: string; nomorNota?: string },
): Promise<UsageAttachment> {
  if (att.driveFileId && att.driveWebViewLink) {
    return att;
  }
  const { folderId, folderName } = await ensureDocumentationFolder(opts.year);
  const blob = await dataUrlToBlob(att.dataUrl, att.mime);
  const platPart = opts.plat ? sanitizeFilenamePart(opts.plat) : "UNIT";
  const datePart = opts.tanggal ? sanitizeFilenamePart(opts.tanggal.slice(0, 10)) : new Date().toISOString().slice(0, 10);
  const notaPart = opts.nomorNota ? sanitizeFilenamePart(opts.nomorNota) : "";
  const kindPart = ATTACHMENT_KIND_LABELS[att.kind] || att.kind;
  const origName = sanitizeFilenamePart(att.name) || `${att.id}.jpg`;
  const driveFileName = [platPart, datePart, notaPart, kindPart, origName].filter(Boolean).join("_");

  const metadata = {
    name: driveFileName,
    parents: [folderId],
    description: `Dokumentasi ${kindPart} ${opts.plat ?? ""} (${opts.tanggal ?? ""})`,
  };
  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("file", blob, driveFileName);

  const uploaded = await googleJson<{ id: string; name: string; webViewLink?: string }>(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink",
    {
      method: "POST",
      body: form,
    },
  );

  const syncedAt = new Date().toISOString();
  writeWorkspaceMeta({ lastDriveDocSyncAt: syncedAt });

  return {
    ...att,
    driveFileId: uploaded.id,
    driveWebViewLink: uploaded.webViewLink || `https://drive.google.com/file/d/${uploaded.id}/view`,
    driveFolderName: folderName,
    driveSyncedAt: syncedAt,
  };
}

export async function uploadAttachmentsListToDrive(
  files: UsageAttachment[],
  opts: { year: number; plat?: string; tanggal?: string; nomorNota?: string },
): Promise<{ files: UsageAttachment[]; uploadedCount: number; failedCount: number }> {
  const next: UsageAttachment[] = [];
  let uploadedCount = 0;
  let failedCount = 0;

  for (const att of files) {
    if (att.driveFileId && att.driveWebViewLink) {
      next.push(att);
      continue;
    }
    try {
      const updated = await uploadAttachmentToDrive(att, opts);
      next.push(updated);
      uploadedCount += 1;
    } catch {
      next.push(att);
      failedCount += 1;
    }
  }
  return { files: next, uploadedCount, failedCount };
}

export async function uploadJsonSnapshotToDrive(filename: string, jsonText: string): Promise<string> {
  const { rootId } = await ensureDocumentationFolder(2026);
  const existing = await findDriveItem(
    `name='${escapeDriveQuery(filename)}' and '${escapeDriveQuery(rootId)}' in parents and trashed=false`,
  );
  if (existing?.id) {
    await googleJson<{ id: string }>(
      `https://www.googleapis.com/upload/drive/v3/files/${existing.id}?uploadType=media`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json; charset=UTF-8" },
        body: jsonText,
      },
    );
    return existing.id;
  }

  const form = new FormData();
  form.append(
    "metadata",
    new Blob(
      [JSON.stringify({ name: filename, parents: [rootId], mimeType: "application/json" })],
      { type: "application/json" },
    ),
  );
  form.append("file", new Blob([jsonText], { type: "application/json" }), filename);
  const created = await googleJson<{ id: string }>(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id",
    {
      method: "POST",
      body: form,
    },
  );
  return created.id;
}

export type SpreadsheetTabPayload = {
  title: string;
  rows: (string | number)[][];
};

type SheetMetadataResponse = {
  spreadsheetId: string;
  spreadsheetUrl?: string;
  properties?: { title?: string };
  sheets?: { properties?: { sheetId?: number; title?: string } }[];
};

export async function inspectSpreadsheet(spreadsheetId: string): Promise<{
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
  sheets: { sheetId: number; title: string }[];
}> {
  const data = await googleJson<SheetMetadataResponse>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets(properties(sheetId,title))`,
  );
  return {
    spreadsheetId: data.spreadsheetId,
    spreadsheetUrl:
      data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}/edit`,
    title: data.properties?.title || WORKSPACE_SPREADSHEET_TITLE,
    sheets: (data.sheets ?? [])
      .map((s) => ({
        sheetId: s.properties?.sheetId ?? 0,
        title: s.properties?.title ?? "",
      }))
      .filter((s) => Boolean(s.title)),
  };
}

export async function ensureWorkspaceSpreadsheet(
  customTitle = WORKSPACE_SPREADSHEET_TITLE,
): Promise<{
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
  sheets: { sheetId: number; title: string }[];
}> {
  const meta = readWorkspaceMeta();
  if (meta.spreadsheetId) {
    try {
      const info = await inspectSpreadsheet(meta.spreadsheetId);
      writeWorkspaceMeta({
        spreadsheetId: info.spreadsheetId,
        spreadsheetUrl: info.spreadsheetUrl,
        spreadsheetTitle: info.title,
      });
      return info;
    } catch {
      /* Recreate or search below if inaccessible */
    }
  }

  const existing = await findDriveItem(
    `name='${escapeDriveQuery(customTitle)}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`,
  );
  if (existing?.id) {
    const info = await inspectSpreadsheet(existing.id);
    writeWorkspaceMeta({
      spreadsheetId: info.spreadsheetId,
      spreadsheetUrl: info.spreadsheetUrl,
      spreadsheetTitle: info.title,
    });
    return info;
  }

  const created = await googleJson<SheetMetadataResponse>(
    "https://sheets.googleapis.com/v4/spreadsheets",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        properties: { title: customTitle, locale: "id_ID" },
        sheets: [
          { properties: { title: "Ringkasan TA" } },
          { properties: { title: "Arsip 2026 - Kendaraan" } },
          { properties: { title: "Arsip 2026 - Riwayat" } },
          { properties: { title: "Arsip 2026 - Pajak & STNK" } },
          { properties: { title: "TA 2027 - Kendaraan" } },
          { properties: { title: "TA 2027 - Riwayat" } },
        ],
      }),
    },
  );

  // Move spreadsheet into "PK Dishub Banten" Drive folder for neat organization
  try {
    const { rootId } = await ensureDocumentationFolder(2026);
    await googleJson(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(created.spreadsheetId)}?addParents=${encodeURIComponent(rootId)}&fields=id`,
      { method: "PATCH" },
    );
  } catch {
    /* Optional folder move */
  }

  const info = {
    spreadsheetId: created.spreadsheetId,
    spreadsheetUrl:
      created.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${created.spreadsheetId}/edit`,
    title: created.properties?.title || customTitle,
    sheets: (created.sheets ?? [])
      .map((s) => ({
        sheetId: s.properties?.sheetId ?? 0,
        title: s.properties?.title ?? "",
      }))
      .filter((s) => Boolean(s.title)),
  };

  writeWorkspaceMeta({
    spreadsheetId: info.spreadsheetId,
    spreadsheetUrl: info.spreadsheetUrl,
    spreadsheetTitle: info.title,
  });
  return info;
}

function quoteSheetName(name: string): string {
  return `'${name.replace(/'/g, "''")}'`;
}

export async function writeTabsToWorkspaceSpreadsheet(
  tabs: SpreadsheetTabPayload[],
  opts?: { markArchive2026?: boolean },
): Promise<{ spreadsheetId: string; spreadsheetUrl: string; title: string; updatedTabs: string[] }> {
  const info = await ensureWorkspaceSpreadsheet();
  const existingTitles = new Map(info.sheets.map((s) => [s.title, s.sheetId]));
  const missingTabs = tabs.filter((t) => !existingTitles.has(t.title));

  if (missingTabs.length > 0) {
    const addRes = await googleJson<{
      replies?: { addSheet?: { properties?: { sheetId?: number; title?: string } } }[];
    }>(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(info.spreadsheetId)}:batchUpdate`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requests: missingTabs.map((t) => ({
            addSheet: { properties: { title: t.title } },
          })),
        }),
      },
    );
    for (const r of addRes.replies ?? []) {
      const p = r.addSheet?.properties;
      if (p?.title && typeof p.sheetId === "number") {
        existingTitles.set(p.title, p.sheetId);
      }
    }
  }

  for (const tab of tabs) {
    const rangeAll = `${quoteSheetName(tab.title)}!A:Z`;
    await googleJson(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(info.spreadsheetId)}/values/${encodeURIComponent(rangeAll)}:clear`,
      { method: "POST" },
    );

    if (tab.rows.length > 0) {
      const writeRange = `${quoteSheetName(tab.title)}!A1`;
      await googleJson(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(info.spreadsheetId)}/values/${encodeURIComponent(writeRange)}?valueInputOption=USER_ENTERED`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            range: writeRange,
            majorDimension: "ROWS",
            values: tab.rows,
          }),
        },
      );
    }
  }

  // Bold header rows & freeze first row for readability
  const formatRequests = tabs
    .map((t) => existingTitles.get(t.title))
    .filter((id): id is number => typeof id === "number")
    .flatMap((sheetId) => [
      {
        updateSheetProperties: {
          properties: { sheetId, gridProperties: { frozenRowCount: 1 } },
          fields: "gridProperties.frozenRowCount",
        },
      },
      {
        repeatCell: {
          range: { sheetId, startRowIndex: 0, endRowIndex: 1 },
          cell: { userEnteredFormat: { textFormat: { bold: true } } },
          fields: "userEnteredFormat.textFormat.bold",
        },
      },
    ]);

  if (formatRequests.length > 0) {
    await googleJson(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(info.spreadsheetId)}:batchUpdate`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requests: formatRequests }),
      },
    ).catch(() => null);
  }

  const now = new Date().toISOString();
  writeWorkspaceMeta({
    lastSheetSyncAt: now,
    ...(opts?.markArchive2026 ? { lastArchive2026At: now } : {}),
  });

  return {
    spreadsheetId: info.spreadsheetId,
    spreadsheetUrl: info.spreadsheetUrl,
    title: info.title,
    updatedTabs: tabs.map((t) => t.title),
  };
}

export function buildVehicleSheetRows(year: number, vehicles: VehicleWithStats[]): (string | number)[][] {
  const header: (string | number)[] = [
    "No",
    "TA",
    "Plat Nomor",
    "Merk",
    "Jenis",
    "Tahun Unit",
    "Pemegang",
    "Kategori",
    "Kode Rekening",
    "Sub Kegiatan",
    "Pagu BBM",
    "Pagu PKB",
    "Pagu Pemeliharaan",
    "Pagu Total",
    "Terpakai BBM",
    "Terpakai PKB",
    "Terpakai Pemeliharaan",
    "Total Terpakai",
    "Sisa Anggaran",
    "Status Anggaran",
    "Jatuh Tempo Pajak",
    `Pajak Lunas ${year}`,
    "Riwayat Tahun Pajak Lunas",
    "Jatuh Tempo STNK",
    "Status STNK",
    "Servis Terakhir",
    "Tgl Servis Terakhir",
  ];
  const body = vehicles.map((v, i) => [
    i + 1,
    year,
    v.plat,
    v.merk,
    v.jenis,
    v.tahun,
    v.pemegang || "-",
    CATEGORY_LABELS[v.kategori],
    v.kodeRekening,
    v.kodeSubKegiatan,
    v.paguBbm,
    v.paguPkb,
    v.paguPemeliharaan,
    v.anggaran,
    v.terpakaiBbm,
    v.terpakaiPkb,
    v.terpakaiPemeliharaan,
    v.terpakai,
    v.sisa,
    STATUS_LABELS[v.status],
    v.pajakJatuhTempo || "-",
    isPajakSudahBayar(v, year) ? "Sudah Bayar" : "Belum Bayar",
    (v.pajakLunasTahun ?? []).join(", ") || "-",
    v.stnkJatuhTempo || "-",
    isStnkSudahBayar(v) ? "Sudah Ganti" : "Aktif/Belum",
    v.lastServiceJenis || "-",
    v.lastServiceDate || "-",
  ]);
  return [header, ...body];
}

export function buildUsageSheetRows(
  vehicles: VehicleWithStats[],
  usages: UsageRecord[],
  yearFilter?: number,
): (string | number)[][] {
  const vehMap = new Map(vehicles.map((v) => [v.id, v]));
  const filtered = (
    yearFilter ? usages.filter((u) => usageDateYear(u.tanggal) === yearFilter) : usages
  )
    .slice()
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  const header: (string | number)[] = [
    "No",
    "Tanggal",
    "Tahun",
    "Plat Nomor",
    "Kendaraan",
    "Kategori",
    "Jenis Pekerjaan",
    "Bengkel / SPBU",
    "Kilometer",
    "Liter BBM",
    "No. Nota",
    "Biaya (Rp)",
    "Status",
    "Suku Cadang",
    "Keterangan",
    "Link Dokumentasi Drive",
  ];

  const body = filtered.map((u, i) => {
    const v = vehMap.get(u.vehicleId);
    const kind = getServiceKind(u);
    const driveLinks = (u.attachments ?? [])
      .map((a) => a.driveWebViewLink || (a.driveFileId ? `https://drive.google.com/file/d/${a.driveFileId}/view` : ""))
      .filter(Boolean)
      .join(" | ");
    return [
      i + 1,
      u.tanggal,
      usageDateYear(u.tanggal),
      v?.plat ?? u.vehicleId,
      v ? `${v.merk} ${v.jenis}` : "-",
      SERVICE_KIND_LABELS[kind],
      u.jenisServis,
      u.bengkel || "-",
      u.kilometer ?? "-",
      u.literBbm ?? "-",
      u.nomorNota || "-",
      u.biaya,
      u.workflow || "posted",
      (u.spareParts ?? []).join(" | ") || "-",
      u.keterangan || "-",
      driveLinks || (u.attachments?.length ? `${u.attachments.length} lampiran lokal` : "-"),
    ];
  });
  return [header, ...body];
}

export function buildPajakStnkSheetRows(year: number, vehicles: VehicleWithStats[]): (string | number)[][] {
  const header: (string | number)[] = [
    "No",
    "Plat Nomor",
    "Kendaraan",
    "Pemegang",
    "Bulan Pajak",
    "Masa Berlaku Acuan",
    "Jatuh Tempo Pajak",
    `Status Pajak ${year}`,
    "Riwayat Tahun Pajak Lunas",
    "Jatuh Tempo STNK 5 Th",
    "Status STNK",
    "Pagu PKB (Rp)",
    "Terpakai PKB (Rp)",
  ];
  const body = vehicles.map((v, i) => [
    i + 1,
    v.plat,
    `${v.merk} ${v.jenis}`,
    v.pemegang || "-",
    v.pajakBulan || "-",
    v.pajakMasaBerlaku || "-",
    v.pajakJatuhTempo || "-",
    isPajakSudahBayar(v, year) ? "Lunas" : "Belum Bayar",
    (v.pajakLunasTahun ?? []).join(", ") || "-",
    v.stnkJatuhTempo || "-",
    isStnkSudahBayar(v) ? "Sudah Ganti" : "Belum / Berjalan",
    v.paguPkb,
    v.terpakaiPkb,
  ]);
  return [header, ...body];
}
