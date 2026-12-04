import { m as Shield } from "../_libs/lucide-react.mjs";
import { P as useAccess } from "./router-Cld6oefr.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-only-B0OexaLN.js
var import_jsx_runtime = require_jsx_runtime();
function ReadOnlyBanner() {
	const { canEdit, roleLabel } = useAccess();
	if (canEdit) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "rounded-[var(--radius-sm)] border border-border bg-bg-subtle px-3 py-2 text-sm text-fg-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "inline size-3.5 mr-1.5 align-text-bottom" }),
			"Mode ",
			roleLabel,
			". Anda hanya dapat melihat data — tidak bisa input, edit, hapus, atau sinkron."
		]
	});
}
export { ReadOnlyBanner as t };
