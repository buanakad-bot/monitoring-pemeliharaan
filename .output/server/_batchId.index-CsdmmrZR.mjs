import { y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { C as Printer, ct as ArrowLeft, st as ArrowRight, tt as CircleCheck } from "./_libs/lucide-react.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { n as PengajuanToolbar, r as SuratPengajuanSheet, t as BuktiPerbaikanSheet } from "./_ssr/pengajuan-docs-infgWB1v.mjs";
import { N as Route, P as useAccess, Pt as Button, jt as useFleetStore } from "./_ssr/router-Cld6oefr.mjs";
import { u as resolvePengajuanLines } from "./_ssr/pengajuan-fSjCaVwD.mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/_batchId.index-CsdmmrZR.js
var import_jsx_runtime = require_jsx_runtime();
function SuratPengajuanPage() {
	const { batchId } = Route.useParams();
	const { canEdit } = useAccess();
	const batch = useFleetStore((s) => (s.financeBatches ?? []).find((b) => b.id === batchId));
	const usages = useFleetStore((s) => s.usages);
	const vehicles = useFleetStore((s) => s.vehicles);
	const updateFinanceBatch = useFleetStore((s) => s.updateFinanceBatch);
	if (!batch) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-semibold",
				children: "Surat tidak ditemukan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-fg-muted",
				children: "Pengajuan ini mungkin sudah dihapus."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "accent",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/keuangan",
					children: "Kembali ke pengajuan"
				})
			})
		]
	});
	const lines = resolvePengajuanLines(batch.usageIds, usages, vehicles);
	function tandaiDiajukan() {
		if (!canEdit) return;
		updateFinanceBatch(batchId, { status: "diajukan" });
		toast.success("Ditandai sudah diajukan ke bagian keuangan");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PengajuanToolbar, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/keuangan",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Daftar pengajuan"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "accent",
					size: "sm",
					onClick: () => window.print(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), "Cetak surat + bukti"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/keuangan/$batchId/bukti",
						params: { batchId },
						children: ["Halaman berikutnya", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
					})
				}),
				canEdit && batch.status === "draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "soft",
					size: "sm",
					onClick: tandaiDiajukan,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), "Tandai sudah diajukan"]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SuratPengajuanSheet, {
				batch,
				lines
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "print-only hidden print:block print-break-before",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuktiPerbaikanSheet, {
					batch,
					lines
				})
			})
		]
	});
}
export { SuratPengajuanPage as component };
