// node_modules/.nitro/vite/services/ssr/assets/access-BXlxiK3s.js
/** Akun admin — full edit + menyetujui user baru */
var ADMIN_EMAILS = [
	"diqwae@gmail.com",
	"tbrifki001@gmail.com",
	"buanakad@gmail.com"
];
/** Admin utama (tampilan / fallback legacy) */
var ADMIN_EMAIL = ADMIN_EMAILS[0];
/** Label untuk UI */
var ADMIN_EMAILS_LABEL = ADMIN_EMAILS.join(" · ");
function isAdminEmail(email) {
	const e = (email ?? "").trim().toLowerCase();
	if (!e) return false;
	return ADMIN_EMAILS.some((a) => a.toLowerCase() === e);
}
/** Akun yang sudah login sebelum ini diangkat jadi admin. Login baru = viewer. */
var LEGACY_ADMIN_CUTOFF = "2026-08-19T09:00:00.000Z";
function adminMailboxId(email) {
	return `admin-mailbox:${email.trim().toLowerCase()}`;
}
function allAdminMailboxIds() {
	return ADMIN_EMAILS.map((e) => adminMailboxId(e));
}
export { allAdminMailboxIds as a, LEGACY_ADMIN_CUTOFF as i, ADMIN_EMAILS as n, isAdminEmail as o, ADMIN_EMAILS_LABEL as r, ADMIN_EMAIL as t };
