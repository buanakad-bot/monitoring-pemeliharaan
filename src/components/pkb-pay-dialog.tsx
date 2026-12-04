import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AttachmentPicker } from "@/components/attachment-picker";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { defaultDateForYear, useAnggaranYear } from "@/lib/anggaran-year";
import { formatRp } from "@/lib/format";
import { useFleetStore } from "@/lib/store";
import { pkbNotaKey, type PkbBayarKind } from "@/lib/tax";
import { pkbRowForPlat } from "@/lib/data/pkb-realisasi-seed";
import type { UsageAttachment } from "@/lib/workflow";
import type { VehicleWithStats } from "@/types";

export function PkbPayDialog({
  vehicle,
  kind,
  open,
  onOpenChange,
}: {
  vehicle: VehicleWithStats | null;
  kind: PkbBayarKind | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const year = useAnggaranYear();
  const recordPkbPayment = useFleetStore((s) => s.recordPkbPayment);
  const usages = useFleetStore((s) => s.usages);
  const [biaya, setBiaya] = useState("");
  const [tanggal, setTanggal] = useState(() => defaultDateForYear(year));
  const [attachments, setAttachments] = useState<UsageAttachment[]>([]);

  useEffect(() => {
    if (!open || !vehicle || !kind) return;
    const nota = pkbNotaKey(kind, vehicle.id, year);
    const existing = usages.find((u) => u.nomorNota === nota);
    const realisasi = year === 2026 ? pkbRowForPlat(vehicle.plat) : undefined;
    const defaultBiaya =
      existing?.biaya ||
      (kind === "pkb"
        ? realisasi?.pokok || vehicle.sisaPkb || vehicle.paguPkb
        : 0);
    setBiaya(defaultBiaya > 0 ? String(defaultBiaya) : "");
    setTanggal(existing?.tanggal || defaultDateForYear(year));
    setAttachments(existing?.attachments ?? []);
  }, [open, vehicle, kind, usages, year]);

  if (!vehicle || !kind) return null;

  const unit = vehicle;
  const payKind = kind;
  const title = payKind === "pkb" ? "Bayar pajak tahunan (PKB)" : "Biaya ganti STNK 5 tahunan";
  const paymentYear = Number(tanggal.slice(0, 4)) || year;

  function save() {
    const n = Number(String(biaya).replace(/\D/g, ""));
    if (!n || n <= 0) {
      toast.error("Isi nominal yang dibayar");
      return;
    }
    recordPkbPayment(unit.id, { kind: payKind, biaya: n, tanggal, attachments });
    toast.success(payKind === "pkb" ? "PKB tercatat" : "Biaya STNK tercatat", {
      description: `${unit.plat} · TA ${paymentYear} · ${formatRp(n)}`,
    });
    onOpenChange(false);
  }

  const realisasi = payKind === "pkb" && year === 2026 ? pkbRowForPlat(unit.plat) : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {unit.plat} · {unit.merk} {unit.jenis} · TA {year}.
            {unit.paguPkb > 0
              ? " Nominal mengurangi pagu PKB unit."
              : " Pagu PKB TA ini kosong (Rp 0); pembayaran tetap tersimpan di riwayat pajak."}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          {realisasi && (
            <div className="rounded-[var(--radius-sm)] border border-accent/30 bg-accent/5 px-3 py-2 text-xs">
              <p className="font-medium text-accent">Realisasi pajak.xlsx</p>
              <div className="mt-1 flex justify-between">
                <span className="text-fg-muted">Pokok PKB</span>
                <span className="tabular">{formatRp(realisasi.pokok)}</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span className="text-fg-muted">Denda / sanksi</span>
                <span className="tabular">{formatRp(realisasi.sanksi)}</span>
              </div>
              <p className="mt-1.5 text-[11px] text-fg-muted">
                {realisasi.sanksi > 0
                  ? "Denda dicatat, tidak memotong pagu. Yang memotong pagu hanya pokok."
                  : "Unit ini tanpa denda."}
              </p>
              <div className="mt-1 flex justify-between font-medium">
                <span>Jumlah dibayar</span>
                <span className="tabular">{formatRp(realisasi.jumlah)}</span>
              </div>
            </div>
          )}
          <div className="rounded-[var(--radius-sm)] border border-border bg-bg-subtle/50 px-3 py-2 text-xs">
            <div className="flex justify-between">
              <span className="text-fg-muted">Pagu PKB TA {year}</span>
              <span className="tabular">{formatRp(unit.paguPkb)}</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-fg-muted">Sudah terpakai</span>
              <span className="tabular">{formatRp(unit.terpakaiPkb)}</span>
            </div>
            <div className="mt-1 flex justify-between font-medium">
              <span>Sisa PKB</span>
              <span className="tabular text-success">{formatRp(unit.sisaPkb)}</span>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="pkb-tgl">Tanggal bayar</Label>
              <Input
                id="pkb-tgl"
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pkb-biaya">Nominal (Rp)</Label>
              <Input
                id="pkb-biaya"
                inputMode="numeric"
                value={biaya}
                onChange={(e) => setBiaya(e.target.value.replace(/\D/g, ""))}
                placeholder={payKind === "pkb" ? String(unit.paguPkb || "") : "0"}
              />
            </div>
          </div>
          <AttachmentPicker
            files={attachments}
            onChange={setAttachments}
            label="Bukti bayar Pajak / STNK (auto ke Drive)"
            driveMeta={{
              year: paymentYear,
              plat: unit.plat,
              tanggal,
              nomorNota: pkbNotaKey(payKind, unit.id, paymentYear),
            }}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Batal
          </Button>
          <Button variant="accent" onClick={save}>
            Simpan pembayaran
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
