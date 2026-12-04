import { Z as SERVICE_KIND_LABELS, bt as normalizeSpareLines, kt as usageKomponen, lt as getServiceKind, xt as officialRekening } from "./router-Cld6oefr.mjs";
import { r as formatDate } from "./format-CiD2fVjb.mjs";
import { a as parseWorkflow } from "./workflow-Cre1Sbi-.mjs";
// node_modules/.nitro/vite/services/ssr/assets/pengajuan-fSjCaVwD.js
var ROMAN_MONTHS = [
	"I",
	"II",
	"III",
	"IV",
	"V",
	"VI",
	"VII",
	"VIII",
	"IX",
	"X",
	"XI",
	"XII"
];
var SATUAN = [
	"",
	"satu",
	"dua",
	"tiga",
	"empat",
	"lima",
	"enam",
	"tujuh",
	"delapan",
	"sembilan"
];
function threeDigits(n) {
	const ratus = Math.floor(n / 100);
	const puluh = Math.floor(n % 100 / 10);
	const satu = n % 10;
	const parts = [];
	if (ratus === 1) parts.push("seratus");
	else if (ratus > 1) parts.push(`${SATUAN[ratus]} ratus`);
	if (puluh === 1) {
		if (satu === 0) parts.push("sepuluh");
		else if (satu === 1) parts.push("sebelas");
		else parts.push(`${SATUAN[satu]} belas`);
	} else {
		if (puluh > 1) parts.push(`${SATUAN[puluh]} puluh`);
		if (satu > 0) parts.push(SATUAN[satu]);
	}
	return parts.join(" ");
}
/** Terbilang rupiah untuk kop surat pengajuan. */
function terbilangRp(n) {
	const abs = Math.abs(Math.round(n));
	if (abs === 0) return "Nol rupiah";
	const miliar = Math.floor(abs / 1e9);
	const juta = Math.floor(abs % 1e9 / 1e6);
	const ribu = Math.floor(abs % 1e6 / 1e3);
	const sisa = abs % 1e3;
	const parts = [];
	if (miliar) parts.push(`${miliar === 1 ? "satu" : threeDigits(miliar)} miliar`);
	if (juta) parts.push(`${threeDigits(juta)} juta`);
	if (ribu) parts.push(ribu === 1 ? "seribu" : `${threeDigits(ribu)} ribu`);
	if (sisa) parts.push(threeDigits(sisa));
	const text = parts.join(" ").replace(/\s+/g, " ").trim();
	return `${text.charAt(0).toUpperCase()}${text.slice(1)} rupiah`;
}
function formatNomorPengajuan(seq, date = /* @__PURE__ */ new Date()) {
	return `INV/DISHUB/${ROMAN_MONTHS[date.getMonth()] ?? "I"}/${date.getFullYear()}/${String(seq).padStart(3, "0")}`;
}
/** Parse YYYY-MM-DD sebagai tanggal lokal (hindari UTC mundur 1 hari). */
function dateFromIsoDay(iso, fallback = /* @__PURE__ */ new Date()) {
	const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso.trim());
	if (!m) return fallback;
	return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}
function nextPengajuanNomor(batches, date = /* @__PURE__ */ new Date()) {
	const prefix = `INV/DISHUB/${ROMAN_MONTHS[date.getMonth()] ?? "I"}/${date.getFullYear()}/`;
	let max = 0;
	for (const b of batches) {
		if (!b.nomor.startsWith(prefix)) continue;
		const n = Number(b.nomor.slice(prefix.length));
		if (Number.isFinite(n) && n > max) max = n;
	}
	return formatNomorPengajuan(max + 1, date);
}
function isEligiblePengajuan(u) {
	if (usageKomponen(u) === "pkb") return false;
	const wf = parseWorkflow(u.workflow);
	return wf === "posted" || wf === "diverifikasi";
}
function resolvePengajuanLines(usageIds, usages, vehicles) {
	const usageMap = new Map(usages.map((u) => [u.id, u]));
	const vehMap = new Map(vehicles.map((v) => [v.id, v]));
	const lines = [];
	for (const id of usageIds) {
		const usage = usageMap.get(id);
		if (!usage) continue;
		const komponen = usageKomponen(usage);
		if (komponen === "pkb") continue;
		lines.push({
			usage,
			vehicle: vehMap.get(usage.vehicleId),
			kind: getServiceKind(usage),
			komponen,
			spare: normalizeSpareLines(usage.sparePartLines, usage.spareParts)
		});
	}
	return lines.sort((a, b) => {
		const plat = (a.vehicle?.plat ?? "").localeCompare(b.vehicle?.plat ?? "");
		if (plat) return plat;
		return (a.usage.tanggal || "").localeCompare(b.usage.tanggal || "");
	});
}
function groupPengajuanByUnit(lines) {
	const map = /* @__PURE__ */ new Map();
	for (const line of lines) {
		const id = line.vehicle?.id ?? line.usage.vehicleId;
		const cur = map.get(id);
		const label = SERVICE_KIND_LABELS[line.kind];
		if (!cur) {
			map.set(id, {
				vehicleId: id,
				plat: line.vehicle?.plat ?? "—",
				merk: line.vehicle?.merk ?? "",
				jenis: line.vehicle?.jenis ?? "",
				pemegang: line.vehicle?.pemegang ?? "",
				kategori: line.vehicle?.kategori ?? "",
				pekerjaan: label,
				nota: 1,
				nilai: line.usage.biaya || 0,
				lines: [line]
			});
			continue;
		}
		cur.nota += 1;
		cur.nilai += line.usage.biaya || 0;
		cur.lines.push(line);
		if (!cur.pekerjaan.split(" · ").includes(label)) cur.pekerjaan = `${cur.pekerjaan} · ${label}`;
	}
	return [...map.values()].sort((a, b) => a.plat.localeCompare(b.plat));
}
function pengajuanTotal(lines) {
	return lines.reduce((s, l) => s + (l.usage.biaya || 0), 0);
}
function usageAlreadyInBatch(usageId, batches, exceptId) {
	return batches.find((b) => b.id !== exceptId && b.status !== "selesai" && b.usageIds.includes(usageId));
}
function kodeRekeningPengajuan(units) {
	const codes = /* @__PURE__ */ new Set();
	for (const u of units) {
		if (!u.kategori) continue;
		codes.add(officialRekening(u.kategori).kodeRekening);
	}
	if (codes.size === 1) return [...codes][0];
	if (codes.size > 1) return "Berbagai kode rekening (lihat rincian unit)";
	return "—";
}
function lampiranCount(lines) {
	return lines.reduce((s, l) => s + (l.usage.attachments?.length ?? 0), 0);
}
function perihalDefault() {
	return "Pengajuan pembayaran pemeliharaan dan BBM kendaraan dinas";
}
function kotaSuratTanggal(iso) {
	return `Serang, ${formatDate(iso)}`;
}
export { kotaSuratTanggal as a, pengajuanTotal as c, terbilangRp as d, usageAlreadyInBatch as f, kodeRekeningPengajuan as i, perihalDefault as l, groupPengajuanByUnit as n, lampiranCount as o, isEligiblePengajuan as r, nextPengajuanNomor as s, dateFromIsoDay as t, resolvePengajuanLines as u };
