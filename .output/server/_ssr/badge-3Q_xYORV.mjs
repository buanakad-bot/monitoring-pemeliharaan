import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as cn } from "./anggaran-year-Bh9zDz2w.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/badge-3Q_xYORV.js
var import_jsx_runtime = require_jsx_runtime();
var badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors", {
	variants: { variant: {
		default: "bg-bg-subtle text-fg",
		success: "bg-success-soft text-success",
		warning: "bg-warning-soft text-warning",
		danger: "bg-danger-soft text-danger",
		info: "bg-info-soft text-info",
		accent: "bg-accent-soft text-accent"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
export { Badge as t };
