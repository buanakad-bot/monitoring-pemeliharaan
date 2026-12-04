import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Printer, ct as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as KopSurat } from "./kop-surat-BYlsmWC8.mjs";
import { t as VehicleKartu } from "./vehicle-kartu-BVGQvk9X.mjs";
import { It as APP_NAME, Mt as useVehiclesWithStats, Pt as Button, jt as useFleetStore, tt as computeDashboard } from "./router-Cld6oefr.mjs";
import { a as formatNumber, o as formatRp } from "./format-CiD2fVjb.mjs";
import { r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { n as bbmTotals, t as bbmMonthlyRows } from "./usage-split-DrT6kEUK.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/kartu-DznPlEmM.js
var import_jsx_runtime = require_jsx_runtime();
function KartuArmadaPage() {
	const raw = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	const total = useFleetStore((s) => s.totalAnggaran);
	const group = useFleetStore((s) => s.groupAnggaran);
	const fleet = useVehiclesWithStats();
	const stats = computeDashboard(raw, usages, total, group);
	const bbm = bbmTotals(bbmMonthlyRows(usages));
	const year = getAnggaranYear();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/kendaraan",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Daftar kendaraan"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "accent",
					size: "sm",
					onClick: () => window.print(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), "Cetak semua kartu"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "kartu-sheet overflow-hidden rounded-[var(--radius-lg)] border border-border bg-bg-elevated print:break-after-page",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KopSurat, { title: "Kartu Data Armada" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-fg-muted",
							children: [
								APP_NAME,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Tahun Anggaran ",
								year
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 grid gap-3 text-left sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverStat, {
									label: "Unit",
									value: `${stats.totalKendaraan}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverStat, {
									label: "Pagu",
									value: formatRp(stats.totalAnggaran)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverStat, {
									label: "Terpakai",
									value: formatRp(stats.totalTerpakai)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverStat, {
									label: "Sisa",
									value: formatRp(stats.totalSisa)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-3 text-left sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverStat, {
									label: "BBM Jan–Agt",
									value: formatRp(stats.totalTerpakaiBbm),
									hint: `${formatNumber(bbm.liter)} liter · ${bbm.nota} nota`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverStat, {
									label: "PKB",
									value: formatRp(stats.totalTerpakaiPkb)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverStat, {
									label: "Pemeliharaan",
									value: formatRp(stats.totalTerpakaiPemeliharaan),
									hint: `${stats.progress}% serapan total`
								})
							]
						})
					]
				})]
			}),
			fleet.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VehicleKartu, {
				vehicle: v,
				usages
			}, v.id))
		]
	});
}
function CoverStat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-md)] border border-border bg-bg-subtle/50 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] font-semibold uppercase tracking-wide text-fg-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-lg font-semibold tabular text-fg",
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-fg-muted",
				children: hint
			})
		]
	});
}
export { KartuArmadaPage as component };
