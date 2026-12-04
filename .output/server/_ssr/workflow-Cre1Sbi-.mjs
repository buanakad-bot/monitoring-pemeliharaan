// node_modules/.nitro/vite/services/ssr/assets/workflow-Cre1Sbi-.js
var WORKFLOW_LABELS = {
	draft: "Draft",
	diajukan: "Diajukan",
	diverifikasi: "Diverifikasi",
	posted: "Posted",
	ditolak: "Ditolak"
};
var WORKFLOW_HINTS = {
	draft: "Belum diajukan — belum potong pagu",
	diajukan: "Menunggu verifikator — belum potong pagu",
	diverifikasi: "Siap posting admin — belum potong pagu",
	posted: "Masuk realisasi anggaran",
	ditolak: "Ditolak — tidak potong pagu"
};
function parseWorkflow(v) {
	const s = String(v ?? "");
	if (s === "draft" || s === "diajukan" || s === "diverifikasi" || s === "posted" || s === "ditolak") return s;
	return "posted";
}
var ATTACHMENT_KIND_LABELS = {
	nota: "Nota",
	spk: "SPK",
	foto: "Foto",
	bukti: "Bukti bayar"
};
function nextWorkflow(current, action) {
	if (action === "submit" && (current === "draft" || current === "ditolak")) return "diajukan";
	if (action === "verify" && current === "diajukan") return "diverifikasi";
	if (action === "post" && (current === "diverifikasi" || current === "diajukan")) return "posted";
	if (action === "reject" && (current === "diajukan" || current === "diverifikasi")) return "ditolak";
	if (action === "revise" && current === "ditolak") return "draft";
	return null;
}
export { parseWorkflow as a, nextWorkflow as i, WORKFLOW_HINTS as n, WORKFLOW_LABELS as r, ATTACHMENT_KIND_LABELS as t };
