import { t as KopSurat } from "./kop-surat-BYlsmWC8.mjs";
import { t as BudgetBar } from "./budget-bar-DC4yxjT8.mjs";
import { t as DueBadge } from "./due-badge-C8MEif-T.mjs";
import { t as StatusBadge } from "./status-badge-C7ROOwUO.mjs";
import { t as Badge } from "./badge-3Q_xYORV.mjs";
import { a as formatNumber, i as formatDateShort, o as formatRp } from "./format-CiD2fVjb.mjs";
import { n as cn, r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { Ft as APP_COPYRIGHT, Rt as CATEGORY_LABELS, Z as SERVICE_KIND_LABELS, bt as normalizeSpareLines, lt as getServiceKind, rt as dueCountdownText } from "./router-Cld6oefr.mjs";
import { t as SparePartTable } from "./spare-parts-picker-BJ7Dif_1.mjs";
import { i as pemeliharaanUsagesOf, n as bbmTotals, r as pemeliharaanTotal, t as bbmMonthlyRows } from "./usage-split-DrT6kEUK.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/vehicle-kartu-BVGQvk9X.js
var import_jsx_runtime = require_jsx_runtime();
function VehicleKartu({ vehicle, usages, className }) {
	const year = getAnggaranYear();
	const months = bbmMonthlyRows(usages, vehicle.id);
	const bbm = bbmTotals(months);
	const peliharaList = pemeliharaanUsagesOf(usages, vehicle.id);
	const pelihara = pemeliharaanTotal(usages, vehicle.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("kartu-sheet overflow-hidden rounded-[var(--radius-lg)] border border-border bg-bg-elevated text-fg shadow-sm print:break-after-page print:shadow-none", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KopSurat, { plat: vehicle.plat }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 px-5 py-4 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ident, {
						label: "Merk / jenis",
						value: `${vehicle.merk} ${vehicle.jenis}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ident, {
						label: "Tahun",
						value: String(vehicle.tahun)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ident, {
						label: "Pemegang",
						value: vehicle.pemegang || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ident, {
						label: "Kelompok",
						value: CATEGORY_LABELS[vehicle.kategori]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 px-5 pb-4 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaguBox, {
						label: "BBM",
						terpakai: vehicle.terpakaiBbm,
						pagu: vehicle.paguBbm,
						progress: vehicle.progressBbm,
						hint: `${formatNumber(bbm.liter)} liter · ${bbm.nota} nota`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaguBox, {
						label: "PKB / Pajak",
						terpakai: vehicle.terpakaiPkb,
						pagu: vehicle.paguPkb,
						progress: vehicle.progressPkb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaguBox, {
						label: "Pemeliharaan",
						terpakai: vehicle.terpakaiPemeliharaan,
						pagu: vehicle.paguPemeliharaan,
						progress: vehicle.progressPemeliharaan,
						hint: `${pelihara.nota} nota`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaguBox, {
						label: "Total unit",
						terpakai: vehicle.terpakai,
						pagu: vehicle.anggaran,
						progress: vehicle.progress,
						hint: `Sisa ${formatRp(vehicle.sisa)}`,
						tone: "total"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 px-5 pb-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DueBox, {
					title: "Pajak tahunan",
					date: vehicle.pajakJatuhTempo,
					paid: vehicle.pajakSudahBayar,
					status: vehicle.pajakStatus
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DueBox, {
					title: "STNK 5 tahunan",
					date: vehicle.stnkJatuhTempo,
					paid: vehicle.stnkSudahBayar,
					status: vehicle.stnkStatus
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-0 border-t border-border lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "border-b border-border p-5 lg:border-b-0 lg:border-r",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-end justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-bold uppercase tracking-[0.14em] text-accent",
							children: "Riwayat BBM"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-fg-muted",
							children: [
								"Januari–Agustus ",
								year,
								" · liter × harga/liter"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold tabular",
							children: formatRp(bbm.biaya)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border text-left text-[10px] uppercase tracking-wide text-fg-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 font-medium",
										children: "Bulan"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 font-medium",
										children: "Jenis"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 text-right font-medium",
										children: "Liter"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 text-right font-medium",
										children: "Rp/ltr"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-1.5 text-right font-medium",
										children: "Biaya"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: months.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1.5 font-medium",
										children: m.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1.5 text-fg-muted",
										children: m.nota ? m.jenis || "BBM" : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1.5 text-right tabular",
										children: m.liter ? formatNumber(m.liter) : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1.5 text-right tabular text-fg-muted",
										children: m.hargaPerLiter ? formatNumber(m.hargaPerLiter) : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-1.5 text-right tabular font-medium",
										children: m.biaya ? formatRp(m.biaya) : "—"
									})
								]
							}, m.key)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 font-semibold",
										colSpan: 2,
										children: "Total"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 text-right tabular font-semibold",
										children: formatNumber(bbm.liter)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 text-right tabular font-semibold",
										children: formatRp(bbm.biaya)
									})
								]
							}) })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-end justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-bold uppercase tracking-[0.14em] text-accent",
							children: "Riwayat pemeliharaan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-fg-muted",
							children: ["Servis, perbaikan, suku cadang · TA ", year]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold tabular",
							children: formatRp(pelihara.biaya)
						})]
					}), peliharaList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-sm text-fg-muted",
						children: "Belum ada nota pemeliharaan."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-[28rem] space-y-4 overflow-y-auto print:max-h-none print:overflow-visible",
						children: peliharaList.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[var(--radius-sm)] border border-border p-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-1.5 flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: u.jenisServis
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-fg-muted",
									children: [
										formatDateShort(u.tanggal),
										u.bengkel ? ` · ${u.bengkel}` : "",
										` · ${SERVICE_KIND_LABELS[getServiceKind(u)]}`
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "shrink-0 text-sm font-semibold tabular",
									children: formatRp(u.biaya)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SparePartTable, {
								lines: normalizeSpareLines(u.sparePartLines, u.spareParts),
								notaTotal: u.biaya,
								compact: true
							})]
						}, u.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "flex flex-wrap items-center justify-between gap-2 border-t border-border bg-bg-subtle px-5 py-2.5 text-[11px] text-fg-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2",
					children: ["Status ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: vehicle.status })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Dicetak ",
					formatDateShort((/* @__PURE__ */ new Date()).toISOString()),
					" · ",
					APP_COPYRIGHT
				] })]
			})
		]
	});
}
function Ident({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-[10px] font-semibold uppercase tracking-wide text-fg-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-0.5 text-sm font-semibold leading-snug text-fg",
		children: value
	})] });
}
function PaguBox({ label, terpakai, pagu, progress, hint, tone }) {
	const total = tone === "total";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("rounded-[var(--radius-md)] border p-3", total ? "border-[#0d6e4f] bg-[#0d6e4f] text-white" : "border-border bg-bg-subtle text-fg"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("text-[10px] font-semibold uppercase tracking-wide", total ? "text-white/85" : "text-fg-muted"),
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-1 text-base font-semibold tabular", total ? "text-white" : "text-fg"),
				children: formatRp(terpakai)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: cn("text-[11px]", total ? "text-white/85" : "text-fg-muted"),
				children: [
					"dari ",
					formatRp(pagu),
					" · ",
					progress,
					"%"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
					progress,
					size: "sm",
					showLabel: false
				})
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-1 text-[10px]", total ? "text-white/80" : "text-fg-muted"),
				children: hint
			})
		]
	});
}
function DueBox({ title, date, paid, status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border bg-bg-subtle px-3 py-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] font-semibold uppercase tracking-wide text-fg-muted",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-fg",
				children: formatDateShort(date)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-fg-muted",
				children: paid ? "Lunas" : dueCountdownText(date)
			})
		] }), paid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
			variant: "success",
			children: "Lunas"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DueBadge, {
			status,
			compact: true
		})]
	});
}
export { VehicleKartu as t };
