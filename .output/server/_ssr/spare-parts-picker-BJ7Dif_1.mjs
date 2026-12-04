import { u as Trash2, w as Plus } from "../_libs/lucide-react.mjs";
import { Et as spareLinesTotal, Pt as Button, at as emptySpareLine, yt as lineJumlah, zt as SPARE_PART_OPTIONS } from "./router-Cld6oefr.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { o as formatRp } from "./format-CiD2fVjb.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/spare-parts-picker-BJ7Dif_1.js
var import_jsx_runtime = require_jsx_runtime();
function SparePartsPicker({ value, onChange }) {
	function update(i, patch) {
		onChange(value.map((row, idx) => {
			if (idx !== i) return row;
			const next = {
				...row,
				...patch
			};
			next.jumlah = lineJumlah(next);
			return next;
		}));
	}
	const total = spareLinesTotal(value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-[var(--radius-md)] border border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border bg-bg-subtle/70 text-left text-[11px] uppercase tracking-wide text-fg-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "min-w-[16rem] px-3 py-2.5 font-medium",
								children: "Spare part"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-20 px-2 py-2.5 font-medium",
								children: "Vol"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-24 px-2 py-2.5 font-medium",
								children: "Satuan"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-32 px-2 py-2.5 text-right font-medium",
								children: "Harga satuan"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-32 px-2 py-2.5 text-right font-medium",
								children: "Jumlah"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "w-12 px-2 py-2.5" })
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [value.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 6,
						className: "px-3 py-4 text-center text-xs text-fg-muted",
						children: "Belum ada rincian. Tambah baris atau pilih suku cadang umum."
					}) }), value.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border/70",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "h-10",
									list: "spare-part-options",
									placeholder: "Nama suku cadang / jasa",
									value: row.name,
									onChange: (e) => update(i, { name: e.target.value })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-1.5 py-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "h-10",
									inputMode: "decimal",
									value: row.qty || "",
									onChange: (e) => update(i, { qty: Number(e.target.value.replace(",", ".")) || 0 })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-1.5 py-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "h-10",
									placeholder: "pcs",
									value: row.satuan,
									onChange: (e) => update(i, { satuan: e.target.value })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-1.5 py-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "h-10 text-right",
									inputMode: "numeric",
									placeholder: "0",
									value: row.hargaSatuan ? String(row.hargaSatuan) : "",
									onChange: (e) => update(i, { hargaSatuan: Number(e.target.value.replace(/\D/g, "")) || 0 })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-1.5 text-right text-sm font-medium tabular",
								children: row.jumlah ? formatRp(row.jumlah) : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-1 py-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									size: "icon-sm",
									variant: "ghost",
									onClick: () => onChange(value.filter((_, idx) => idx !== i)),
									"aria-label": "Hapus baris",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
								})
							})
						]
					}, i))] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
				id: "spare-part-options",
				children: SPARE_PART_OPTIONS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: p }, p))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					size: "sm",
					variant: "outline",
					onClick: () => onChange([...value, emptySpareLine()]),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" }), "Tambah baris"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [
						"Total suku cadang",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold tabular",
							children: total ? formatRp(total) : "—"
						})
					]
				})]
			})
		]
	});
}
function SparePartTable({ lines, notaTotal, compact }) {
	if (!lines.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-fg-muted",
		children: "Tidak ada rincian suku cadang."
	});
	const total = spareLinesTotal(lines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full text-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border text-left text-[10px] uppercase tracking-wide text-fg-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-1 font-medium",
							children: "Uraian"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-1 text-right font-medium",
							children: "Vol"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-1 font-medium",
							children: "Sat"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-1 text-right font-medium",
							children: "Harga"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-1 text-right font-medium",
							children: "Jumlah"
						})
					]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border/50 align-top",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: compact ? "max-w-[14rem] truncate py-1" : "py-1",
							children: l.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-1 text-right tabular",
							children: l.qty
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-1 text-fg-muted",
							children: l.satuan
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-1 text-right tabular",
							children: l.hargaSatuan ? formatRp(l.hargaSatuan) : "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-1 text-right tabular font-medium",
							children: l.jumlah ? formatRp(l.jumlah) : "—"
						})
					]
				}, `${l.name}-${i}`)) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tfoot", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "pt-1.5 font-semibold",
					colSpan: 4,
					children: "Jumlah"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "pt-1.5 text-right font-semibold tabular",
					children: formatRp(total || notaTotal || 0)
				})] }), notaTotal != null && total > 0 && total !== notaTotal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "text-fg-muted",
					colSpan: 4,
					children: "Memotong pagu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "text-right tabular text-fg-muted",
					children: formatRp(notaTotal)
				})] })] })
			]
		})
	});
}
export { SparePartsPicker as n, SparePartTable as t };
