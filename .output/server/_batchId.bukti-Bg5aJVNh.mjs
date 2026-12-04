import { y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { C as Printer, ct as ArrowLeft } from "./_libs/lucide-react.mjs";
import { n as PengajuanToolbar, t as BuktiPerbaikanSheet } from "./_ssr/pengajuan-docs-infgWB1v.mjs";
import { L as Route, Pt as Button, jt as useFleetStore } from "./_ssr/router-Cld6oefr.mjs";
import { u as resolvePengajuanLines } from "./_ssr/pengajuan-fSjCaVwD.mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/_batchId.bukti-Bg5aJVNh.js
var import_jsx_runtime = require_jsx_runtime();
function BuktiPerbaikanPage() {
	const { batchId } = Route.useParams();
	const batch = useFleetStore((s) => (s.financeBatches ?? []).find((b) => b.id === batchId));
	const usages = useFleetStore((s) => s.usages);
	const vehicles = useFleetStore((s) => s.vehicles);
	if (!batch) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl font-semibold",
			children: "Bukti tidak ditemukan"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "accent",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/keuangan",
				children: "Kembali ke pengajuan"
			})
		})]
	});
	const lines = resolvePengajuanLines(batch.usageIds, usages, vehicles);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PengajuanToolbar, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "outline",
			size: "sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/keuangan/$batchId",
				params: { batchId },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Kembali ke surat"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "accent",
			size: "sm",
			onClick: () => window.print(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), "Cetak bukti perbaikan"]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuktiPerbaikanSheet, {
			batch,
			lines
		})]
	});
}
export { BuktiPerbaikanPage as component };
