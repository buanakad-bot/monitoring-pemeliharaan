import { t as Badge } from "./badge-3Q_xYORV.mjs";
import { a as parseWorkflow, r as WORKFLOW_LABELS } from "./workflow-Cre1Sbi-.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/workflow-badge-mfCG4a9I.js
var import_jsx_runtime = require_jsx_runtime();
var VARIANT = {
	draft: "default",
	diajukan: "warning",
	diverifikasi: "info",
	posted: "success",
	ditolak: "danger"
};
function WorkflowBadge({ value }) {
	const wf = parseWorkflow(value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: VARIANT[wf],
		children: WORKFLOW_LABELS[wf]
	});
}
export { WorkflowBadge as t };
