import { r as __exportAll } from "../_runtime.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D3KUYPsf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/roles-54jjZvxM.js
var roles_54jjZvxM_exports = /* @__PURE__ */ __exportAll({ s: () => roles_exports });
var roles_exports = /* @__PURE__ */ __exportAll$1({ parseRole: () => parseRole });
var ROLE_LABELS = {
	super_admin: "Super Admin",
	admin: "Admin Armada",
	operator: "Operator",
	verifier: "Verifikator",
	pimpinan: "Pimpinan",
	auditor: "Auditor",
	viewer: "Viewer (lihat saja)"
};
var ROLE_HINTS = {
	super_admin: "Penuh: setujui user, kelola master, reset data awal",
	admin: "Kelola armada, setujui user, sinkron cloud — tidak reset seed",
	operator: "Input / revisi pemeliharaan & BBM, tanpa ubah master",
	verifier: "Verifikasi nota, tanpa input master",
	pimpinan: "Lihat dashboard & laporan saja",
	auditor: "Lihat data + jejak audit",
	viewer: "Lihat saja, tanpa input"
};
var ACCESS_STATUS_LABELS = {
	pending: "Menunggu",
	approved: "Disetujui",
	rejected: "Ditolak"
};
function parseRole(v) {
	const s = String(v ?? "");
	if (s === "super_admin" || s === "admin" || s === "operator" || s === "verifier" || s === "pimpinan" || s === "auditor" || s === "viewer") return s;
	return "viewer";
}
function capsFor(role, isSeedAdmin = false) {
	const r = isSeedAdmin ? "super_admin" : role ?? "viewer";
	const admin = r === "super_admin" || r === "admin";
	return {
		role: r,
		isAdmin: admin,
		isSuperAdmin: r === "super_admin",
		canEdit: admin || r === "operator",
		canManageMaster: admin,
		canDelete: admin,
		canSync: admin,
		canVerify: admin || r === "verifier",
		canReset: r === "super_admin",
		canViewAudit: admin || r === "auditor" || r === "pimpinan",
		readOnly: r === "pimpinan" || r === "auditor" || r === "viewer"
	};
}
var ASSIGNABLE_ROLES = Object.keys(ROLE_LABELS).filter((r) => r !== "super_admin");
export { capsFor as a, ROLE_LABELS as i, ASSIGNABLE_ROLES as n, parseRole as o, ROLE_HINTS as r, roles_54jjZvxM_exports as s, ACCESS_STATUS_LABELS as t };
