import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Receipt, W as FileSpreadsheet, f as Square, p as SquareCheckBig, u as Trash2, w as Plus, y as Search } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as ReadOnlyBanner } from "./admin-only-B0OexaLN.mjs";
import { t as Badge } from "./badge-3Q_xYORV.mjs";
import { A as CardHeader, C as useCurrentUser, D as Card, Nt as waitForPersistWrite, O as CardContent, P as useAccess, Pt as Button, Z as SERVICE_KIND_LABELS, j as CardTitle, jt as useFleetStore, k as CardDescription, kt as usageKomponen, lt as getServiceKind } from "./router-Cld6oefr.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { t as Label } from "./label-5tlPGta7.mjs";
import { t as Textarea } from "./textarea-C8OGaib7.mjs";
import { t as StatCard } from "./stat-card-BES3i0VM.mjs";
import { r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { c as monthKey, i as formatDateShort, o as formatRp, t as MONTH_NAMES_ID } from "./format-CiD2fVjb.mjs";
import { f as usageAlreadyInBatch, l as perihalDefault, r as isEligiblePengajuan, s as nextPengajuanNomor, t as dateFromIsoDay } from "./pengajuan-fSjCaVwD.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/keuangan-jzC3eWQj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_LABEL = {
	draft: "Draft",
	diajukan: "Diajukan",
	selesai: "Selesai"
};
function KeuanganPage() {
	const navigate = useNavigate();
	const { canEdit, roleLabel } = useAccess();
	const user = useCurrentUser();
	const vehicles = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	const batches = useFleetStore((s) => s.financeBatches ?? []);
	const addFinanceBatch = useFleetStore((s) => s.addFinanceBatch);
	const deleteFinanceBatch = useFleetStore((s) => s.deleteFinanceBatch);
	const vehMap = (0, import_react.useMemo)(() => new Map(vehicles.map((v) => [v.id, v])), [vehicles]);
	const [q, setQ] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("pemeliharaan");
	const [month, setMonth] = (0, import_react.useState)("all");
	const [hideTaken, setHideTaken] = (0, import_react.useState)(true);
	const [selected, setSelected] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [perihal, setPerihal] = (0, import_react.useState)(perihalDefault());
	const [keterangan, setKeterangan] = (0, import_react.useState)("");
	const [tanggal, setTanggal] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const [busy, setBusy] = (0, import_react.useState)(false);
	const eligible = (0, import_react.useMemo)(() => {
		const needle = q.trim().toLowerCase();
		return usages.filter(isEligiblePengajuan).filter((u) => {
			const k = usageKomponen(u);
			if (kind === "pemeliharaan" && k !== "pemeliharaan") return false;
			if (kind === "bbm" && k !== "bbm") return false;
			if (month !== "all" && monthKey(u.tanggal) !== month) return false;
			if (hideTaken && usageAlreadyInBatch(u.id, batches)) return false;
			if (!needle) return true;
			const v = vehMap.get(u.vehicleId);
			return `${v?.plat ?? ""} ${v?.merk ?? ""} ${v?.jenis ?? ""} ${v?.pemegang ?? ""} ${u.nomorNota} ${u.jenisServis} ${u.bengkel}`.toLowerCase().includes(needle);
		}).sort((a, b) => (b.tanggal || "").localeCompare(a.tanggal || ""));
	}, [
		usages,
		kind,
		month,
		hideTaken,
		q,
		batches,
		vehMap
	]);
	const months = (0, import_react.useMemo)(() => {
		const year = getAnggaranYear();
		return Array.from({ length: 12 }, (_, i) => {
			return {
				key: `${year}-${String(i + 1).padStart(2, "0")}`,
				label: MONTH_NAMES_ID[i]
			};
		});
	}, []);
	const selectedUsages = (0, import_react.useMemo)(() => eligible.filter((u) => selected.has(u.id)), [eligible, selected]);
	const selectedTotal = selectedUsages.reduce((s, u) => s + (u.biaya || 0), 0);
	const selectedUnits = new Set(selectedUsages.map((u) => u.vehicleId)).size;
	const shown = eligible.slice(0, 250);
	function toggle(id) {
		setSelected((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	}
	function toggleVisible() {
		const ids = shown.map((u) => u.id);
		const allOn = ids.every((id) => selected.has(id));
		setSelected((prev) => {
			const next = new Set(prev);
			if (allOn) ids.forEach((id) => next.delete(id));
			else ids.forEach((id) => next.add(id));
			return next;
		});
	}
	async function buatPengajuan() {
		if (!canEdit) {
			toast.error("Hanya operator / admin yang boleh membuat pengajuan");
			return;
		}
		if (selectedUsages.length === 0) {
			toast.error("Pilih minimal satu nota");
			return;
		}
		setBusy(true);
		try {
			const nomor = nextPengajuanNomor(useFleetStore.getState().financeBatches ?? [], dateFromIsoDay(tanggal));
			const id = addFinanceBatch({
				nomor,
				tanggal,
				perihal: perihal.trim() || perihalDefault(),
				keterangan: keterangan.trim(),
				usageIds: selectedUsages.map((u) => u.id),
				diajukanOleh: user?.displayName || user?.primaryEmail || "",
				status: "draft"
			});
			await waitForPersistWrite();
			toast.success("Surat pengajuan dibuat", { description: nomor });
			await navigate({
				to: "/keuangan/$batchId",
				params: { batchId: id }
			});
		} finally {
			setBusy(false);
		}
	}
	const diajukanN = batches.filter((b) => b.status === "diajukan").length;
	const draftN = batches.filter((b) => b.status === "draft").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-wider text-accent",
						children: "Bagian keuangan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl font-semibold tracking-tight",
						children: "Pengajuan Keuangan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-2xl text-sm text-fg-muted",
						children: "Pilih nota pemeliharaan / BBM, lalu buat surat pengajuan. Halaman pertama memuat daftar unit yang diajukan; halaman berikutnya bukti perbaikan dan lampiran nota."
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pengajuan tersimpan",
						value: `${batches.length}`,
						hint: `${draftN} draft · ${diajukanN} sudah diajukan`,
						icon: Receipt,
						tone: "accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Nota siap diajukan",
						value: `${eligible.length}`,
						hint: kind === "semua" ? "Pemeliharaan + BBM" : kind === "bbm" ? "BBM" : "Pemeliharaan",
						icon: FileSpreadsheet
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Dipilih sekarang",
						value: formatRp(selectedTotal),
						hint: `${selectedUsages.length} nota · ${selectedUnits} unit`,
						icon: SquareCheckBig,
						tone: "success"
					})
				]
			}),
			batches.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Surat yang sudah dibuat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Buka surat untuk cetak atau lanjut ke bukti perbaikan." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "space-y-0 divide-y divide-border",
				children: batches.slice().sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")).map((b) => {
					const n = b.usageIds.length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-sm font-semibold",
									children: b.nomor
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-sm text-fg-muted",
									children: [
										formatDateShort(b.tanggal),
										" · ",
										n,
										" nota · ",
										b.perihal
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: b.status === "diajukan" ? "success" : b.status === "selesai" ? "info" : "default",
								children: STATUS_LABEL[b.status]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "accent",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/keuangan/$batchId",
									params: { batchId: b.id },
									children: "Buka surat"
								})
							}),
							canEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon-sm",
								variant: "ghost",
								"aria-label": "Hapus pengajuan",
								onClick: () => {
									if (!window.confirm(`Hapus ${b.nomor}?`)) return;
									deleteFinanceBatch(b.id);
									toast.success("Pengajuan dihapus");
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
							})
						]
					}, b.id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Buat pengajuan baru" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
				"Peran Anda: ",
				roleLabel,
				". Centang nota yang akan diajukan ke bagian keuangan."
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tgl-pengajuan",
								children: "Tanggal surat"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tgl-pengajuan",
								type: "date",
								value: tanggal,
								onChange: (e) => setTanggal(e.target.value),
								disabled: !canEdit
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 sm:col-span-2 lg:col-span-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "perihal",
								children: "Perihal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "perihal",
								value: perihal,
								onChange: (e) => setPerihal(e.target.value),
								disabled: !canEdit
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "ket-pengajuan",
							children: "Keterangan (opsional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "ket-pengajuan",
							rows: 2,
							value: keterangan,
							onChange: (e) => setKeterangan(e.target.value),
							disabled: !canEdit,
							placeholder: "Misal: tagihan servis Agustus 2026 bengkel Darmajaya"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							[
								"pemeliharaan",
								"bbm",
								"semua"
							].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: kind === k ? "accent" : "outline",
								onClick: () => setKind(k),
								children: k === "pemeliharaan" ? "Pemeliharaan" : k === "bbm" ? "BBM" : "Semua"
							}, k)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-8 rounded-[var(--radius-xs)] border border-border-strong bg-bg-elevated px-2 text-xs",
								value: month,
								onChange: (e) => setMonth(e.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "Semua bulan"
								}), months.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: m.key,
									children: m.label
								}, m.key))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-1.5 text-xs text-fg-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: hideTaken,
									onChange: (e) => setHideTaken(e.target.checked)
								}), "Sembunyikan yang sudah masuk surat lain"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative min-w-[12rem] flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-fg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "h-8 pl-8",
									placeholder: "Cari plat, nota, bengkel…",
									value: q,
									onChange: (e) => setQ(e.target.value)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto rounded-[var(--radius-md)] border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border bg-bg-subtle/70 text-left text-[11px] uppercase tracking-wide text-fg-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "w-10 px-2 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: toggleVisible,
											className: "p-1",
											"aria-label": "Pilih tampilan",
											children: shown.length > 0 && shown.every((u) => selected.has(u.id)) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "size-4 text-accent" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "Tgl"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "Unit"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "Pekerjaan"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 font-medium",
										children: "Nota / bengkel"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-2 py-2 text-right font-medium",
										children: "Nilai"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [shown.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 6,
								className: "px-3 py-8 text-center text-sm text-fg-muted",
								children: "Tidak ada nota yang cocok dengan saringan."
							}) }), shown.map((u) => {
								const v = vehMap.get(u.vehicleId);
								const taken = usageAlreadyInBatch(u.id, batches);
								const on = selected.has(u.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "cursor-pointer border-b border-border/70 hover:bg-bg-subtle/60",
									onClick: () => toggle(u.id),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-2 py-2",
											children: on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "size-4 text-accent" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4 text-fg-muted" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "whitespace-nowrap px-2 py-2 text-xs",
											children: formatDateShort(u.tanggal)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-2 py-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono text-xs font-semibold",
												children: v?.plat ?? "—"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-fg-muted",
												children: [
													v?.merk,
													" ",
													v?.jenis
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-2 py-2 text-xs",
											children: [SERVICE_KIND_LABELS[getServiceKind(u)], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 block text-fg-muted",
												children: u.jenisServis
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-2 py-2 text-xs",
											children: [
												u.nomorNota || "—",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 block text-fg-muted",
													children: u.bengkel || "—"
												}),
												taken ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "mt-0.5 block text-[10px] text-warning",
													children: ["Sudah di ", taken.nomor]
												}) : null
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-2 py-2 text-right text-xs font-medium tabular",
											children: formatRp(u.biaya)
										})
									]
								}, u.id);
							})] })]
						})
					}),
					eligible.length > shown.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-fg-muted",
						children: [
							"Menampilkan ",
							shown.length,
							" dari ",
							eligible.length,
							" nota. Persempit saringan untuk melihat sisanya."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 rounded-[var(--radius-md)] border border-accent/30 bg-accent-soft/40 p-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold",
									children: [selectedUsages.length, " nota"]
								}),
								" · ",
								selectedUnits,
								" unit ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold tabular",
									children: formatRp(selectedTotal)
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "accent",
							disabled: !canEdit || busy || selectedUsages.length === 0,
							onClick: () => void buatPengajuan(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Buat surat pengajuan"]
						})]
					})
				]
			})] })
		]
	});
}
export { KeuanganPage as component };
