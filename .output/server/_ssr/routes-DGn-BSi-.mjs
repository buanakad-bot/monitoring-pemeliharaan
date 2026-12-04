import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Printer, H as Fuel, K as FileBadge, S as Receipt, T as Pencil, Z as ClipboardCheck, at as Car, c as TriangleAlert, et as CircleDollarSign, l as TrendingUp, r as Wallet } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as CardHeader, D as Card, Dt as sumGroupAnggaran, G as OFFICIAL_SVC_PREFIX, It as APP_NAME, Lt as APP_ORG, Mt as useVehiclesWithStats, O as CardContent, P as useAccess, Pt as Button, Vt as BrandLogos, dt as groupPaguFromUnit, j as CardTitle, jt as useFleetStore, k as CardDescription, r as DriveStatusBanner, rt as dueCountdownText, tt as computeDashboard, u as useCloudSyncInfo, z as ASSET_GROUPS } from "./router-Cld6oefr.mjs";
import { t as BudgetBar } from "./budget-bar-DC4yxjT8.mjs";
import { t as DueBadge } from "./due-badge-C8MEif-T.mjs";
import { t as StatCard } from "./stat-card-BES3i0VM.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-CkospsuA.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { t as Label } from "./label-5tlPGta7.mjs";
import { i as formatDateShort, o as formatRp } from "./format-CiD2fVjb.mjs";
import { r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DGn-BSi-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TAX_FOCUS = {
	"pajak-terlambat": {
		title: "Pajak terlambat",
		desc: "Unit yang masa pajak tahunannya sudah lewat",
		tab: "pajak",
		urgency: "terlambat",
		match: (v) => !v.pajakSudahBayar && v.pajakStatus === "terlambat",
		due: (v) => v.pajakJatuhTempo,
		status: (v) => v.pajakStatus
	},
	"pajak-segera": {
		title: "Pajak segera",
		desc: "Unit dengan pajak jatuh tempo dalam 30 hari",
		tab: "pajak",
		urgency: "segera",
		match: (v) => !v.pajakSudahBayar && v.pajakStatus === "segera",
		due: (v) => v.pajakJatuhTempo,
		status: (v) => v.pajakStatus
	},
	"stnk-terlambat": {
		title: "STNK terlambat",
		desc: "Unit yang ganti STNK 5 tahunan sudah lewat",
		tab: "stnk",
		urgency: "terlambat",
		match: (v) => !v.stnkSudahBayar && v.stnkStatus === "terlambat",
		due: (v) => v.stnkJatuhTempo,
		status: (v) => v.stnkStatus
	},
	"stnk-segera": {
		title: "STNK segera",
		desc: "Unit dengan ganti STNK dalam 30 hari",
		tab: "stnk",
		urgency: "segera",
		match: (v) => !v.stnkSudahBayar && v.stnkStatus === "segera",
		due: (v) => v.stnkJatuhTempo,
		status: (v) => v.stnkStatus
	}
};
function DashboardPage() {
	const rawVehicles = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	const totalAnggaran = useFleetStore((s) => s.totalAnggaran);
	const groupAnggaran = useFleetStore((s) => s.groupAnggaran);
	const unitAnggaran = useFleetStore((s) => s.unitAnggaran);
	const applyUnitAnggaran = useFleetStore((s) => s.applyUnitAnggaran);
	const { canManageMaster } = useAccess();
	const fleet = useVehiclesWithStats();
	const stats = computeDashboard(rawVehicles, usages, totalAnggaran, groupAnggaran);
	const sync = useCloudSyncInfo();
	const [editOpen, setEditOpen] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(unitAnggaran);
	const [taxFocus, setTaxFocus] = (0, import_react.useState)(null);
	const groupStats = ASSET_GROUPS.map((g) => {
		const cat = stats.byCategory.find((c) => c.kategori === g.id);
		return {
			...g,
			count: cat?.count ?? 0,
			terpakai: cat?.terpakai ?? 0,
			anggaran: cat?.anggaran ?? groupAnggaran[g.id] ?? 0,
			sisa: cat?.sisa ?? 0,
			progress: cat?.progress ?? 0
		};
	});
	function openEditAnggaran() {
		setDraft({ ...unitAnggaran });
		setEditOpen(true);
	}
	function saveAnggaran() {
		for (const g of ASSET_GROUPS) if (!draft[g.id] || draft[g.id] <= 0) {
			toast.error(`Jatah per unit ${g.short} belum diisi`);
			return;
		}
		applyUnitAnggaran(draft);
		setEditOpen(false);
		const counts = {};
		for (const v of rawVehicles) counts[v.kategori] = (counts[v.kategori] ?? 0) + 1;
		toast.success("Jatah per unit diterapkan ke seluruh kelompok", { description: `Total pagu ${formatRp(sumGroupAnggaran(groupPaguFromUnit(draft, counts)))}` });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden items-center rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2 sm:flex shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "md" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-wider text-accent",
							children: APP_ORG
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl",
							children: "Dashboard Monitoring"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-fg-muted",
							children: [
								APP_NAME,
								" · TA ",
								getAnggaranYear(),
								sync.lastInputAt ? ` · ${new Date(sync.lastInputAt).toLocaleString("id-ID")}` : ""
							]
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/kartu",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-3.5" }), "Cetak kartu armada"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "accent",
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/keuangan",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-3.5" }), "Pengajuan keuangan"]
							})
						}),
						canManageMaster && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: openEditAnggaran,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }), "Jatah per unit"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriveStatusBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Total Kendaraan",
						value: `${stats.totalKendaraan} Unit`,
						icon: Car
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Total Anggaran",
						value: formatRp(stats.totalAnggaran),
						icon: Wallet,
						tone: "accent",
						hint: "Jumlah pagu BBM + PKB + pemeliharaan seluruh unit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Sudah Digunakan",
						value: formatRp(stats.totalTerpakai),
						icon: CircleDollarSign,
						tone: "warning",
						hint: "Jumlah terpakai di daftar & kartu unit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Sisa Anggaran",
						value: formatRp(stats.totalSisa),
						icon: TrendingUp,
						tone: "success",
						hint: "Pagu − terpakai · sama dengan sisa di daftar semua unit"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Serapan anggaran"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
					stats.progress,
					"% terpakai · BBM ",
					stats.progressBbm,
					"% · PKB",
					" ",
					stats.totalPaguPkb > 0 ? Math.round(stats.totalTerpakaiPkb / stats.totalPaguPkb * 100) : 0,
					"% · Pemeliharaan",
					" ",
					stats.totalPaguPemeliharaan > 0 ? Math.round(stats.totalTerpakaiPemeliharaan / stats.totalPaguPemeliharaan * 100) : 0,
					"%"
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, { progress: stats.progress }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KomponenMini, {
							label: "BBM",
							href: "/bbm",
							terpakai: stats.totalTerpakaiBbm,
							pagu: stats.totalPaguBbm,
							progress: stats.progressBbm
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KomponenMini, {
							label: "PKB",
							terpakai: stats.totalTerpakaiPkb,
							pagu: stats.totalPaguPkb,
							progress: stats.totalPaguPkb > 0 ? Math.round(stats.totalTerpakaiPkb / stats.totalPaguPkb * 100) : 0
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KomponenMini, {
							label: "Pemeliharaan",
							href: "/pemeliharaan",
							terpakai: stats.totalTerpakaiPemeliharaan,
							pagu: stats.totalPaguPemeliharaan,
							progress: stats.totalPaguPemeliharaan > 0 ? Math.round(stats.totalTerpakaiPemeliharaan / stats.totalPaguPemeliharaan * 100) : 0,
							extra: `${usages.filter((u) => String(u.id).startsWith(OFFICIAL_SVC_PREFIX)).length} nota servis resmi`
						})
					]
				})]
			})] }),
			stats.over > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/subsidi",
				className: "block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "border-danger/30 bg-danger-soft/40 transition-colors hover:bg-danger-soft/70",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "flex flex-wrap items-center justify-between gap-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-semibold text-danger",
							children: [
								stats.over,
								" unit over pagu total · ",
								formatRp(stats.totalKelebihan)
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium text-accent",
							children: "Subsidi →"
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pajak Terlambat",
						value: `${stats.pajakTerlambat} unit`,
						icon: TriangleAlert,
						tone: "danger",
						hint: "Klik daftar unit",
						onClick: () => setTaxFocus("pajak-terlambat")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pajak Segera",
						value: `${stats.pajakSegera} unit`,
						icon: Receipt,
						tone: "warning",
						hint: "Klik daftar unit",
						onClick: () => setTaxFocus("pajak-segera")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "STNK Terlambat",
						value: `${stats.stnkTerlambat} unit`,
						icon: FileBadge,
						tone: "danger",
						hint: "Klik daftar unit",
						onClick: () => setTaxFocus("stnk-terlambat")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "STNK Segera",
						value: `${stats.stnkSegera} unit`,
						icon: ClipboardCheck,
						tone: "warning",
						hint: "Klik daftar unit",
						onClick: () => setTaxFocus("stnk-segera")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-5",
				children: groupStats.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/kendaraan",
					className: "rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3 transition-colors hover:border-accent/50 hover:bg-bg-subtle/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium uppercase tracking-wide text-accent",
							children: g.short
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-semibold leading-snug",
							children: g.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-lg font-semibold tabular",
							children: formatRp(g.anggaran)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-fg-muted",
							children: [g.count, " unit"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
								progress: g.progress,
								size: "sm"
							})
						})
					]
				}, g.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: editOpen,
				onOpenChange: setEditOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-h-[90dvh] overflow-y-auto sm:max-w-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Jatah pemeliharaan per unit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
							"Mengubah pagu pemeliharaan saja. TA ",
							getAnggaranYear(),
							"."
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: ASSET_GROUPS.map((g) => {
								const count = rawVehicles.filter((v) => v.kategori === g.id).length;
								const pagu = (draft[g.id] || 0) * count;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 rounded-[var(--radius-sm)] border border-border p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											htmlFor: `ag-${g.id}`,
											children: [g.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-1 font-normal text-fg-muted",
												children: [
													"· ",
													count,
													" unit"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: `ag-${g.id}`,
											inputMode: "numeric",
											value: draft[g.id] ? String(draft[g.id]) : "",
											onChange: (e) => {
												const n = Number(String(e.target.value).replace(/\D/g, ""));
												setDraft((d) => ({
													...d,
													[g.id]: n || 0
												}));
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-fg-muted",
											children: ["Pagu kelompok: ", formatRp(pagu)]
										})
									]
								}, g.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => setEditOpen(false),
							children: "Batal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "accent",
							onClick: saveAnggaran,
							children: "Terapkan"
						})] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaxFocusDialog, {
				focus: taxFocus,
				vehicles: fleet,
				onClose: () => setTaxFocus(null)
			})
		]
	});
}
function KomponenMini({ label, href, terpakai, pagu, progress, extra }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-sm",
				children: [href ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: href,
					className: "inline-flex items-center gap-1 font-medium hover:underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fuel, { className: "size-3.5 text-accent" }), label]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular text-fg-muted",
					children: [progress, "%"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
				progress,
				size: "sm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] text-fg-muted",
				children: [
					formatRp(terpakai),
					" / ",
					formatRp(pagu),
					extra ? ` · ${extra}` : ""
				]
			})
		]
	});
}
function TaxFocusDialog({ focus, vehicles, onClose }) {
	const meta = focus ? TAX_FOCUS[focus] : null;
	const list = meta ? vehicles.filter(meta.match).sort((a, b) => meta.due(a).localeCompare(meta.due(b))) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: Boolean(focus),
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] overflow-y-auto sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: meta?.title ?? "Daftar unit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					meta?.desc,
					" · ",
					list.length,
					" unit"
				] })] }),
				list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-sm text-fg-muted",
					children: "Tidak ada unit pada kategori ini."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: list.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start justify-between gap-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/kendaraan/$id",
									params: { id: v.id },
									className: "font-semibold text-accent hover:underline",
									onClick: onClose,
									children: v.plat
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-xs text-fg-muted",
									children: [
										v.merk,
										" ",
										v.jenis,
										" · ",
										v.pemegang || "—"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-xs tabular text-fg-muted",
									children: [
										"Jatuh tempo ",
										formatDateShort(meta.due(v)),
										" · ",
										dueCountdownText(meta.due(v))
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DueBadge, {
							status: meta.status(v),
							compact: true
						})]
					}, v.id))
				}),
				meta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "accent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/pajak-stnk",
						search: {
							tab: meta.tab,
							urgency: meta.urgency
						},
						onClick: onClose,
						children: "Kelola di Pajak & STNK"
					})
				}) })
			]
		})
	});
}
export { DashboardPage as component };
