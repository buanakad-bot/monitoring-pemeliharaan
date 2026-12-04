import { y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { C as Printer, ct as ArrowLeft } from "./_libs/lucide-react.mjs";
import { t as VehicleKartu } from "./_ssr/vehicle-kartu-BVGQvk9X.mjs";
import { M as Route, Pt as Button, jt as useFleetStore, ut as getVehicleStats } from "./_ssr/router-Cld6oefr.mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/_id-QiQIra4p.js
var import_jsx_runtime = require_jsx_runtime();
function KartuUnitPage() {
	const { id } = Route.useParams();
	const vehicles = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	const vehicle = vehicles.find((v) => v.id === id);
	if (!vehicle) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl font-semibold",
			children: "Kartu tidak ditemukan"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "accent",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/kendaraan",
				children: "Ke daftar kendaraan"
			})
		})]
	});
	const stats = getVehicleStats(vehicle, usages);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "no-print flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/kendaraan/$id",
					params: { id },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Kembali"]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "accent",
				size: "sm",
				onClick: () => window.print(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), "Cetak / PDF"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VehicleKartu, {
			vehicle: stats,
			usages
		})]
	});
}
export { KartuUnitPage as component };
