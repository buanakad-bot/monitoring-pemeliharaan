import { useRef, useState } from "react";
import { Cloud, CloudOff, ExternalLink, FileText, ImageIcon, Loader2, Paperclip, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAnggaranYear, usageDateYear } from "@/lib/anggaran-year";
import { canAddAttachment, fileToAttachment } from "@/lib/attachments";
import { uploadAttachmentToDrive, useWorkspaceAuth } from "@/lib/google-workspace";
import {
  ATTACHMENT_KIND_LABELS,
  type UsageAttachment,
  type UsageAttachmentKind,
} from "@/lib/workflow";

export function AttachmentPicker({
  files,
  onChange,
  disabled,
  label = "Lampiran nota / SPK / foto (auto-simpan ke Google Drive)",
  driveMeta,
}: {
  files: UsageAttachment[];
  onChange: (next: UsageAttachment[]) => void;
  disabled?: boolean;
  label?: string;
  driveMeta?: {
    year?: number;
    plat?: string;
    tanggal?: string;
    nomorNota?: string;
  };
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef(files);
  filesRef.current = files;

  const activeYear = useAnggaranYear();
  const workspace = useWorkspaceAuth();
  const [kind, setKind] = useState<UsageAttachmentKind>("nota");
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  async function onPick(list: FileList | null) {
    if (!list?.length) return;
    if (!canAddAttachment(filesRef.current)) {
      toast.error("Maksimal 3 lampiran per transaksi");
      return;
    }
    try {
      const att = await fileToAttachment(list[0], kind);
      const added = [...filesRef.current, att];
      filesRef.current = added;
      onChange(added);

      if (workspace.connected) {
        setUploadingId(att.id);
        try {
          const docYear =
            driveMeta?.year ??
            (driveMeta?.tanggal ? usageDateYear(driveMeta.tanggal) : activeYear);
          const synced = await uploadAttachmentToDrive(att, {
            year: docYear,
            plat: driveMeta?.plat,
            tanggal: driveMeta?.tanggal,
            nomorNota: driveMeta?.nomorNota,
          });
          const nextList = filesRef.current.map((item) =>
            item.id === att.id ? synced : item,
          );
          filesRef.current = nextList;
          onChange(nextList);
          toast.success("Dokumentasi otomatis tersimpan ke Google Drive", {
            description: `${synced.driveFolderName || `Dokumentasi TA ${docYear}`} · ${att.name}`,
          });
        } catch (err) {
          toast.error("Tersimpan lokal, gagal unggah ke Drive", {
            description: err instanceof Error ? err.message : undefined,
          });
        } finally {
          setUploadingId(null);
        }
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal unggah");
    }
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label>{label}</Label>
        {workspace.connected ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success">
            <Cloud className="size-3.5" />
            Auto-simpan Drive aktif
          </span>
        ) : (
          <a
            href="/rekap#workspace"
            className="inline-flex items-center gap-1 text-[11px] text-fg-muted hover:text-accent hover:underline"
          >
            <CloudOff className="size-3" />
            Hubungkan Google Drive untuk auto-simpan
          </a>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Select
          value={kind}
          onValueChange={(v) => setKind(v as UsageAttachmentKind)}
          disabled={disabled}
        >
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(ATTACHMENT_KIND_LABELS) as UsageAttachmentKind[]).map((k) => (
              <SelectItem key={k} value={k}>
                {ATTACHMENT_KIND_LABELS[k]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          type="button"
          variant="outline"
          disabled={disabled || !canAddAttachment(files) || uploadingId !== null}
          onClick={() => inputRef.current?.click()}
        >
          {uploadingId ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Paperclip className="size-4" />
          )}
          {uploadingId ? "Mengunggah ke Drive…" : "Unggah"}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,application/pdf"
          className="sr-only"
          onChange={(e) => void onPick(e.target.files)}
        />
      </div>
      {files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((f) => (
            <li
              key={f.id}
              className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-border bg-bg-subtle px-2.5 py-1.5 text-sm"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                {f.mime.startsWith("image/") ? (
                  <ImageIcon className="size-3.5 shrink-0 text-fg-muted" />
                ) : (
                  <FileText className="size-3.5 shrink-0 text-fg-muted" />
                )}
                <span className="text-fg-muted">{ATTACHMENT_KIND_LABELS[f.kind]}</span>
                <span className="truncate">{f.name}</span>
                {uploadingId === f.id && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-accent">
                    <Loader2 className="size-3 animate-spin" />
                    Drive…
                  </span>
                )}
                {f.driveWebViewLink && (
                  <a
                    href={f.driveWebViewLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-[11px] font-medium text-success hover:underline shrink-0"
                  >
                    <Cloud className="size-3" />
                    Drive
                    <ExternalLink className="size-2.5" />
                  </a>
                )}
              </span>
              {!disabled && (
                <button
                  type="button"
                  className="text-danger"
                  onClick={() => onChange(files.filter((x) => x.id !== f.id))}
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AttachmentList({ files }: { files?: UsageAttachment[] }) {
  if (!files?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((f) => (
        <div key={f.id} className="flex flex-col items-start gap-1">
          {f.mime.startsWith("image/") ? (
            <a href={f.dataUrl} target="_blank" rel="noreferrer" className="block">
              <img
                src={f.dataUrl}
                alt={f.name}
                className="h-16 w-16 rounded-[var(--radius-sm)] border border-border object-cover"
              />
            </a>
          ) : (
            <a
              href={f.dataUrl}
              download={f.name}
              className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-border px-2 py-1 text-xs"
            >
              <FileText className="size-3.5" />
              {ATTACHMENT_KIND_LABELS[f.kind]}
            </a>
          )}
          {f.driveWebViewLink && (
            <a
              href={f.driveWebViewLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-medium text-success hover:underline"
            >
              <Cloud className="size-3" />
              Buka di Drive
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
