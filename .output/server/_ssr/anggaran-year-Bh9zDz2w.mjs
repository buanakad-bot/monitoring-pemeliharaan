import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
// node_modules/.nitro/vite/services/ssr/assets/anggaran-year-Bh9zDz2w.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/**
* Tahun anggaran mengikuti tahun kalender berjalan.
* Otomatis berganti saat tahun berganti (tanpa edit manual).
*/
function getAnggaranYear(now = /* @__PURE__ */ new Date()) {
	return now.getFullYear();
}
function anggaranYearLabel(now) {
	return `Tahun Anggaran ${getAnggaranYear(now)}`;
}
export { cn as n, getAnggaranYear as r, anggaranYearLabel as t };
