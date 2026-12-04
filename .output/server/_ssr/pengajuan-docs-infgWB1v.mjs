import { t as KopSurat } from "./kop-surat-BYlsmWC8.mjs";
import { t as SparePartTable } from "./spare-parts-picker-BJ7Dif_1.mjs";
import { t as ATTACHMENT_KIND_LABELS } from "./workflow-Cre1Sbi-.mjs";
import { a as formatNumber, i as formatDateShort, o as formatRp, r as formatDate } from "./format-CiD2fVjb.mjs";
import { a as kotaSuratTanggal, c as pengajuanTotal, d as terbilangRp, i as kodeRekeningPengajuan, n as groupPengajuanByUnit, o as lampiranCount } from "./pengajuan-fSjCaVwD.mjs";
import { Ft as APP_COPYRIGHT, Lt as APP_ORG, Rt as CATEGORY_LABELS, Z as SERVICE_KIND_LABELS } from "./router-Cld6oefr.mjs";
import { n as cn } from "./anggaran-year-Bh9zDz2w.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/pengajuan-docs-infgWB1v.js
var import_jsx_runtime = require_jsx_runtime();
function MetaRow({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[6.5rem_1fr] gap-x-2 text-[13px] leading-snug sm:grid-cols-[7.5rem_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[#5b6b60]",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[#5b6b60]",
			children: ": "
		}), value] })]
	});
}
function SuratPengajuanSheet({ batch, lines }) {
	const units = groupPengajuanByUnit(lines);
	const total = pengajuanTotal(lines);
	const rek = kodeRekeningPengajuan(units);
	const nLampiran = lampiranCount(lines);
	const lampiranLabel = nLampiran > 0 ? `${nLampiran} berkas digital + rincian bukti perbaikan` : "1 berkas rincian bukti perbaikan";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "print-sheet overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white text-[#102017] shadow-sm print:rounded-none print:border-0 print:shadow-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KopSurat, { title: "Surat Pengajuan ke Bagian Keuangan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 px-5 py-5 sm:px-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaRow, {
								label: "Nomor",
								value: batch.nomor
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaRow, {
								label: "Sifat",
								value: "Biasa"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaRow, {
								label: "Lampiran",
								value: lampiranLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaRow, {
								label: "Perihal",
								value: batch.perihal || "Pengajuan pembayaran"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-right text-[13px] text-[#3d4a42]",
						children: kotaSuratTanggal(batch.tanggal)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[13px] leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Yth. Kasubag Umum dan Keuangan" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: APP_ORG }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "di Tempat" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 text-[13px] leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dengan hormat," }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Bersama ini kami ajukan pembayaran atas pekerjaan pemeliharaan dan/atau pengisian BBM kendaraan dinas, dengan daftar unit yang diajukan sebagai berikut:" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse text-[12px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-y border-[#c5d4c8] bg-[#f3f5f7] text-left text-[10px] uppercase tracking-wide text-[#5b6b60]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "No"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "No. Polisi"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "Unit"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "Pemegang"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "Jenis pekerjaan"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 text-right font-medium",
										children: "Nota"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 text-right font-medium",
										children: "Nilai"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [units.map((u, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-[#e2e8e4] align-top",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-1.5 tabular",
										children: i + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-1.5 font-mono font-semibold",
										children: u.plat
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-2 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium",
											children: [
												u.merk,
												" ",
												u.jenis
											]
										}), u.kategori ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-0.5 block text-[10px] text-[#5b6b60]",
											children: CATEGORY_LABELS[u.kategori]
										}) : null]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-1.5",
										children: u.pemegang || "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-1.5",
										children: u.pekerjaan
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-1.5 text-right tabular",
										children: u.nota
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-1.5 text-right tabular font-medium",
										children: formatRp(u.nilai)
									})
								]
							}, u.vehicleId)), units.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								className: "px-2 py-6 text-center text-[#5b6b60]",
								children: "Belum ada unit pada pengajuan ini."
							}) })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t-2 border-[#12363a] text-[13px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										colSpan: 5,
										className: "px-2 py-2 font-semibold",
										children: [
											"Jumlah ",
											units.length,
											" unit · ",
											lines.length,
											" nota"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-2 text-right tabular",
										children: lines.length
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-2 py-2 text-right font-semibold tabular",
										children: formatRp(total)
									})
								]
							}) })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[var(--radius-md)] border border-[#c5d4c8] bg-[#f7faf8] px-4 py-3 text-[13px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#5b6b60]",
							children: "Kode rekening · "
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: rek
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#5b6b60]",
								children: "Nilai pengajuan · "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold tabular",
								children: formatRp(total)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 italic",
							children: ["Terbilang: ", terbilangRp(total)]
						})
					]
				}),
				batch.keterangan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[13px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#5b6b60]",
						children: "Keterangan: "
					}), batch.keterangan]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[13px] leading-relaxed",
					children: "Bukti perbaikan, rincian suku cadang / liter BBM, nota bengkel, dan lampiran tertera pada halaman berikutnya. Demikian pengajuan ini kami sampaikan. Atas perhatian dan kerja samanya diucapkan terima kasih."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-6 pt-4 text-center text-[12px] sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[#5b6b60]",
								children: "Pemohon"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Pengurus Armada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-t border-dashed border-[#9aafa2] pt-1 font-medium",
								children: batch.diajukanOleh || "(nama jelas)"
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:block print:block",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[#5b6b60]",
									children: "Mengetahui"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: "Kasubag Umum & Keuangan"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "border-t border-dashed border-[#9aafa2] pt-1",
									children: "(................................)"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[#5b6b60]",
								children: "Menyetujui"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Kepala Dinas Perhubungan"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "border-t border-dashed border-[#9aafa2] pt-1",
								children: "(................................)"
							})
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[10px] text-[#6b7a70]",
					children: [
						"Halaman 1 dari 2 · Surat pengajuan · ",
						batch.nomor,
						" · ",
						APP_COPYRIGHT
					]
				})
			]
		})]
	});
}
function LampiranSlots({ line }) {
	const files = line.usage.attachments ?? [];
	if (files.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-3 gap-2",
		children: [
			"Nota bengkel",
			"SPK / kuitansi",
			"Foto kendaraan"
		].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-28 flex-col items-center justify-center rounded-[var(--radius-sm)] border border-dashed border-[#9aafa2] bg-[#f7faf8] text-center text-[10px] text-[#5b6b60]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-[#3d4a42]",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lampirkan di sini" })]
		}, label))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
		children: files.map((f) => f.mime.startsWith("image/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "overflow-hidden rounded-[var(--radius-sm)] border border-[#c5d4c8]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: f.dataUrl,
				alt: f.name,
				className: "h-36 w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
				className: "px-2 py-1 text-[10px] text-[#5b6b60]",
				children: [
					ATTACHMENT_KIND_LABELS[f.kind],
					" · ",
					f.name
				]
			})]
		}, f.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: f.dataUrl,
			download: f.name,
			className: "flex h-28 items-center justify-center rounded-[var(--radius-sm)] border border-[#c5d4c8] bg-[#f7faf8] px-2 text-center text-[11px]",
			children: [
				ATTACHMENT_KIND_LABELS[f.kind],
				" · ",
				f.name
			]
		}, f.id))
	});
}
function BuktiPerbaikanSheet({ batch, lines }) {
	const units = groupPengajuanByUnit(lines);
	const total = pengajuanTotal(lines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "print-sheet overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white text-[#102017] shadow-sm print:rounded-none print:border-0 print:shadow-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KopSurat, { title: "Bukti Perbaikan & Lampiran Nota" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5 px-5 py-5 sm:px-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-2 text-[13px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0d6e4f]",
							children: "Lampiran surat pengajuan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: batch.nomor
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[#5b6b60]",
							children: batch.perihal
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-right text-[#3d4a42]",
						children: [
							units.length,
							" unit · ",
							lines.length,
							" nota · ",
							formatRp(total)
						]
					})]
				}),
				units.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "bukti-card break-inside-avoid space-y-3 rounded-[var(--radius-md)] border border-[#c5d4c8] p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex flex-wrap items-center gap-3 border-b border-[#e2e8e4] pb-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "plat-box rounded-md border-2 border-[#111] bg-[#f4eed4] px-3 py-1.5 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[8px] font-semibold tracking-[0.18em] text-[#5b5344]",
									children: "NO. POLISI"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-lg font-bold tracking-wide",
									children: unit.plat
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold",
									children: [
										unit.merk,
										" ",
										unit.jenis
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[12px] text-[#5b6b60]",
									children: [unit.pemegang || "—", unit.kategori ? ` · ${CATEGORY_LABELS[unit.kategori]}` : ""]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-right text-[13px] font-semibold tabular",
								children: formatRp(unit.nilai)
							})
						]
					}), unit.lines.map((line) => {
						const u = line.usage;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 border-t border-dashed border-[#d7e2da] pt-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-2 text-[12px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-medium",
										children: [
											SERVICE_KIND_LABELS[line.kind],
											" · ",
											u.jenisServis || "—"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[#5b6b60]",
										children: [
											formatDateShort(u.tanggal),
											u.nomorNota ? ` · Nota ${u.nomorNota}` : "",
											u.bengkel ? ` · ${u.bengkel}` : "",
											u.kilometer ? ` · ${formatNumber(u.kilometer)} km` : ""
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold tabular",
										children: formatRp(u.biaya)
									})]
								}),
								line.komponen === "bbm" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "rounded-[var(--radius-sm)] bg-[#e6f3ee] px-3 py-2 text-[12px]",
									children: [
										"BBM ",
										u.literBbm ? `${formatNumber(u.literBbm)} liter` : "—",
										u.literBbm && u.biaya ? ` × ${formatRp(Math.round(u.biaya / u.literBbm))} / liter` : "",
										u.keterangan ? ` · ${u.keterangan}` : ""
									]
								}) : line.spare.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SparePartTable, {
									lines: line.spare,
									notaTotal: u.biaya
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px] text-[#5b6b60]",
									children: u.keterangan || "Tidak ada rincian suku cadang pada nota ini."
								}),
								u.keterangan && line.spare.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[12px] text-[#5b6b60]",
									children: ["Catatan: ", u.keterangan]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LampiranSlots, { line })
							]
						}, u.id);
					})]
				}, unit.vehicleId)),
				units.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-sm text-[#5b6b60]",
					children: "Belum ada bukti pada pengajuan ini."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[10px] text-[#6b7a70]",
					children: [
						"Halaman 2 · Bukti perbaikan · ",
						batch.nomor,
						" · dicetak ",
						formatDate((/* @__PURE__ */ new Date()).toISOString()),
						" ",
						"· ",
						APP_COPYRIGHT
					]
				})
			]
		})]
	});
}
function PengajuanToolbar({ className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("no-print flex flex-wrap items-center gap-2", className),
		children
	});
}
export { PengajuanToolbar as n, SuratPengajuanSheet as r, BuktiPerbaikanSheet as t };
