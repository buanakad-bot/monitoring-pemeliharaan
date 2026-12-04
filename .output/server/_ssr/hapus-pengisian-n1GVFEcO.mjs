import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { u as Trash2 } from "../_libs/lucide-react.mjs";
import { t as UsageLedger } from "./usage-ledger-DNf1gfsa.mjs";
import { A as CardHeader, D as Card, O as CardContent, P as useAccess, Pt as Button, j as CardTitle, jt as useFleetStore, k as CardDescription } from "./router-Cld6oefr.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { t as Label } from "./label-5tlPGta7.mjs";
import { n as logAudit } from "./audit.fns-D7vtqpQt.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/hapus-pengisian-n1GVFEcO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VERIFY_PASSWORD = "dishub2026";
function HapusPengisianAdmin() {
	const { canDelete, canEdit } = useAccess();
	const usages = useFleetStore((s) => s.usages);
	const clearAllUsages = useFleetStore((s) => s.clearAllUsages);
	const [pwd, setPwd] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	if (!canEdit && !canDelete) return null;
	function hapusSemua() {
		if (pwd !== VERIFY_PASSWORD) {
			toast.error("Kata sandi verifikasi salah");
			return;
		}
		if (!confirm(`Hapus SEMUA ${usages.length} pengisian (BBM, servis, pajak) dan redistribusi? Tidak bisa dibatalkan.`)) return;
		setBusy(true);
		clearAllUsages();
		logAudit({ data: {
			action: "CLEAR_ALL_USAGES",
			entityType: "usage",
			entityId: "all"
		} }).catch(() => null);
		setPwd("");
		setBusy(false);
		toast.success("Semua pengisian dihapus");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsageLedger, {
			scope: "all",
			title: "Revisi atau hapus catatan BBM & pemeliharaan",
			description: "Koreksi liter, harga, spare part, atau biaya yang salah. Perubahan memotong pagu sesuai komponen dan tetap tersimpan.",
			allowDelete: canDelete
		}), canDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			id: "hapus-pengisian",
			className: "border-danger/25",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Hapus semua pengisian"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Menghapus seluruh riwayat input (termasuk daftar BBM resmi). Master kendaraan tetap. Wajib kata sandi admin." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 sm:flex-row sm:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "verify-pwd",
						children: "Kata sandi verifikasi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "verify-pwd",
						type: "password",
						autoComplete: "off",
						value: pwd,
						onChange: (e) => setPwd(e.target.value),
						placeholder: "Masukkan kata sandi"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					disabled: busy || !pwd,
					onClick: hapusSemua,
					className: "shrink-0 text-danger hover:text-danger",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Hapus semua"]
				})]
			}) })]
		})]
	});
}
export { HapusPengisianAdmin as t };
