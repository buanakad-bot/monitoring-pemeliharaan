import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as Trash2, y as Search } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as RevisiLink } from "./revisi-link-CUJScslN.mjs";
import { t as Badge } from "./badge-3Q_xYORV.mjs";
import { A as CardHeader, D as Card, Nt as waitForPersistWrite, O as CardContent, P as useAccess, Pt as Button, Z as SERVICE_KIND_LABELS, gt as isRevisedUsage, j as CardTitle, jt as useFleetStore, k as CardDescription, kt as usageKomponen, lt as getServiceKind } from "./router-Cld6oefr.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { a as formatNumber, i as formatDateShort, o as formatRp } from "./format-CiD2fVjb.mjs";
import { n as logAudit } from "./audit.fns-D7vtqpQt.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/usage-ledger-DNf1gfsa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE = 40;
function UsageLedger({ scope = "all", title, description, allowDelete = true }) {
	const usages = useFleetStore((s) => s.usages);
	const vehicles = useFleetStore((s) => s.vehicles);
	const deleteUsage = useFleetStore((s) => s.deleteUsage);
	const { canEdit, canDelete } = useAccess();
	const [q, setQ] = (0, import_react.useState)("");
	const [tab, setTab] = (0, import_react.useState)(scope);
	const [limit, setLimit] = (0, import_react.useState)(PAGE);
	const vehMap = (0, import_react.useMemo)(() => new Map(vehicles.map((v) => [v.id, v])), [vehicles]);
	const rows = (0, import_react.useMemo)(() => {
		const term = q.trim().toLowerCase();
		const active = scope === "all" ? tab : scope;
		return usages.filter((u) => {
			const k = usageKomponen(u);
			if (active === "bbm" && k !== "bbm") return false;
			if (active === "pemeliharaan" && k !== "pemeliharaan") return false;
			if (active === "all" && k === "pkb") return false;
			if (!term) return true;
			const v = vehMap.get(u.vehicleId);
			return `${v?.plat ?? ""} ${v?.merk ?? ""} ${v?.pemegang ?? ""} ${u.jenisServis} ${u.nomorNota ?? ""} ${u.bengkel ?? ""} ${u.keterangan ?? ""}`.toLowerCase().includes(term);
		}).sort((a, b) => b.tanggal.localeCompare(a.tanggal) || (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt));
	}, [
		usages,
		vehMap,
		q,
		scope,
		tab
	]);
	const shown = rows.slice(0, limit);
	const heading = title ?? (scope === "bbm" ? "Semua nota BBM" : scope === "pemeliharaan" ? "Semua nota pemeliharaan" : "Revisi catatan BBM & pemeliharaan");
	const sub = description ?? "Cari plat atau nomor nota, lalu klik Revisi. Form terbuka di halaman penuh (bukan jendela kecil).";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
		className: "gap-3 space-y-0 sm:flex-row sm:items-start sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: heading
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
				rows.length,
				" nota",
				q.trim() ? " cocok" : "",
				" · ",
				sub
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full sm:max-w-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-fg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: q,
				onChange: (e) => {
					setQ(e.target.value);
					setLimit(PAGE);
				},
				placeholder: "Cari plat / nota / jenis / bengkel",
				className: "pl-8"
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "space-y-3",
		children: [
			scope === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5",
				children: [
					["all", "BBM + pemeliharaan"],
					["bbm", "BBM saja"],
					["pemeliharaan", "Pemeliharaan saja"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setTab(id);
						setLimit(PAGE);
					},
					className: tab === id ? "rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-white" : "rounded-full bg-bg-subtle px-3 py-1.5 text-xs font-medium text-fg-muted hover:bg-border",
					children: label
				}, id))
			}),
			shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-8 text-center text-sm text-fg-muted",
				children: "Tidak ada nota pada filter ini."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: shown.map((u) => {
					const v = vehMap.get(u.vehicleId);
					const kind = getServiceKind(u);
					const revised = isRevisedUsage(u);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-start justify-between gap-2 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-sm font-medium",
									children: [
										v ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/kendaraan/$id",
											params: { id: v.id },
											className: "text-accent hover:underline",
											children: v.plat
										}) : "—",
										" ",
										"· ",
										u.jenisServis
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-fg-muted",
									children: [
										formatDateShort(u.tanggal),
										u.literBbm ? ` · ${formatNumber(u.literBbm)} ltr` : "",
										u.bengkel ? ` · ${u.bengkel}` : "",
										u.nomorNota ? ` · ${u.nomorNota}` : ""
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: kind === "bbm" ? "accent" : "default",
										children: SERVICE_KIND_LABELS[kind]
									}), revised ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "info",
										children: "Direvisi"
									}) : null]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 flex-col items-end gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold tabular",
								children: formatRp(u.biaya)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap justify-end gap-1",
								children: [canEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevisiLink, { usageId: u.id }), allowDelete && canDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-8 px-2 text-danger hover:text-danger",
									onClick: () => {
										if (!confirm(`Hapus nota ${v?.plat ?? ""} · ${u.jenisServis} (${formatRp(u.biaya)})?`)) return;
										deleteUsage(u.id);
										logAudit({ data: {
											action: "DELETE_USAGE",
											entityType: "usage",
											entityId: u.id,
											after: {
												plat: v?.plat,
												jenis: u.jenisServis,
												biaya: u.biaya
											}
										} }).catch(() => null);
										waitForPersistWrite().then((ok) => {
											if (ok) toast.success("Nota dihapus dan tersimpan");
											else toast.error("Penghapusan tampil, tetapi gagal disimpan");
										});
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" }), "Hapus"]
								})]
							})]
						})]
					}, u.id);
				})
			}),
			rows.length > shown.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "w-full",
				onClick: () => setLimit((n) => n + PAGE),
				children: [
					"Tampilkan lagi (",
					rows.length - shown.length,
					" tersisa)"
				]
			}),
			!canEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-fg-muted",
				children: "Akun Anda hanya boleh melihat data."
			})
		]
	})] });
}
export { UsageLedger as t };
