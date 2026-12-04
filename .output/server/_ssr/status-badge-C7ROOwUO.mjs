import { t as Badge } from "./badge-3Q_xYORV.mjs";
import { Bt as STATUS_LABELS } from "./router-Cld6oefr.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/status-badge-C7ROOwUO.js
var import_jsx_runtime = require_jsx_runtime();
var variantMap = {
	belum: "default",
	sebagian: "warning",
	habis: "danger",
	over: "danger"
};
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: variantMap[status],
		children: STATUS_LABELS[status]
	});
}
export { StatusBadge as t };
