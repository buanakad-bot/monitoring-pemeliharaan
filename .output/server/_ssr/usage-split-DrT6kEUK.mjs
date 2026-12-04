import { r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { c as monthKey, t as MONTH_NAMES_ID } from "./format-CiD2fVjb.mjs";
import { kt as usageKomponen, lt as getServiceKind } from "./router-Cld6oefr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/usage-split-DrT6kEUK.js
function isPosted(u) {
	return !u.workflow || u.workflow === "posted";
}
function bbmUsagesOf(usages, vehicleId) {
	return usages.filter((u) => {
		if (vehicleId && u.vehicleId !== vehicleId) return false;
		if (!isPosted(u)) return false;
		return usageKomponen(u) === "bbm";
	});
}
function pemeliharaanUsagesOf(usages, vehicleId) {
	return usages.filter((u) => {
		if (vehicleId && u.vehicleId !== vehicleId) return false;
		if (!isPosted(u)) return false;
		return usageKomponen(u) === "pemeliharaan";
	}).sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.createdAt.localeCompare(a.createdAt));
}
/** Realisasi BBM Jan–Agt tahun anggaran, per bulan. */
function bbmMonthlyRows(usages, vehicleId) {
	const year = getAnggaranYear();
	const list = bbmUsagesOf(usages, vehicleId);
	return Array.from({ length: 8 }, (_, i) => {
		const month = i + 1;
		const key = `${year}-${String(month).padStart(2, "0")}`;
		const recs = list.filter((u) => monthKey(u.tanggal) === key);
		const liter = recs.reduce((s, u) => s + (u.literBbm || 0), 0);
		const biaya = recs.reduce((s, u) => s + (u.biaya || 0), 0);
		const jenis = recs[0]?.jenisServis?.replace(/^Isi BBM\s*/i, "") || "";
		return {
			month,
			key,
			label: MONTH_NAMES_ID[i],
			liter,
			biaya,
			nota: recs.length,
			jenis,
			hargaPerLiter: liter > 0 ? Math.round(biaya / liter) : 0,
			usageIds: recs.map((u) => u.id)
		};
	});
}
function bbmTotals(rows) {
	return {
		liter: rows.reduce((s, r) => s + r.liter, 0),
		biaya: rows.reduce((s, r) => s + r.biaya, 0),
		nota: rows.reduce((s, r) => s + r.nota, 0)
	};
}
function pemeliharaanTotal(usages, vehicleId) {
	const list = pemeliharaanUsagesOf(usages, vehicleId);
	return {
		nota: list.length,
		biaya: list.reduce((s, u) => s + u.biaya, 0),
		last: list[0]?.tanggal ?? null,
		kinds: list.reduce((acc, u) => {
			const k = getServiceKind(u);
			acc[k] = (acc[k] ?? 0) + 1;
			return acc;
		}, {})
	};
}
export { pemeliharaanUsagesOf as i, bbmTotals as n, pemeliharaanTotal as r, bbmMonthlyRows as t };
