import { It as APP_NAME, Lt as APP_ORG, Vt as BrandLogos } from "./router-Cld6oefr.mjs";
import { n as cn, r as getAnggaranYear } from "./anggaran-year-Bh9zDz2w.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/kop-surat-BYlsmWC8.js
var import_jsx_runtime = require_jsx_runtime();
/** Kop resmi — warna tetap (tidak terpengaruh mode malam). */
function KopSurat({ title = "Kartu Kendaraan Dinas", plat, className }) {
	const year = getAnggaranYear();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: cn("kop-surat flex flex-wrap items-center gap-3 px-5 py-3.5 text-white", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 rounded-md bg-white px-2 py-1.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "md" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-[0.16em] text-[#9ee0d4]",
						children: APP_ORG
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-semibold tracking-tight text-white sm:text-xl",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] leading-snug text-white/80",
						children: [
							APP_NAME,
							" · TA ",
							year
						]
					})
				]
			}),
			plat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "plat-box ml-auto rounded-md border-2 border-[#111] bg-[#f4eed4] px-4 py-2 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[9px] font-semibold tracking-[0.2em] text-[#5b5344]",
					children: "NO. POLISI"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xl font-bold tracking-wide text-[#111] sm:text-2xl",
					children: plat
				})]
			}) : null
		]
	});
}
export { KopSurat as t };
