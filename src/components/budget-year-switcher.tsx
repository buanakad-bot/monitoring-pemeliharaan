import { CalendarRange } from "lucide-react";
import { BUDGET_YEARS } from "@/lib/anggaran-year";
import { useFleetStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function BudgetYearSwitcher({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const activeYear = useFleetStore((s) => s.activeYear);
  const switchBudgetYear = useFleetStore((s) => s.switchBudgetYear);
  const yearBudgets = useFleetStore((s) => s.yearBudgets);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-border bg-bg-subtle p-0.5",
        className,
      )}
      role="group"
      aria-label="Pilih Sesi Tahun Anggaran"
    >
      {!compact && (
        <span className="hidden sm:inline-flex items-center gap-1 px-2 text-[11px] font-medium text-fg-muted">
          <CalendarRange className="size-3.5" />
          Sesi:
        </span>
      )}
      {BUDGET_YEARS.map((y) => {
        const isActive = activeYear === y;
        const sessionTotal = yearBudgets?.[y]?.totalAnggaran ?? 0;
        return (
          <button
            key={y}
            type="button"
            onClick={() => switchBudgetYear(y)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[calc(var(--radius-sm)-2px)] font-medium transition-colors",
              compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-xs",
              isActive
                ? "bg-accent text-accent-fg shadow-xs"
                : "text-fg-muted hover:bg-bg-elevated hover:text-fg",
            )}
            title={
              y === 2026
                ? "Arsip Tahun Anggaran 2026"
                : sessionTotal === 0
                  ? "Sesi Tahun Anggaran 2027 (pagu masih kosong, riwayat tetap tersimpan)"
                  : "Sesi Tahun Anggaran 2027"
            }
          >
            <span className="tabular">TA {y}</span>
            {!compact && (
              <span
                className={cn(
                  "rounded px-1 py-0.5 text-[10px]",
                  isActive ? "bg-white/20 text-white" : "bg-bg-elevated text-fg-muted",
                )}
              >
                {y === 2026 ? "Arsip" : sessionTotal === 0 ? "Pagu Kosong" : "Aktif"}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
