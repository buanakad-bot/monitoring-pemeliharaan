import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Printer, H as Fuel, at as Car, c as TriangleAlert, h as ShieldCheck, l as TrendingUp, r as Wallet } from "../_libs/lucide-react.mjs";
import { A as CardHeader, D as Card, Lt as APP_ORG, Mt as useVehiclesWithStats, O as CardContent, Pt as Button, Rt as CATEGORY_LABELS, Vt as BrandLogos, et as collectTaxAlerts, j as CardTitle, jt as useFleetStore, k as CardDescription, tt as computeDashboard } from "./router-Cld6oefr.mjs";
import { t as BudgetBar } from "./budget-bar-DC4yxjT8.mjs";
import { a as MonthlyBarChart, o as StatusPieChart, t as CategoryBarChart } from "./lazy-DJRxyy0-.mjs";
import { t as vehicleHealth } from "./health-2DVqeZYT.mjs";
import { a as formatNumber, o as formatRp } from "./format-CiD2fVjb.mjs";
import { n as cn, r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { n as bbmTotals, t as bbmMonthlyRows } from "./usage-split-DrT6kEUK.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/pimpinan-CwuKHJ_S.js
var import_jsx_runtime = require_jsx_runtime();
function PimpinanPage() {
	const raw = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	const total = useFleetStore((s) => s.totalAnggaran);
	const group = useFleetStore((s) => s.groupAnggaran);
	const fleet = useVehiclesWithStats();
	const stats = computeDashboard(raw, usages, total, group);
	const tax = collectTaxAlerts(raw);
	const healths = fleet.map((v) => ({
		v,
		h: vehicleHealth(v)
	}));
	const avgHealth = Math.round(healths.reduce((s, x) => s + x.h.score, 0) / Math.max(1, healths.length));
	const risiko = healths.filter((x) => x.h.tone === "prioritas").length;
	const perhatian = healths.filter((x) => x.h.tone === "perhatian").length;
	const pajakBad = tax.filter((t) => t.kind === "pajak" && t.status === "terlambat").length;
	const stnkBad = tax.filter((t) => t.kind === "stnk" && (t.status === "terlambat" || t.status === "segera")).length;
	const mahal = [...fleet].sort((a, b) => b.terpakai - a.terpakai).slice(0, 6);
	const borosBbm = [...fleet].sort((a, b) => b.terpakaiBbm - a.terpakaiBbm).slice(0, 6);
	const bbm = bbmTotals(bbmMonthlyRows(usages));
	const pieData = [
		{
			name: "Belum",
			value: stats.belum,
			color: "#8b939e"
		},
		{
			name: "Sebagian",
			value: stats.sebagian,
			color: "#0d7377"
		},
		{
			name: "Habis",
			value: stats.habis,
			color: "#a16207"
		},
		{
			name: "Over",
			value: stats.over,
			color: "#b42318"
		}
	].filter((d) => d.value > 0);
	const catData = stats.byCategory.filter((c) => c.count > 0).map((c) => ({
		name: CATEGORY_LABELS[c.kategori].replace("Kendaraan ", ""),
		terpakai: c.terpakai,
		anggaran: c.anggaran,
		count: c.count
	}));
	const monthData = stats.byMonth.length > 0 ? stats.byMonth : [{
		key: `${getAnggaranYear()}-01`,
		label: "Jan",
		total: 0
	}];
	const komponenPie = [
		{
			name: "BBM",
			value: stats.totalTerpakaiBbm,
			color: "#0f766e"
		},
		{
			name: "PKB",
			value: stats.totalTerpakaiPkb,
			color: "#1d4ed8"
		},
		{
			name: "Pemeliharaan",
			value: stats.totalTerpakaiPemeliharaan,
			color: "#a16207"
		}
	].filter((d) => d.value > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "overflow-hidden rounded-[var(--radius-lg)] border border-accent/20 bg-[linear-gradient(135deg,var(--color-bg-elevated),color-mix(in_srgb,var(--color-accent)_12%,var(--color-bg-elevated)))]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4 px-5 py-5 sm:px-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2 sm:flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "md" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-bold uppercase tracking-[0.16em] text-accent",
								children: [APP_ORG, " · Executive"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-2xl font-semibold tracking-tight sm:text-3xl",
								children: "Dashboard Pimpinan"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-fg-muted",
								children: [
									"Kondisi armada TA ",
									getAnggaranYear(),
									" · tanpa form input"
								]
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "bg-bg-elevated/80",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/kartu",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-3.5" }), "Cetak kartu armada"]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border/70 px-5 py-4 sm:px-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex flex-wrap items-end justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-fg-muted",
								children: "Serapan anggaran"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-2xl font-semibold tabular",
								children: [stats.progress, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
							progress: stats.progress,
							size: "lg"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-fg-muted",
							children: [
								"Realisasi ",
								formatRp(stats.totalTerpakai),
								" dari pagu ",
								formatRp(stats.totalAnggaran)
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Armada",
						value: `${stats.totalKendaraan}`,
						hint: "unit berpagu",
						icon: Car
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Pagu TA",
						value: formatRp(stats.totalAnggaran),
						icon: Wallet,
						tone: "accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Realisasi",
						value: formatRp(stats.totalTerpakai),
						icon: TrendingUp
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Kesehatan",
						value: `${avgHealth}`,
						hint: "skor rata-rata",
						icon: ShieldCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Over budget",
						value: String(stats.over),
						hint: stats.over ? formatRp(stats.totalKelebihan) : "aman",
						icon: TriangleAlert,
						tone: stats.over ? "danger" : "default"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KomponenTile, {
						title: "BBM",
						terpakai: stats.totalTerpakaiBbm,
						pagu: stats.totalPaguBbm,
						progress: stats.progressBbm,
						hint: `${formatNumber(bbm.liter)} liter · ${bbm.nota} nota · Jan–Agt`,
						href: "/bbm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KomponenTile, {
						title: "PKB / Pajak",
						terpakai: stats.totalTerpakaiPkb,
						pagu: stats.totalPaguPkb,
						progress: stats.totalPaguPkb > 0 ? Math.round(stats.totalTerpakaiPkb / stats.totalPaguPkb * 100) : 0,
						hint: `${pajakBad} pajak terlambat · ${stnkBad} STNK bermasalah`,
						href: "/pajak-stnk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KomponenTile, {
						title: "Pemeliharaan",
						terpakai: stats.totalTerpakaiPemeliharaan,
						pagu: stats.totalPaguPemeliharaan,
						progress: stats.totalPaguPemeliharaan > 0 ? Math.round(stats.totalTerpakaiPemeliharaan / stats.totalPaguPemeliharaan * 100) : 0,
						hint: `${risiko} unit prioritas · ${perhatian} perlu perhatian`,
						href: "/rekap"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Realisasi per bulan"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "BBM + pajak + pemeliharaan yang sudah diposting" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyBarChart, { data: monthData }) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Status pemakaian unit"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPieChart, { data: pieData }) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Komposisi belanja"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "BBM · PKB · pemeliharaan" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPieChart, { data: komponenPie }) })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Anggaran vs realisasi per kelompok"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBarChart, { data: catData }) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Unit biaya tertinggi"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "divide-y divide-border",
					children: mahal.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/kendaraan/$id",
						params: { id: v.id },
						className: "-mx-1 flex items-center justify-between rounded px-1 py-2.5 text-sm hover:bg-bg-subtle/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 truncate",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: v.plat
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-fg-muted",
								children: [" · ", v.merk]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 font-medium tabular",
							children: formatRp(v.terpakai)
						})]
					}, v.id))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fuel, { className: "size-4 text-accent" }), "BBM tertinggi"]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "divide-y divide-border",
					children: borosBbm.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/kendaraan/$id",
						params: { id: v.id },
						className: "-mx-1 flex items-center justify-between rounded px-1 py-2.5 text-sm hover:bg-bg-subtle/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: v.plat
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg-muted tabular",
							children: formatRp(v.terpakaiBbm)
						})]
					}, v.id))
				})] })]
			})
		]
	});
}
function Kpi({ label, value, hint, icon: Icon, tone = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "flex items-start justify-between gap-3 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold uppercase tracking-wide text-fg-muted",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 truncate text-xl font-semibold tabular",
					children: value
				}),
				hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-[11px] text-fg-subtle",
					children: hint
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("flex size-9 items-center justify-center rounded-md", {
				default: "bg-bg-subtle text-fg-muted",
				accent: "bg-accent-soft text-accent",
				success: "bg-success-soft text-success",
				danger: "bg-danger-soft text-danger"
			}[tone]),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
		})]
	}) });
}
function KomponenTile({ title, terpakai, pagu, progress, hint, href }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: href,
		className: "block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "h-full transition-colors hover:border-accent/50",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-3 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm font-semibold tabular text-accent",
							children: [progress, "%"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xl font-semibold tabular",
						children: formatRp(terpakai)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, { progress }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-fg-muted",
						children: [
							"Pagu ",
							formatRp(pagu),
							hint ? ` · ${hint}` : ""
						]
					})
				]
			})
		})
	});
}
export { PimpinanPage as component };
