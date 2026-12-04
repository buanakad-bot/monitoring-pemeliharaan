import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Receipt, n as Wrench, w as Plus } from "../_libs/lucide-react.mjs";
import { t as BudgetBar } from "./budget-bar-DC4yxjT8.mjs";
import { t as ReadOnlyBanner } from "./admin-only-B0OexaLN.mjs";
import { t as StatCard } from "./stat-card-BES3i0VM.mjs";
import { t as UsageLedger } from "./usage-ledger-DNf1gfsa.mjs";
import { A as CardHeader, D as Card, F as useCanEdit, G as OFFICIAL_SVC_PREFIX, Mt as useVehiclesWithStats, O as CardContent, Pt as Button, j as CardTitle, jt as useFleetStore, k as CardDescription, tt as computeDashboard } from "./router-Cld6oefr.mjs";
import { r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { o as formatRp } from "./format-CiD2fVjb.mjs";
import { i as pemeliharaanUsagesOf } from "./usage-split-DrT6kEUK.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/pemeliharaan-DF82Yn1r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PemeliharaanPage() {
	const vehicles = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	const totalAnggaran = useFleetStore((s) => s.totalAnggaran);
	const groupAnggaran = useFleetStore((s) => s.groupAnggaran);
	const withStats = useVehiclesWithStats();
	const canEdit = useCanEdit();
	const stats = computeDashboard(vehicles, usages, totalAnggaran, groupAnggaran);
	const list = (0, import_react.useMemo)(() => pemeliharaanUsagesOf(usages), [usages]);
	const officialN = list.filter((u) => String(u.id).startsWith(OFFICIAL_SVC_PREFIX)).length;
	const overPem = withStats.filter((v) => v.kelebihanPemeliharaan > 0).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-wider text-accent",
						children: "Komponen RUP · Pemeliharaan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl font-semibold tracking-tight",
						children: "Monitoring Pemeliharaan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 max-w-2xl text-sm text-fg-muted",
						children: [
							"Servis, perbaikan, dan ganti part TA ",
							getAnggaranYear(),
							". Salah input biaya atau spare part? Klik ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-fg",
								children: "Revisi"
							}),
							" — form terbuka di halaman penuh, pagu menyesuaikan, dan data tetap tersimpan."
						]
					})
				] }), canEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/keuangan",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4" }), "Pengajuan keuangan"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "accent",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/input",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Input pemeliharaan"]
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pagu pemeliharaan",
						value: formatRp(stats.totalPaguPemeliharaan),
						hint: `${list.length} nota · ${officialN} dari rekap resmi`,
						icon: Wrench,
						tone: "accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Sudah dipakai",
						value: formatRp(stats.totalTerpakaiPemeliharaan),
						hint: `${list.length} nota posted`,
						icon: Wrench
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Sisa pagu",
						value: formatRp(Math.max(0, stats.totalPaguPemeliharaan - stats.totalTerpakaiPemeliharaan)),
						hint: `${stats.totalPaguPemeliharaan > 0 ? Math.round(stats.totalTerpakaiPemeliharaan / stats.totalPaguPemeliharaan * 100) : 0}% terpakai`,
						icon: Wrench,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Unit over komponen",
						value: `${overPem} unit`,
						hint: "Melebihi pagu pemeliharaan unit",
						icon: Wrench,
						tone: overPem ? "warning" : "default"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Progress pagu pemeliharaan armada"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
					formatRp(stats.totalTerpakaiPemeliharaan),
					" dari ",
					formatRp(stats.totalPaguPemeliharaan)
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, { progress: stats.totalPaguPemeliharaan > 0 ? Math.min(100, Math.round(stats.totalTerpakaiPemeliharaan / stats.totalPaguPemeliharaan * 100)) : 0 }) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-accent/25 bg-accent-soft/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-wrap items-center gap-2 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-4 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: "Koreksi kesalahan:"
					}), " klik Revisi pada nota, form terbuka di halaman penuh (bukan jendela kecil). Ubah spare part / biaya, lalu simpan."] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsageLedger, {
				scope: "pemeliharaan",
				title: "Nota pemeliharaan",
				description: "Termasuk rekap servis resmi. Revisi tidak tertimpa saat halaman dimuat ulang."
			})
		]
	});
}
export { PemeliharaanPage as component };
