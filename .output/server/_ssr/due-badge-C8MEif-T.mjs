import { t as Badge } from "./badge-3Q_xYORV.mjs";
import { it as dueStatusLabel, rt as dueCountdownText } from "./router-Cld6oefr.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/due-badge-C8MEif-T.js
var import_jsx_runtime = require_jsx_runtime();
var variantMap = {
	terlambat: "danger",
	segera: "warning",
	mendatang: "info",
	aman: "success"
};
function DueBadge({ status, due, compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		variant: variantMap[status],
		className: "whitespace-nowrap",
		children: [compact ? dueStatusLabel(status).split(" ")[0] : dueStatusLabel(status), due && status !== "aman" ? ` · ${dueCountdownText(due)}` : ""]
	});
}
export { DueBadge as t };
