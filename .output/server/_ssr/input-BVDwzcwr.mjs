import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { ct as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as BudgetBar } from "./budget-bar-DC4yxjT8.mjs";
import { n as SparePartsPicker } from "./spare-parts-picker-BJ7Dif_1.mjs";
import { t as RevisiLink } from "./revisi-link-CUJScslN.mjs";
import { A as CardHeader, At as useFleetHydrated, C as useCurrentUser, D as Card, E as upsertServerUsage, Et as spareLinesTotal, F as useCanEdit, H as BBM_JENIS_LIST, I as useIsAdmin, Nt as waitForPersistWrite, O as CardContent, P as useAccess, Pt as Button, Q as SERVICE_TYPE_BY_KIND, R as ALL_SERVICE_TYPES, S as Route, U as BBM_JENIS_SERVICE, V as BBM_JENIS_LABELS, Z as SERVICE_KIND_LABELS, bt as normalizeSpareLines, j as CardTitle, jt as useFleetStore, k as CardDescription, lt as getServiceKind, mt as inferBbmJenisFromUsage, ut as getVehicleStats } from "./router-Cld6oefr.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { t as Label } from "./label-5tlPGta7.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CHNWh26B.mjs";
import { t as Textarea } from "./textarea-C8OGaib7.mjs";
import { o as formatRp } from "./format-CiD2fVjb.mjs";
import { r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { n as logAudit } from "./audit.fns-D7vtqpQt.mjs";
import { t as ReadOnlyBanner } from "./admin-only-B0OexaLN.mjs";
import { t as HapusPengisianAdmin } from "./hapus-pengisian-n1GVFEcO.mjs";
import { n as AttachmentPicker } from "./attachment-picker-Ca0ruMDt.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/input-BVDwzcwr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KINDS = Object.keys(SERVICE_TYPE_BY_KIND);
function digits(v) {
	return Number(String(v).replace(/\D/g, "")) || 0;
}
function InputPemakaianPage() {
	const navigate = useNavigate();
	const { vehicleId: preselect, usageId } = Route.useSearch();
	const hydrated = useFleetHydrated();
	const vehicles = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	const addUsage = useFleetStore((s) => s.addUsage);
	const updateUsage = useFleetStore((s) => s.updateUsage);
	const bbmHarga = useFleetStore((s) => s.bbmHarga);
	const isAdmin = useIsAdmin();
	const canEdit = useCanEdit();
	const { roleLabel } = useAccess();
	const user = useCurrentUser();
	const editing = (0, import_react.useMemo)(() => usageId ? usages.find((u) => u.id === usageId) ?? null : null, [usages, usageId]);
	const isRevise = Boolean(usageId);
	const [attachments, setAttachments] = (0, import_react.useState)([]);
	const [asDraft, setAsDraft] = (0, import_react.useState)(false);
	const [vehicleId, setVehicleId] = (0, import_react.useState)(preselect ?? "");
	const [tanggal, setTanggal] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const [kind, setKind] = (0, import_react.useState)("servis");
	const [jenisServis, setJenisServis] = (0, import_react.useState)(SERVICE_TYPE_BY_KIND.servis[0]);
	const [jenisBbm, setJenisBbm] = (0, import_react.useState)("pertamax");
	const [nomorNota, setNomorNota] = (0, import_react.useState)("");
	const [biaya, setBiaya] = (0, import_react.useState)("");
	const [literBbm, setLiterBbm] = (0, import_react.useState)("");
	const [hargaLiter, setHargaLiter] = (0, import_react.useState)("");
	const [spareLines, setSpareLines] = (0, import_react.useState)([]);
	const [bengkel, setBengkel] = (0, import_react.useState)("Bengkel Umum Dishub");
	const [kilometer, setKilometer] = (0, import_react.useState)("");
	const [keterangan, setKeterangan] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const loadedFor = (0, import_react.useRef)(null);
	function fillFromUsage(u) {
		const k = getServiceKind(u);
		setVehicleId(u.vehicleId);
		setTanggal(u.tanggal?.slice(0, 10) || "");
		setKind(k);
		setJenisServis(u.jenisServis || "");
		const bbm = inferBbmJenisFromUsage(u);
		setJenisBbm(bbm);
		setNomorNota(u.nomorNota || "");
		setBiaya(u.biaya ? String(u.biaya) : "");
		const ltr = u.literBbm || 0;
		setLiterBbm(ltr ? String(ltr) : "");
		setHargaLiter(ltr > 0 && u.biaya ? String(Math.round(u.biaya / ltr)) : "");
		setBengkel(u.bengkel || (k === "bbm" ? "SPBU Pertamina" : ""));
		setKilometer(u.kilometer ? String(u.kilometer) : "");
		setKeterangan(u.keterangan || "");
		setSpareLines(normalizeSpareLines(u.sparePartLines, u.spareParts));
		setAttachments(u.attachments ?? []);
		setAsDraft(u.workflow === "draft");
	}
	(0, import_react.useEffect)(() => {
		if (!usageId) {
			if (loadedFor.current) {
				loadedFor.current = null;
				setTanggal((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
				setKind("servis");
				setJenisServis(SERVICE_TYPE_BY_KIND.servis[0]);
				setNomorNota("");
				setBiaya("");
				setLiterBbm("");
				setHargaLiter("");
				setSpareLines([]);
				setBengkel("Bengkel Umum Dishub");
				setKilometer("");
				setKeterangan("");
				setAttachments([]);
				setAsDraft(false);
				if (preselect) setVehicleId(preselect);
			}
			return;
		}
		if (loadedFor.current === usageId) return;
		if (!editing) return;
		loadedFor.current = usageId;
		fillFromUsage(editing);
	}, [
		usageId,
		editing,
		preselect
	]);
	(0, import_react.useEffect)(() => {
		if (preselect && !usageId) setVehicleId(preselect);
	}, [preselect, usageId]);
	(0, import_react.useEffect)(() => {
		if (isRevise) return;
		const options = SERVICE_TYPE_BY_KIND[kind];
		if (!options.includes(jenisServis)) setJenisServis(options[0]);
	}, [
		kind,
		jenisServis,
		isRevise
	]);
	const selected = (0, import_react.useMemo)(() => vehicles.find((v) => v.id === vehicleId), [vehicles, vehicleId]);
	const stats = selected ? getVehicleStats(selected, usages) : null;
	const sortedVehicles = (0, import_react.useMemo)(() => [...vehicles].sort((a, b) => a.plat.localeCompare(b.plat, "id")), [vehicles]);
	const vehicleHistory = (0, import_react.useMemo)(() => {
		if (!vehicleId || isRevise) return [];
		return usages.filter((u) => u.vehicleId === vehicleId).sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 4);
	}, [
		usages,
		vehicleId,
		isRevise
	]);
	const isBbm = kind === "bbm";
	const isPajak = kind === "pajak";
	const literNum = Number(String(literBbm).replace(",", ".")) || 0;
	const hargaNum = Number(hargaLiter) || 0;
	const biayaHitung = isBbm ? literNum * hargaNum : digits(biaya);
	const sisaKomponen = stats ? isBbm ? stats.sisaBbm : isPajak ? stats.sisaPkb : stats.sisaPemeliharaan : 0;
	const prevBiaya = editing && isRevise ? editing.biaya : 0;
	const overBy = stats && biayaHitung > 0 ? Math.max(0, biayaHitung - (sisaKomponen + (isRevise ? prevBiaya : 0))) : 0;
	function onJenisBbm(next) {
		setJenisBbm(next);
		setJenisServis(BBM_JENIS_SERVICE[next]);
		const h = bbmHarga[next] || selected?.bbmHargaPerLiter || 0;
		if (h > 0) setHargaLiter(String(h));
	}
	function handleSubmit(e) {
		e.preventDefault();
		if (!canEdit) {
			toast.error("Akun Anda hanya boleh melihat data");
			return;
		}
		if (!vehicleId) {
			toast.error("Pilih kendaraan terlebih dahulu");
			return;
		}
		if (!tanggal) {
			toast.error("Tanggal wajib diisi");
			return;
		}
		if (!nomorNota.trim()) {
			toast.error("Nomor nota dinas wajib diisi");
			return;
		}
		const nextLines = isBbm || isPajak ? [] : spareLines.filter((l) => l.name.trim());
		const spareSum = spareLinesTotal(nextLines);
		let nextBiaya = isBbm ? literNum * hargaNum : digits(biaya);
		if (!isBbm && !isPajak && spareSum > 0 && nextBiaya <= 0) nextBiaya = spareSum;
		if (!nextBiaya || nextBiaya <= 0) {
			toast.error("Biaya harus lebih dari 0");
			return;
		}
		if (isBbm && literNum <= 0) {
			toast.error("Volume liter harus lebih dari 0");
			return;
		}
		const nextJenis = isBbm ? BBM_JENIS_SERVICE[jenisBbm] : jenisServis.trim();
		if (!nextJenis) {
			toast.error("Jenis pekerjaan wajib diisi");
			return;
		}
		const kmNum = kilometer.trim() ? digits(kilometer) : void 0;
		const who = user?.primaryEmail || user?.displayName || roleLabel;
		const ket = keterangan.trim() || (isBbm ? `${literNum} liter ${BBM_JENIS_LABELS[jenisBbm]} @ ${formatRp(hargaNum)}` : "");
		setSubmitting(true);
		if (isRevise) {
			if (!editing) {
				setSubmitting(false);
				toast.error("Catatan tidak ditemukan. Buka ulang dari tombol Revisi.");
				return;
			}
			updateUsage(editing.id, {
				vehicleId,
				tanggal,
				kategoriPekerjaan: kind,
				jenisServis: nextJenis,
				nomorNota: nomorNota.trim(),
				biaya: nextBiaya,
				spareParts: nextLines.map((l) => l.name).filter(Boolean),
				sparePartLines: nextLines,
				bengkel: bengkel.trim() || (isBbm ? "SPBU Pertamina" : ""),
				kilometer: kmNum && kmNum > 0 ? kmNum : void 0,
				literBbm: isBbm ? literNum : void 0,
				keterangan: ket,
				attachments,
				revisedBy: who,
				revisedAt: (/* @__PURE__ */ new Date()).toISOString(),
				workflow: asDraft ? "draft" : editing.workflow
			});
			const saved = useFleetStore.getState().usages.find((x) => x.id === editing.id);
			if (saved) upsertServerUsage({ data: { usage: saved } }).catch(() => null);
			logAudit({ data: {
				action: "REVISE_USAGE",
				entityType: "usage",
				entityId: editing.id,
				after: {
					plat: selected?.plat,
					jenis: nextJenis,
					biaya: nextBiaya,
					liter: isBbm ? literNum : void 0
				}
			} }).catch(() => null);
			waitForPersistWrite().then((ok) => {
				if (ok) toast.success("Revisi tersimpan", { description: `${selected?.plat ?? "—"} · ${nextJenis} · ${formatRp(nextBiaya)}` });
				else toast.error("Revisi tampil, tetapi gagal disimpan di perangkat. Coba lagi.");
			});
			setSubmitting(false);
			navigate({
				to: "/kendaraan/$id",
				params: { id: vehicleId }
			});
			return;
		}
		const newId = addUsage({
			vehicleId,
			tanggal,
			kategoriPekerjaan: kind,
			jenisServis: nextJenis,
			nomorNota: nomorNota.trim(),
			biaya: nextBiaya,
			spareParts: isBbm ? [] : nextLines.map((l) => l.name).filter(Boolean),
			sparePartLines: isBbm ? [] : nextLines,
			bengkel: isBbm ? bengkel.trim() || "SPBU Pertamina" : bengkel.trim(),
			kilometer: kmNum && kmNum > 0 ? kmNum : void 0,
			literBbm: isBbm && literNum > 0 ? literNum : void 0,
			keterangan: ket,
			workflow: asDraft ? "draft" : isAdmin ? "posted" : "diajukan",
			createdBy: user?.primaryEmail ?? roleLabel,
			attachments
		});
		const saved = useFleetStore.getState().usages.find((u) => u.id === newId);
		if (saved) upsertServerUsage({ data: { usage: saved } }).catch(() => null);
		waitForPersistWrite().then((ok) => {
			if (!ok) toast.error("Catatan tampil, tetapi gagal disimpan di perangkat. Coba lagi.");
		});
		toast.success(asDraft ? "Disimpan sebagai draft" : isAdmin ? "Posted — pagu terpotong" : "Diajukan — menunggu verifikasi (belum potong pagu)", { description: overBy > 0 ? `${selected?.plat} · Over ${formatRp(overBy)} — tutup lewat subsidi bersilang` : `${selected?.plat} · ${SERVICE_KIND_LABELS[kind]} · ${formatRp(nextBiaya)}` });
		setSubmitting(false);
		navigate({
			to: "/kendaraan/$id",
			params: { id: vehicleId }
		});
	}
	if (isRevise && !hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-lg py-16 text-center text-sm text-fg-muted",
		children: "Memuat catatan untuk direvisi…"
	});
	if (isRevise && hydrated && !editing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg space-y-4 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-semibold",
				children: "Catatan tidak ditemukan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg-muted",
				children: "Data mungkin sudah dihapus. Buka daftar BBM atau pemeliharaan untuk memilih nota lain."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/bbm",
						children: "Ke BBM"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "accent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/pemeliharaan",
						children: "Ke Pemeliharaan"
					})
				})]
			})
		]
	});
	const title = isRevise ? isBbm ? "Revisi pengisian BBM" : isPajak ? "Revisi pajak / STNK" : "Revisi pemeliharaan" : "Input Pemakaian";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: isRevise ? "mx-auto max-w-5xl space-y-5" : "mx-auto max-w-3xl space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				isRevise && (vehicleId || editing?.vehicleId) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					size: "sm",
					className: "-ml-2 mb-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/kendaraan/$id",
						params: { id: vehicleId || editing?.vehicleId || "" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Kembali ke kartu kendaraan"]
					})
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-accent",
					children: isRevise ? "Koreksi data" : "Transaksi"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-2xl font-semibold tracking-tight",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-3xl text-sm text-fg-muted",
					children: isRevise ? "Halaman penuh untuk koreksi liter, harga, spare part, bengkel, atau biaya. Pagu BBM / pemeliharaan menyesuaikan otomatis. Data resmi tidak tertimpa saat dimuat ulang." : "Catat servis, perbaikan, ganti part, BBM, dan pajak per unit. Data yang sudah tersimpan dikoreksi lewat tombol Revisi — membuka halaman ini."
				}),
				editing?.revisedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-fg-muted",
					children: [
						"Terakhir direvisi ",
						new Date(editing.revisedAt).toLocaleString("id-ID"),
						editing.revisedBy ? ` · ${editing.revisedBy}` : ""
					]
				}) : null
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: isRevise ? "Form revisi" : "Form catatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: isRevise ? `${selected?.plat ?? "—"} · ${editing?.nomorNota ?? ""} · ubah field yang salah lalu simpan` : "Data tersimpan di riwayat unit dan mengurangi sisa anggaran" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Kendaraan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: vehicleId,
							onValueChange: setVehicleId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "h-11",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Pilih plat / merk..." })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: sortedVehicles.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: v.id,
								children: [
									v.plat,
									" — ",
									v.merk,
									" ",
									v.jenis
								]
							}, v.id)) })]
						})]
					}),
					stats && selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[var(--radius-md)] border border-border bg-bg p-4 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-fg-muted",
									children: "Sisa pagu unit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold tabular text-success",
									children: formatRp(stats.sisa)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
								progress: stats.progress,
								size: "sm"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-3 pt-1 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-fg-muted",
											children: "BBM"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "tabular font-medium",
											children: formatRp(stats.sisaBbm)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
											progress: stats.progressBbm,
											size: "sm"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-fg-muted",
											children: "PKB"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "tabular font-medium",
											children: formatRp(stats.sisaPkb)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
											progress: stats.progressPkb,
											size: "sm"
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-fg-muted",
											children: "Pelihara"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "tabular font-medium",
											children: formatRp(stats.sisaPemeliharaan)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetBar, {
											progress: stats.progressPemeliharaan,
											size: "sm"
										})
									] })
								]
							}),
							overBy > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-[var(--radius-sm)] bg-danger-soft px-2.5 py-2 text-xs text-danger",
								children: [
									"Nilai ini melebihi sisa pagu ",
									isBbm ? "BBM" : isPajak ? "PKB" : "pemeliharaan",
									" sebesar",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: formatRp(overBy)
									}),
									". Tetap bisa disimpan, lalu tutup lewat",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/subsidi",
										className: "underline font-medium",
										children: "subsidi bersilang"
									}),
									"."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "tanggal",
								children: "Tanggal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tanggal",
								type: "date",
								className: "h-11",
								value: tanggal,
								onChange: (e) => setTanggal(e.target.value),
								required: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Kategori pekerjaan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: kind,
								onValueChange: (v) => setKind(v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-11",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: KINDS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: k,
									children: SERVICE_KIND_LABELS[k]
								}, k)) })]
							})]
						})]
					}),
					isBbm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 rounded-[var(--radius-md)] border border-border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Jenis BBM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: jenisBbm,
									onValueChange: (v) => onJenisBbm(v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "h-11",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: BBM_JENIS_LIST.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: k,
										children: BBM_JENIS_LABELS[k]
									}, k)) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "liter",
											children: "Volume (liter)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "liter",
											className: "h-11",
											inputMode: "decimal",
											value: literBbm,
											onChange: (e) => setLiterBbm(e.target.value.replace(/[^\d.]/g, ""))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "harga-ltr",
											children: "Harga / liter"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "harga-ltr",
											className: "h-11",
											inputMode: "numeric",
											value: hargaLiter,
											onChange: (e) => setHargaLiter(e.target.value.replace(/\D/g, ""))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Biaya dihitung" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-11 items-center rounded-[var(--radius-sm)] border border-border bg-bg-subtle px-3 text-base font-semibold tabular",
											children: formatRp(biayaHitung)
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "bengkel-bbm",
									children: "SPBU / tempat"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "bengkel-bbm",
									className: "h-11",
									placeholder: "SPBU Pertamina",
									value: bengkel,
									onChange: (e) => setBengkel(e.target.value)
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "jenis",
									children: "Jenis pekerjaan"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "jenis",
									className: "h-11",
									list: "jenis-options",
									value: jenisServis,
									onChange: (e) => setJenisServis(e.target.value),
									placeholder: "Ketik sesuai nota, atau pilih dari daftar"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
									id: "jenis-options",
									children: ALL_SERVICE_TYPES.map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: j }, j))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-fg-muted",
									children: [SERVICE_KIND_LABELS[kind], " — boleh ketik nama lengkap sesuai nota bengkel."]
								})
							]
						}),
						!isPajak && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rincian spare part / jasa" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SparePartsPicker, {
									value: spareLines,
									onChange: (next) => {
										setSpareLines(next);
										const sum = spareLinesTotal(next);
										if (sum > 0) setBiaya(String(sum));
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-fg-muted",
									children: "Isi nama, volume, satuan, dan harga satuan. Total otomatis menjadi biaya nota."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "bengkel",
									children: isPajak ? "Tempat bayar" : "Bengkel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "bengkel",
									className: "h-11",
									placeholder: "Bengkel Umum Dishub",
									value: bengkel,
									onChange: (e) => setBengkel(e.target.value)
								})]
							}), !isPajak && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "km",
									children: "Kilometer (opsional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "km",
									className: "h-11",
									inputMode: "numeric",
									placeholder: "45000",
									value: kilometer,
									onChange: (e) => setKilometer(e.target.value.replace(/\D/g, ""))
								})]
							})]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "nota",
								children: "Nomor nota dinas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "nota",
								className: "h-11",
								placeholder: `ND-${getAnggaranYear()}-xxx`,
								value: nomorNota,
								onChange: (e) => setNomorNota(e.target.value),
								required: true
							})]
						}), !isBbm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "biaya",
									children: "Biaya nota (Rp)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "biaya",
									className: "h-11",
									inputMode: "numeric",
									placeholder: "350000",
									value: biaya,
									onChange: (e) => setBiaya(e.target.value.replace(/\D/g, "")),
									required: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tabular text-fg-muted",
									children: formatRp(digits(biaya))
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "ket",
							children: "Keterangan / hasil pekerjaan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "ket",
							rows: 4,
							placeholder: "Contoh: ganti oli + filter, rem masih bagus, dll.",
							value: keterangan,
							onChange: (e) => setKeterangan(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttachmentPicker, {
						files: attachments,
						onChange: setAttachments,
						disabled: !canEdit
					}),
					!isRevise && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "size-4 accent-current",
							checked: asDraft,
							disabled: !canEdit,
							onChange: (e) => setAsDraft(e.target.checked)
						}), "Simpan sebagai draft (belum diajukan)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-fg-muted",
						children: asDraft ? "Draft tidak memotong pagu." : isAdmin ? "Admin: langsung Posted dan memotong pagu." : "Operator: masuk antrian Diajukan. Pagu terpotong setelah admin Posting."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							className: "h-11 px-5",
							onClick: () => isRevise && vehicleId ? navigate({
								to: "/kendaraan/$id",
								params: { id: vehicleId }
							}) : navigate({ to: "/" }),
							children: "Batal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							variant: "accent",
							className: "h-11 px-6",
							disabled: submitting || !canEdit,
							children: isRevise ? "Simpan revisi" : "Simpan riwayat"
						})]
					})
				]
			}) })] }),
			vehicleHistory.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Riwayat terbaru unit ini"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "4 catatan terakhir — klik Revisi untuk membuka halaman koreksi" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "space-y-0 divide-y divide-border",
				children: vehicleHistory.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 py-2.5 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium truncate",
							children: u.jenisServis
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-fg-muted",
							children: [
								u.tanggal,
								u.bengkel ? ` · ${u.bengkel}` : "",
								u.revisedAt ? " · direvisi" : ""
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 flex-col items-end gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tabular font-semibold",
							children: formatRp(u.biaya)
						}), canEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevisiLink, { usageId: u.id }) : null]
					})]
				}, u.id))
			})] }),
			!isRevise ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HapusPengisianAdmin, {}) : null
		]
	});
}
export { InputPemakaianPage as component };
