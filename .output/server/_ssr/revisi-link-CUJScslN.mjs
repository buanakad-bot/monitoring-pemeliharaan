import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as Pencil } from "../_libs/lucide-react.mjs";
import { Pt as Button } from "./router-Cld6oefr.mjs";
import { n as cn } from "./anggaran-year-Bh9zDz2w.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/revisi-link-CUJScslN.js
var import_jsx_runtime = require_jsx_runtime();
function RevisiLink({ usageId, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		size: "sm",
		variant: "outline",
		className: cn("h-8", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/input",
			search: { usageId },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }), "Revisi"]
		})
	});
}
export { RevisiLink as t };
