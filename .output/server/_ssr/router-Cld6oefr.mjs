import { o as __toESM, r as __exportAll } from "../_runtime.mjs";
import { _ as createFileRoute, b as Navigate, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as cn, r as getAnggaranYear, t as anggaranYearLabel } from "./anggaran-year-Bh9zDz2w.mjs";
import { i as Slot, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { $ as CirclePlus, A as Menu, D as PanelLeftOpen, F as LogIn, G as FileChartColumn, H as Fuel, I as LoaderCircle, J as CloudUpload, L as LayoutDashboard, O as PanelLeftClose, P as LogOut, S as Receipt, X as Clock, Y as CloudOff, Z as ClipboardCheck, _ as Share, at as Car, d as Sun, g as ShieldAlert, h as ShieldCheck, k as Moon, l as TrendingUp, lt as ArrowLeftRight, n as Wrench, o as Upload, ot as Bell, q as Download, t as X, tt as CircleCheck, ut as Activity, v as Settings2, x as RefreshCw } from "../_libs/lucide-react.mjs";
import { o as isAdminEmail, r as ADMIN_EMAILS_LABEL } from "./access-BXlxiK3s.mjs";
import { a as signOut, t as authClient } from "./client-Ccby4deE.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DvuSeVIQ.mjs";
import { n as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-BKpgoAFu.mjs";
import { a as capsFor, i as ROLE_LABELS } from "./roles-54jjZvxM.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
import { Hn as string, Rn as object } from "../_libs/@better-auth/core+[...].mjs";
import { c as monthKey, l as statusFromProgress, n as clampProgress } from "./format-CiD2fVjb.mjs";
import { t as auth } from "./server-BwJaQz24.mjs";
// node_modules/.nitro/vite/services/ssr/assets/brand-logos-CZ8TWRx8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var logo_banten_default = "/assets/logo-banten-BAHQkV_5.png";
var logo_kemenhub_default = "/assets/logo-kemenhub-BBUqvfe-.png";
var H = {
	xs: "h-6",
	sm: "h-8",
	md: "h-11",
	lg: "h-14"
};
function SafeLogo({ src, alt, className, fallback }) {
	const [ok, setOk] = (0, import_react.useState)(true);
	if (!ok) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center justify-center rounded-full bg-accent-soft px-2 text-[10px] font-bold text-accent", className),
		"aria-label": alt,
		children: fallback
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		className: cn("w-auto object-contain", className),
		onError: () => setOk(false),
		decoding: "async"
	});
}
function BrandLogos({ size = "md", className }) {
	const h = H[size];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex items-center gap-2 shrink-0", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeLogo, {
			src: logo_banten_default,
			alt: "Lambang Provinsi Banten",
			className: h,
			fallback: "B"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeLogo, {
			src: logo_kemenhub_default,
			alt: "Logo Kementerian Perhubungan",
			className: h,
			fallback: "K"
		})]
	});
}
// node_modules/.nitro/vite/services/ssr/assets/types-Wh4Lko_T.js
var APP_NAME = "Monitoring Pemeliharaan Kendaraan Dinas Perhubungan Provinsi Banten";
var APP_ORG = "Dinas Perhubungan Provinsi Banten";
var APP_COPYRIGHT = "© dwirabuana 2026";
var CATEGORY_LABELS = {
	r2_dinas: "Kendaraan R2 2026",
	r4_eselon: "Kendaraan Dinas Jabatan Eselon",
	r4_operasional: "Kendaraan Operasional R4",
	motoris: "Kendaraan Operasional Motoris",
	r6_operasional: "Kendaraan Operasional R6"
};
var STATUS_LABELS = {
	belum: "Belum Dipakai",
	sebagian: "Sebagian",
	habis: "Habis",
	over: "Over Budget"
};
var SPARE_PART_OPTIONS = [
	"Oli mesin",
	"Oli transmisi",
	"Filter oli",
	"Filter udara",
	"Filter bensin",
	"Kampas rem",
	"Ban",
	"Aki",
	"Busi",
	"Rantai + gir",
	"Kampas kopling",
	"V-belt",
	"Lampu",
	"Wiper",
	"Radiator coolant",
	"Minyak rem",
	"Shockbreaker",
	"Bearing roda"
];
// node_modules/.nitro/vite/services/ssr/assets/button-BZPYoOF8.js
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]", {
	variants: {
		variant: {
			default: "bg-primary text-primary-fg hover:bg-primary/90",
			accent: "bg-accent text-accent-fg hover:bg-accent/90",
			secondary: "bg-bg-subtle text-fg hover:bg-border",
			outline: "border border-border-strong bg-bg-elevated text-fg hover:bg-bg-subtle",
			ghost: "hover:bg-bg-subtle text-fg",
			danger: "bg-danger text-white hover:bg-danger/90",
			soft: "bg-accent-soft text-accent hover:bg-accent/15"
		},
		size: {
			default: "h-10 px-4 py-2",
			sm: "h-8 rounded-[var(--radius-xs)] px-3 text-xs",
			lg: "h-11 rounded-[var(--radius-md)] px-6",
			icon: "h-10 w-10",
			"icon-sm": "h-8 w-8"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
// node_modules/.nitro/vite/services/ssr/assets/store--sqOzdkO.js
var ASSET_GROUPS = [
	{
		id: "r2_dinas",
		label: "Kendaraan R2 2026",
		short: "R2 Dinas",
		kodeRekening: "5.1.02.03.02.0038",
		subKegiatan: "2.15.01.1.09.0001",
		subKegiatanNama: "Penyediaan Jasa Pemeliharaan, Biaya Pemeliharaan dan Pajak Kendaraan Perorangan Dinas atau Kendaraan Dinas Jabatan"
	},
	{
		id: "r4_eselon",
		label: "Kendaraan Dinas Jabatan Eselon",
		short: "Jabatan Eselon",
		kodeRekening: "5.1.02.03.02.0035",
		subKegiatan: "2.15.01.1.09.0001",
		subKegiatanNama: "Penyediaan Jasa Pemeliharaan, Biaya Pemeliharaan dan Pajak Kendaraan Perorangan Dinas atau Kendaraan Dinas Jabatan"
	},
	{
		id: "r4_operasional",
		label: "Kendaraan Operasional R4",
		short: "Ops. R4",
		kodeRekening: "5.1.02.03.02.0035",
		subKegiatan: "2.15.01.1.09.0002",
		subKegiatanNama: "Penyediaan Jasa Pemeliharaan, Biaya Pemeliharaan, Pajak dan Perizinan Kendaraan Dinas Operasional atau Lapangan"
	},
	{
		id: "motoris",
		label: "Kendaraan Operasional Motoris",
		short: "Motoris",
		kodeRekening: "5.1.02.03.02.0036",
		subKegiatan: "2.15.01.1.09.0002",
		subKegiatanNama: "Penyediaan Jasa Pemeliharaan, Biaya Pemeliharaan, Pajak dan Perizinan Kendaraan Dinas Operasional atau Lapangan"
	},
	{
		id: "r6_operasional",
		label: "Kendaraan Operasional R6",
		short: "Ops. R6",
		kodeRekening: "5.1.02.03.02.0040",
		subKegiatan: "2.15.01.1.09.0002",
		subKegiatanNama: "Penyediaan Jasa Pemeliharaan, Biaya Pemeliharaan, Pajak dan Perizinan Kendaraan Dinas Operasional atau Lapangan"
	}
];
var CATEGORY_ORDER = ASSET_GROUPS.map((g) => g.id);
var ASSET_GROUP_BY_ID = Object.fromEntries(ASSET_GROUPS.map((g) => [g.id, g]));
function officialRekening(kategori) {
	const g = ASSET_GROUP_BY_ID[kategori];
	return {
		kodeRekening: g.kodeRekening,
		kodeSubKegiatan: g.subKegiatan,
		subKegiatanNama: g.subKegiatanNama
	};
}
function emptyGroupAnggaran() {
	return {
		r2_dinas: 0,
		r4_eselon: 0,
		r4_operasional: 0,
		motoris: 0,
		r6_operasional: 0
	};
}
function sumGroupAnggaran(g) {
	return CATEGORY_ORDER.reduce((s, k) => s + (g[k] || 0), 0);
}
function groupAnggaranFromVehicles(vehicles) {
	const rec = emptyGroupAnggaran();
	for (const v of vehicles) rec[v.kategori] = (rec[v.kategori] || 0) + (v.anggaran || 0);
	return rec;
}
function normalizeGroupAnggaran(raw, fallback) {
	const next = emptyGroupAnggaran();
	for (const k of CATEGORY_ORDER) {
		const n = raw?.[k];
		next[k] = typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : fallback[k];
	}
	return next;
}
/** Jatah anggaran per unit (median) dari data existing tiap kelompok */
function inferUnitAnggaran(vehicles) {
	const rec = emptyGroupAnggaran();
	for (const k of CATEGORY_ORDER) {
		const amounts = vehicles.filter((v) => v.kategori === k).map((v) => v.paguPemeliharaan > 0 ? v.paguPemeliharaan : v.anggaran).filter((n) => n > 0).sort((a, b) => a - b);
		rec[k] = amounts.length ? amounts[Math.floor(amounts.length / 2)] : 0;
	}
	return rec;
}
function groupPaguFromUnit(unit, counts) {
	const rec = emptyGroupAnggaran();
	for (const k of CATEGORY_ORDER) rec[k] = (unit[k] || 0) * (counts[k] || 0);
	return rec;
}
function d(dd, mm, yyyy) {
	return `${yyyy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
}
function row(plat, merk, jenis, tahun, masaBerlaku, lunasTahun, bulan) {
	return {
		plat: plat.replace(/\s+/g, " ").trim().toUpperCase(),
		merk,
		jenis,
		tahun,
		masaBerlaku,
		lunasTahun,
		bulan
	};
}
/** ✓ di lembar → anggap lunas untuk tahun yang dicentang (utamanya 2024/2025) */
var Y = (paid) => paid ? [2024, 2025] : [];
var TAX_CONTROL_SEED = [
	row("A 2309 A", "HONDA", "Supra X125", 2009, d(20, 1, 2023), Y(false), "Januari"),
	row("A 5977 Z", "HONDA", "Mega Pro", 2015, d(20, 1, 2023), Y(true), "Januari"),
	row("A 4338 Z", "HONDA", "CRF 250", 2019, d(28, 1, 2023), Y(true), "Januari"),
	row("A 4332 Z", "HONDA", "CRF 250", 2019, d(28, 1, 2023), Y(true), "Januari"),
	row("A 5982 Z", "KAWASAKI", "D'Tracker 150", 2015, d(26, 1, 2022), Y(true), "Januari"),
	row("A 5983 Z", "KAWASAKI", "D'Tracker 150", 2015, d(26, 1, 2023), Y(true), "Januari"),
	row("A 5981 Z", "KAWASAKI", "D'Tracker 150", 2015, d(26, 1, 2023), Y(true), "Januari"),
	row("A 5984 Z", "KAWASAKI", "D'Tracker 150", 2015, d(26, 1, 2023), Y(true), "Januari"),
	row("A 5985 Z", "KAWASAKI", "D'Tracker 150", 2015, d(26, 1, 2023), Y(true), "Januari"),
	row("A 5990 Z", "KAWASAKI", "D'Tracker 150", 2015, d(26, 1, 2021), Y(false), "Januari"),
	row("A 5992 Z", "KAWASAKI", "D'Tracker 150", 2015, d(26, 1, 2023), Y(true), "Januari"),
	row("A 8192", "HINO", "Mobil Crane", 2012, d(12, 1, 2023), Y(true), "Januari"),
	row("A 506", "TOYOTA", "Rush A/T", 2012, d(21, 3, 2023), Y(false), "Maret"),
	row("A 507", "TOYOTA", "Rush A/T", 2012, d(21, 3, 2022), Y(false), "Maret"),
	row("A 2846 Z", "HONDA", "Supra X125", 2009, d(18, 4, 2017), Y(false), "April"),
	row("A 1547", "TOYOTA", "New Corolla Altis 1.8 V A/T", 2016, d(5, 4, 2022), Y(false), "April"),
	row("A 85", "HONDA", "CR-V A/T", 2011, d(5, 4, 2023), Y(true), "April"),
	row("A 951", "TOYOTA", "Rush M/T", 2011, d(14, 4, 2026), Y(true), "April"),
	row("A 8114", "TOYOTA", "Hilux Single Cab", 2011, d(28, 4, 2023), Y(true), "April"),
	row("A 8686", "NISSAN", "Navara Double Cab", 2013, d(21, 5, 2023), Y(true), "Mei"),
	row("A 6145 Z", "HONDA", "CB150R", 2016, d(6, 6, 2017), Y(false), "Juni"),
	row("A 6146 Z", "HONDA", "CB150R", 2016, d(6, 6, 2023), Y(true), "Juni"),
	row("A 6143 Z", "HONDA", "CB150R", 2016, d(6, 6, 2023), Y(true), "Juni"),
	row("A 6144 Z", "HONDA", "CB150R", 2016, d(6, 6, 2026), Y(true), "Juni"),
	row("A 1565", "TOYOTA", "Avanza Veloz A/T", 2016, d(25, 6, 2026), Y(true), "Juni"),
	row("A 8318", "TOYOTA", "Hilux Double Cab", 2016, d(14, 6, 2023), Y(true), "Juni"),
	row("A 8324", "TOYOTA", "All New Hilux Double Cabin V A/T Diesel", 2016, d(26, 7, 2023), Y(true), "Juli"),
	row("A 8327", "TOYOTA", "Hilux Single Cabin STD M/T", 2016, d(9, 8, 2022), Y(false), "Agustus"),
	row("A 1563", "TOYOTA", "All New Fortuner 4X2 2.4 G M/T", 2016, d(9, 8, 2022), Y(true), "Agustus"),
	row("A 8382", "HINO", "Light Truck Dalmas", 2018, d(2, 8, 2022), Y(true), "Agustus"),
	row("A 8328", "TOYOTA", "Hilux Double Cab", 2016, d(9, 8, 2026), Y(true), "Agustus"),
	row("A 7100", "ISUZU", "Minibus Sekolah", 2018, d(7, 9, 2022), Y(true), "September"),
	row("A 7111", "ISUZU", "Minibus Sekolah", 2018, d(7, 9, 2022), Y(true), "September"),
	row("A 7067", "ISUZU", "Elf Micro Bus", 2014, d(2, 9, 2021), Y(false), "September"),
	row("A 2938 A", "HONDA", "Revo", 2011, d(23, 10, 2026), Y(false), "Oktober"),
	row("A 2940 Z", "HONDA", "Revo", 2011, d(3, 10, 2022), Y(false), "Oktober"),
	row("A 1025", "TOYOTA", "Rush A/T", 2011, d(29, 10, 2022), Y(true), "Oktober"),
	row("A 8334", "TOYOTA", "Hilux Single Cabin STD M/T", 2016, d(27, 10, 2026), Y(true), "Oktober"),
	row("A 6231 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6232 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2026), Y(true), "November"),
	row("A 6233 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6230 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6236 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6234 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6229 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(false), "November"),
	row("A 6227 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6235 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6244 Z", "HONDA", "Vario 150", 2016, d(28, 11, 2026), Y(true), "November"),
	row("A 6240 Z", "KAWASAKI", "D'Tracker 150", 2016, d(23, 11, 2022), Y(true), "November"),
	row("A 6242 Z", "KAWASAKI", "D'Tracker 150", 2016, d(23, 11, 2022), Y(true), "November"),
	row("A 6239 Z", "KAWASAKI", "D'Tracker 150", 2016, d(23, 11, 2022), Y(true), "November"),
	row("A 6226 Z", "KAWASAKI", "Versys 650", 2016, d(17, 11, 2022), Y(true), "November"),
	row("A 6228 Z", "HONDA", "Vario 150", 2016, d(11, 11, 2022), Y(true), "November"),
	row("A 6225 Z", "KAWASAKI", "Versys 650", 2016, d(17, 11, 2022), Y(true), "November"),
	row("A 6243 Z", "KAWASAKI", "D'Tracker 150", 2016, d(23, 11, 2022), Y(true), "November"),
	row("A 1467", "SUZUKI", "Ertiga", 2015, d(20, 11, 2022), Y(false), "November"),
	row("A 1275", "TOYOTA", "Avanza A/T", 2013, d(28, 11, 2022), Y(false), "November"),
	row("A 8287", "TOYOTA", "Hilux Double Cab", 2015, d(19, 11, 2021), Y(true), "November"),
	row("A 8288", "TOYOTA", "Hilux Double Cab", 2015, d(19, 11, 2025), Y(true), "November"),
	row("A 8289", "TOYOTA", "Hilux Double Cab", 2015, d(19, 11, 2021), Y(true), "November"),
	row("A 8397", "HINO", "Tronton (Derek)", 2019, d(20, 11, 2022), Y(true), "November"),
	row("A 5961 Z", "HONDA", "Mega Pro", 2015, d(21, 12, 2022), Y(false), "Desember"),
	row("A 5960 Z", "HONDA", "Mega Pro", 2015, d(21, 12, 2022), Y(true), "Desember"),
	row("A 3824 Z", "HONDA", "Vario 125", 2018, d(17, 12, 2022), Y(false), "Desember"),
	row("A 3801 Z", "HONDA", "Vario 125", 2018, d(17, 12, 2022), Y(false), "Desember"),
	row("A 4284 Z", "HONDA", "VCX 150", 2019, d(4, 12, 2022), Y(true), "Desember"),
	row("A 4285 Z", "HONDA", "VCX 150", 2019, d(4, 12, 2022), Y(true), "Desember"),
	row("A 4288 Z", "HONDA", "VCX 150", 2019, d(4, 12, 2022), Y(true), "Desember"),
	row("A 2731 A", "KAWASAKI", "KLX 150", 2013, d(13, 12, 2028), Y(false), "Desember"),
	row("A 2732 A", "KAWASAKI", "KLX 150", 2013, d(13, 12, 2028), Y(false), "Desember"),
	row("A 2733 A", "KAWASAKI", "KLX 150", 2013, d(13, 12, 2028), Y(false), "Desember"),
	row("A 7081", "TOYOTA", "HIACE", 2015, d(29, 12, 2022), Y(true), "Desember"),
	row("A 1491", "MITSUBISHI", "Pajero", 2015, d(17, 12, 2022), Y(false), "Desember"),
	row("A 1399", "MITSUBISHI", "Pajero", 2014, d(17, 12, 2022), Y(false), "Desember"),
	row("A 1506", "MITSUBISHI", "Outlander M/T", 2015, d(17, 12, 2022), Y(false), "Desember")
];
function normalizePlat(plat) {
	return plat.replace(/\s+/g, " ").trim().toUpperCase();
}
var TAX_CONTROL_BY_PLAT = new Map(TAX_CONTROL_SEED.map((r) => [normalizePlat(r.plat), r]));
/** "Hari ini" — gunakan tanggal sistem */
function todayISO(d = /* @__PURE__ */ new Date()) {
	return d.toISOString().slice(0, 10);
}
function daysUntil(iso, from = todayISO()) {
	if (!iso) return Number.POSITIVE_INFINITY;
	const a = /* @__PURE__ */ new Date(`${from}T00:00:00`);
	const raw = iso.includes("T") ? iso.slice(0, 10) : iso;
	if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return Number.POSITIVE_INFINITY;
	const b = /* @__PURE__ */ new Date(`${raw}T00:00:00`);
	if (Number.isNaN(b.getTime())) return Number.POSITIVE_INFINITY;
	return Math.round((b.getTime() - a.getTime()) / 864e5);
}
function dueStatus(iso, warnDays = 30) {
	if (!iso) return "aman";
	const d = daysUntil(iso);
	if (d < 0) return "terlambat";
	if (d <= warnDays) return "segera";
	if (d <= 90) return "mendatang";
	return "aman";
}
var DUE_STATUS_LABELS = {
	terlambat: "Terlambat",
	segera: "Segera (≤30 hari)",
	mendatang: "Mendatang (≤90 hari)",
	aman: "Aman"
};
function dueStatusLabel(status) {
	return DUE_STATUS_LABELS[status];
}
function dueCountdownText(iso) {
	if (!iso) return "Belum ada jadwal";
	const d = daysUntil(iso);
	if (d < 0) return `Terlambat ${Math.abs(d)} hari`;
	if (d === 0) return "Jatuh tempo hari ini";
	if (d === 1) return "1 hari lagi";
	return `${d} hari lagi`;
}
function pad$1(n) {
	return String(n).padStart(2, "0");
}
function parseISO(iso) {
	if (!iso || !/^\d{4}-\d{2}-\d{2}/.test(iso)) return null;
	const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
	if (!y || !m || !d) return null;
	return {
		y,
		m,
		d
	};
}
/**
* Hitung jatuh tempo pajak tahunan berikutnya dari masa berlaku + daftar tahun lunas.
*/
function computeNextPajakDue(masaBerlaku, lunasTahun = [], from = todayISO()) {
	const masa = parseISO(masaBerlaku);
	const today = parseISO(from);
	if (!masa || !today) return "";
	const paid = new Set(lunasTahun);
	let year = today.y;
	if (paid.has(year)) year += 1;
	return `${year}-${pad$1(masa.m)}-${pad$1(masa.d)}`;
}
function computeStnkDue(masaBerlaku, from = todayISO()) {
	const masa = parseISO(masaBerlaku);
	const today = parseISO(from);
	if (!masa || !today) return "";
	if (masa.y >= today.y) return `${masa.y}-${pad$1(masa.m)}-${pad$1(masa.d)}`;
	let year = masa.y;
	while (year < today.y) year += 5;
	if (daysUntil(`${year}-${pad$1(masa.m)}-${pad$1(masa.d)}`, from) < 0) year += 5;
	return `${year}-${pad$1(masa.m)}-${pad$1(masa.d)}`;
}
function computeDefaultDueDates(id, tahun) {
	let h = 0;
	for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i) >>> 0;
	const month = h % 12 + 1;
	const day = h % 27 + 1;
	const masa = `2023-${pad$1(month)}-${pad$1(day)}`;
	return {
		pajakJatuhTempo: computeNextPajakDue(masa, []),
		stnkJatuhTempo: computeStnkDue(masa)
	};
}
function isPajakSudahBayar(v, from = todayISO()) {
	const year = parseISO(from)?.y ?? (/* @__PURE__ */ new Date()).getFullYear();
	return (v.pajakLunasTahun ?? []).includes(year);
}
function isStnkSudahBayar(v) {
	return Boolean(v.stnkSudahBayar);
}
function applyTaxControl(v, row) {
	const pajakJatuhTempo = computeNextPajakDue(row.masaBerlaku, []);
	const stnkJatuhTempo = computeStnkDue(row.masaBerlaku);
	return {
		...v,
		pajakMasaBerlaku: row.masaBerlaku,
		pajakLunasTahun: [],
		pajakJatuhTempo,
		stnkJatuhTempo,
		stnkSudahBayar: false,
		pajakBulan: row.bulan
	};
}
/**
* Lengkapi field jatuh tempo yang masih kosong.
* Tidak menimpa nilai yang sudah diisi user.
*/
function ensureVehicleDueDates(v) {
	const hasPajak = Boolean(v.pajakJatuhTempo);
	const hasStnk = Boolean(v.stnkJatuhTempo);
	const hasLunas = Array.isArray(v.pajakLunasTahun);
	const hasStnkFlag = typeof v.stnkSudahBayar === "boolean";
	if (hasPajak && hasStnk && hasLunas && hasStnkFlag) return {
		...v,
		pajakLunasTahun: v.pajakLunasTahun ?? [],
		stnkSudahBayar: Boolean(v.stnkSudahBayar)
	};
	if (v.pajakMasaBerlaku) {
		const lunas = v.pajakLunasTahun ?? [];
		return {
			...v,
			pajakLunasTahun: lunas,
			pajakJatuhTempo: v.pajakJatuhTempo || computeNextPajakDue(v.pajakMasaBerlaku, lunas),
			stnkJatuhTempo: v.stnkJatuhTempo || computeStnkDue(v.pajakMasaBerlaku),
			stnkSudahBayar: hasStnkFlag ? Boolean(v.stnkSudahBayar) : false
		};
	}
	const platKey = normalizePlat(v.plat);
	const control = TAX_CONTROL_BY_PLAT.get(platKey);
	if (control) {
		const applied = applyTaxControl(v, control);
		return {
			...applied,
			pajakJatuhTempo: v.pajakJatuhTempo || applied.pajakJatuhTempo,
			stnkJatuhTempo: v.stnkJatuhTempo || applied.stnkJatuhTempo,
			pajakLunasTahun: hasLunas ? v.pajakLunasTahun ?? [] : applied.pajakLunasTahun,
			stnkSudahBayar: hasStnkFlag ? Boolean(v.stnkSudahBayar) : applied.stnkSudahBayar,
			pajakMasaBerlaku: v.pajakMasaBerlaku || applied.pajakMasaBerlaku,
			pajakBulan: v.pajakBulan || applied.pajakBulan
		};
	}
	if (hasPajak && hasStnk) return {
		...v,
		pajakLunasTahun: v.pajakLunasTahun ?? [],
		stnkSudahBayar: Boolean(v.stnkSudahBayar)
	};
	return {
		...v,
		pajakLunasTahun: v.pajakLunasTahun ?? [],
		stnkSudahBayar: Boolean(v.stnkSudahBayar)
	};
}
function markPajakPaid(v, from = todayISO()) {
	const year = parseISO(from)?.y ?? (/* @__PURE__ */ new Date()).getFullYear();
	const lunas = new Set(v.pajakLunasTahun ?? []);
	lunas.add(year);
	const masa = v.pajakMasaBerlaku || v.pajakJatuhTempo;
	const lunasArr = Array.from(lunas).sort();
	return {
		pajakLunasTahun: lunasArr,
		pajakMasaBerlaku: masa,
		pajakJatuhTempo: computeNextPajakDue(masa, lunasArr, from)
	};
}
function markPajakUnpaid(v, from = todayISO()) {
	const year = parseISO(from)?.y ?? (/* @__PURE__ */ new Date()).getFullYear();
	const lunasArr = (v.pajakLunasTahun ?? []).filter((y) => y !== year);
	const masa = v.pajakMasaBerlaku || v.pajakJatuhTempo;
	return {
		pajakLunasTahun: lunasArr,
		pajakMasaBerlaku: masa,
		pajakJatuhTempo: computeNextPajakDue(masa, lunasArr, from)
	};
}
function markStnkPaid(_v) {
	return { stnkSudahBayar: true };
}
function markStnkUnpaid(_v) {
	return { stnkSudahBayar: false };
}
function pkbNotaKey(kind, vehicleId, year) {
	const id = String(vehicleId || "").toUpperCase();
	return kind === "pkb" ? `PKB-${year}-${id}` : `STNK-${year}-${id}`;
}
/** Cari nota PKB/STNK — id lama (huruf kecil) dan resmi (huruf besar). */
function findPkbUsage(usages, vehicleId, year, kind) {
	const keys = new Set([
		vehicleId,
		vehicleId.toUpperCase(),
		vehicleId.toLowerCase()
	].map((id) => kind === "pkb" ? `PKB-${year}-${id}` : `STNK-${year}-${id}`));
	return usages.find((u) => keys.has(String(u.nomorNota ?? "")));
}
function pkbJenisServis(kind) {
	return kind === "pkb" ? "Pajak Tahunan" : "Ganti STNK 5 Tahunan";
}
/** Unit yang perlu perhatian pajak/STNK (≤90 hari atau terlambat), belum lunas */
function collectTaxAlerts(vehicles) {
	const alerts = [];
	for (const raw of vehicles) {
		const v = ensureVehicleDueDates(raw);
		if (!isPajakSudahBayar(v) && v.pajakJatuhTempo) {
			const status = dueStatus(v.pajakJatuhTempo);
			if (status === "terlambat" || status === "segera" || status === "mendatang") alerts.push({
				vehicle: v,
				kind: "pajak",
				due: v.pajakJatuhTempo,
				status,
				days: daysUntil(v.pajakJatuhTempo)
			});
		}
		if (!isStnkSudahBayar(v) && v.stnkJatuhTempo) {
			const status = dueStatus(v.stnkJatuhTempo);
			if (status === "terlambat" || status === "segera" || status === "mendatang") alerts.push({
				vehicle: v,
				kind: "stnk",
				due: v.stnkJatuhTempo,
				status,
				days: daysUntil(v.stnkJatuhTempo)
			});
		}
	}
	const rank = {
		terlambat: 0,
		segera: 1,
		mendatang: 2,
		aman: 3
	};
	return alerts.sort((a, b) => {
		const r = rank[a.status] - rank[b.status];
		if (r !== 0) return r;
		return a.days - b.days;
	});
}
function v(id, merk, jenis, tahun, plat, kategori, _kodeRekening, _anggaranDokumen, paguBbm, paguPkb, paguPemeliharaan, bbmHargaPerLiter, bbmLiterPerBulan, bbmVolumeBulan, pemegang = "") {
	const rek = officialRekening(kategori);
	return {
		id,
		merk,
		jenis,
		tahun,
		plat,
		pemegang,
		kategori,
		kodeRekening: rek.kodeRekening,
		kodeSubKegiatan: rek.kodeSubKegiatan,
		anggaran: paguBbm + paguPkb + paguPemeliharaan,
		paguBbm,
		paguPkb,
		paguPemeliharaan,
		bbmHargaPerLiter,
		bbmLiterPerBulan,
		bbmVolumeBulan,
		pajakJatuhTempo: "",
		stnkJatuhTempo: "",
		createdAt: "2026-01-01T00:00:00.000Z"
	};
}
/** Data dari RUP 2026 PEMELIHARAAN KENDARAAN (unit berpagu saja) */
var _BASE_SEED_VEHICLES = [
	v("r2-001", "KAWASAKI", "D'Tracker 150", 2015, "A 5981 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 175e3, 2116282, 13500, 27, 7, ""),
	v("r2-002", "KAWASAKI", "D'Tracker 150", 2015, "A 5982 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 175e3, 2116282, 13500, 27, 7, ""),
	v("r2-003", "KAWASAKI", "D'Tracker 150", 2015, "A 5983 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 175e3, 2116282, 13500, 27, 7, ""),
	v("r2-004", "KAWASAKI", "D'Tracker 150", 2015, "A 5984 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 175e3, 2116282, 13500, 27, 7, ""),
	v("r2-005", "KAWASAKI", "D'Tracker 150", 2015, "A 5985 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 175e3, 2116282, 13500, 27, 7, ""),
	v("r2-006", "KAWASAKI", "D'Tracker 150", 2016, "A 6240 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 275800, 2116282, 13500, 27, 7, ""),
	v("r2-007", "KAWASAKI", "D'Tracker 150", 2016, "A 6242 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 275800, 2116282, 13500, 27, 7, ""),
	v("r2-008", "KAWASAKI", "D'Tracker 150", 2016, "A 6243 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 275800, 2116282, 13500, 27, 7, ""),
	v("r2-009", "KAWASAKI", "D'Tracker 150", 2015, "A 5992 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 208400, 2116282, 13500, 27, 7, ""),
	v("r2-010", "KAWASAKI", "KLX 150", 2013, "A 2732 A", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 146e3, 2116282, 13500, 27, 7, ""),
	v("r2-011", "KAWASAKI", "KLX 150", 2013, "A 2733 A", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 146e3, 2116282, 13500, 27, 7, ""),
	v("r2-013", "HONDA", "Vario 150", 2016, "A 6227 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-014", "HONDA", "Vario 150", 2016, "A 6228 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-015", "HONDA", "Vario 150", 2016, "A 6229 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-016", "HONDA", "Vario 150", 2016, "A 6244 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-017", "HONDA", "Vario 150", 2016, "A 6230 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-018", "HONDA", "Vario 150", 2016, "A 6231 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-019", "HONDA", "Vario 150", 2016, "A 6232 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-020", "HONDA", "Vario 150", 2016, "A 6233 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-021", "HONDA", "Vario 150", 2016, "A 6234 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-022", "HONDA", "Vario 150", 2016, "A 6236 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 135e3, 1669605, 13500, 27, 7, ""),
	v("r2-023", "HONDA", "VCX 150", 2019, "A 4284 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 22e4, 1669605, 13500, 27, 7, ""),
	v("r2-024", "HONDA", "VCX 150", 2019, "A 4285 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 22e4, 1669605, 13500, 27, 7, ""),
	v("r2-025", "HONDA", "VCX 150", 2019, "A 4288 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 22e4, 1669605, 13500, 27, 7, ""),
	v("r2-026", "HONDA", "Mega Pro", 2015, "A 5977 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 209400, 1669605, 13500, 27, 7, ""),
	v("r2-027", "HONDA", "CB150R", 2016, "A 6146 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 196e3, 1669605, 13500, 27, 7, ""),
	v("r2-028", "HONDA", "CB150R", 2016, "A 6143 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 212e3, 1669605, 13500, 27, 7, ""),
	v("r2-029", "HONDA", "CB150R", 2016, "A 6144 Z", "r2_dinas", "5.1.02.03.02.0038", 49e5, 2551500, 204e3, 1669605, 13500, 27, 7, ""),
	v("r2-030", "HONDA", "CB150R", 2016, "A 6145 Z", "r2_dinas", "5.1.02.03.02.0038", 1969605, 0, 3e5, 1669605, 13500, 0, 0, ""),
	v("r2-031", "HONDA", "Mega Pro", 2015, "A 5961 Z", "r2_dinas", "5.1.02.03.02.0038", 1849605, 0, 18e4, 1669605, 13500, 0, 0, ""),
	v("r2-032", "HONDA", "Revo", 2011, "A 2938 A", "r2_dinas", "5.1.02.03.02.0038", 1790605, 0, 121e3, 1669605, 13500, 0, 0, ""),
	v("r2-012", "KAWASAKI", "D'Tracker 150", 2015, "A 5990 Z", "r2_dinas", "5.1.02.03.02.0038", 175800, 0, 175800, 0, 13500, 0, 0, ""),
	v("r2-033", "YAMAHA", "FJR 1300AP", 2014, "A 6222 Z", "r2_dinas", "5.1.02.03.02.0038", 155e4, 0, 155e4, 0, 0, 0, 0, ""),
	v("r2-034", "YAMAHA", "FJR 1300AP", 2014, "A 6223 Z", "r2_dinas", "5.1.02.03.02.0038", 155e4, 0, 155e4, 0, 0, 0, 0, ""),
	v("es-001", "TOYOTA", "All New Fortuner 4x2 2.4 VRZ A/T Diesel", 2016, "A 1639", "r4_eselon", "5.1.02.03.02.0035", 4218e4, 165e5, 32e5, 2248e4, 16500, 100, 10, ""),
	v("es-002", "TOYOTA", "All New Hilux Double Cabin V A/T Diesel", 2016, "A 8324", "r4_eselon", "5.1.02.03.02.0035", 3676e4, 165e5, 325e4, 19657e3, 16500, 100, 10, ""),
	v("es-003", "TOYOTA", "New Corolla Altis 1.8 V A/T", 2016, "A 1547", "r4_eselon", "5.1.02.03.02.0035", 3676e4, 135e5, 28e5, 19657e3, 13500, 100, 10, ""),
	v("es-004", "TOYOTA", "Rush S A/T", 2015, "A 1502", "r4_eselon", "5.1.02.03.02.0035", 3676e4, 135e5, 1759e3, 19657e3, 13500, 100, 10, ""),
	v("es-005", "MITSUBISHI", "Pajero", 2015, "A 1491", "r4_eselon", "5.1.02.03.02.0035", 3676e4, 165e5, 2926e3, 18621e3, 16500, 100, 10, ""),
	v("es-006", "MITSUBISHI", "Pajero", 2014, "A 1399", "r4_eselon", "5.1.02.03.02.0035", 3676e4, 165e5, 2926e3, 18621e3, 16500, 100, 10, ""),
	v("es-007", "MITSUBISHI", "Outlander M/T", 2015, "A 1506", "r4_eselon", "5.1.02.03.02.0035", 3676e4, 135e5, 2065e3, 18621e3, 13500, 100, 10, ""),
	v("op4-001", "TOYOTA", "All New Fortuner 4X2 2.4 G M/T", 2016, "A 1563", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 32e5, 21e6, 16500, 100, 10, ""),
	v("op4-002", "TOYOTA", "Hilux Double Cab", 2016, "A 8318", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 325e4, 21e6, 16500, 100, 10, ""),
	v("op4-003", "TOYOTA", "Hilux Double Cab", 2016, "A 8328", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 325e4, 21e6, 16500, 100, 10, ""),
	v("op4-004", "TOYOTA", "Hilux Double Cab", 2016, "A 8341", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 325e4, 21e6, 16500, 100, 10, ""),
	v("op4-005", "TOYOTA", "Hilux Double Cab", 2015, "A 8288", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 2926e3, 21e6, 16500, 100, 10, ""),
	v("op4-006", "TOYOTA", "Hilux Double Cab", 2015, "A 8289", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 2926e3, 21e6, 16500, 100, 10, ""),
	v("op4-007", "TOYOTA", "Hilux Double Cab", 2015, "A 8287", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 2926e3, 21e6, 16500, 100, 10, ""),
	v("op4-008", "TOYOTA", "Rush M/T", 2011, "A 951", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 1675e3, 195e5, 13500, 100, 10, ""),
	v("op4-009", "TOYOTA", "Rush A/T", 2011, "A 1025", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 1675e3, 19993100, 13500, 100, 10, ""),
	v("op4-010", "TOYOTA", "Rush M/T", 2015, "A 1504", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 135e4, 195e5, 13500, 100, 10, ""),
	v("op4-011", "TOYOTA", "Rush M/T", 2012, "A 1170", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 135e4, 195e5, 13500, 100, 10, ""),
	v("op4-012", "TOYOTA", "Rush S A/T", 2015, "A 1503", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 1759e3, 2e7, 13500, 100, 10, ""),
	v("op4-013", "TOYOTA", "Rush S M/T", 2015, "A 1171", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 1759e3, 195e5, 13500, 100, 10, ""),
	v("op4-014", "TOYOTA", "Rush A/T", 2012, "A 506", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 135e4, 195e5, 13500, 100, 10, ""),
	v("op4-015", "TOYOTA", "Avanza Veloz A/T", 2016, "A 1565", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 22e5, 2e7, 13500, 100, 10, ""),
	v("op4-016", "TOYOTA", "Avanza A/T", 2013, "A 1275", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 1350600, 195e5, 13500, 100, 10, ""),
	v("op4-017", "TOYOTA", "HIACE", 2015, "A 7081", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 165e5, 315e4, 21e6, 16500, 100, 10, ""),
	v("op4-018", "TOYOTA", "Hilux Single Cab", 2016, "A 8334", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 165e5, 25e5, 21e6, 16500, 100, 10, ""),
	v("op4-019", "TOYOTA", "Hilux Single Cab", 2011, "A 8114", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 1728500, 195e5, 13500, 100, 10, ""),
	v("op4-020", "NISSAN", "Navara Double Cab", 2013, "A 8686", "r4_operasional", "5.1.02.03.02.0035", 3943e4, 165e5, 3391500, 21e6, 16500, 100, 10, ""),
	v("op4-021", "HONDA", "CR-V A/T", 2011, "A 85", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 135e5, 2460300, 21e6, 13500, 100, 10, ""),
	v("op4-022", "ISUZU", "Elf Micro Bus", 2014, "A 7067", "r4_operasional", "5.1.02.03.02.0035", 3676e4, 165e5, 216e4, 21e6, 16500, 100, 10, ""),
	v("mot-001", "KAWASAKI", "Versys 650", 2016, "A 6225 Z", "motoris", "5.1.02.03.02.0036", 15655e3, 5346e3, 1185e3, 9124e3, 13500, 36, 11, ""),
	v("mot-002", "KAWASAKI", "Versys 650", 2016, "A 6226 Z", "motoris", "5.1.02.03.02.0036", 15655e3, 5346e3, 1185e3, 9124e3, 13500, 36, 11, ""),
	v("mot-003", "HONDA", "CRF 250", 2019, "A 4338 Z", "motoris", "5.1.02.03.02.0036", 8349e3, 5346e3, 65e4, 2353e3, 13500, 36, 11, ""),
	v("mot-004", "HONDA", "CRF 250", 2019, "A 4332 Z", "motoris", "5.1.02.03.02.0036", 8349e3, 5346e3, 65e4, 2353e3, 13500, 36, 11, ""),
	v("r6-001", "HINO", "Mobil Crane", 2025, "A 8242", "r6_operasional", "5.1.02.03.02.0040", 3711e4, 198e5, 2164e3, 0xd061b4, 16500, 120, 10, ""),
	v("r6-002", "HINO", "Light Truck Sky", 2015, "A 8302", "r6_operasional", "5.1.02.03.02.0040", 3711e4, 198e5, 2599e3, 0xd061b4, 16500, 120, 10, ""),
	v("r6-003", "HINO", "Light Truck Dalmas", 2018, "A 8382", "r6_operasional", "5.1.02.03.02.0040", 3711e4, 198e5, 3285e3, 0xd061b4, 16500, 120, 10, ""),
	v("r6-004", "HINO", "Tronton (Derek)", 2019, "A 8397", "r6_operasional", "5.1.02.03.02.0040", 3711e4, 198e5, 6566e3, 0xd061b4, 16500, 120, 10, "")
];
/** Unit merah di RUP ("proses hapus") — dihapus dari armada */
var DELETE_PLATS = new Set(["A 2731 A"].map(normalizePlat));
new Set(_BASE_SEED_VEHICLES.map((veh) => normalizePlat(veh.plat)));
var RUP_BY_PLAT = new Map(_BASE_SEED_VEHICLES.map((veh) => [normalizePlat(veh.plat), veh]));
var RUP_BY_ID = new Map(_BASE_SEED_VEHICLES.map((veh) => [veh.id, veh]));
/** Overlay pagu + komponen BBM/PKB/pemeliharaan dari RUP, tanpa menimpa identitas/pajak user */
function applyRupPagu(veh) {
	const src = RUP_BY_ID.get(veh.id) ?? RUP_BY_PLAT.get(normalizePlat(veh.plat));
	if (!src) {
		const rek = officialRekening(veh.kategori);
		return {
			...veh,
			kodeRekening: rek.kodeRekening,
			kodeSubKegiatan: rek.kodeSubKegiatan
		};
	}
	const rek = officialRekening(src.kategori);
	return {
		...veh,
		kategori: src.kategori,
		kodeRekening: rek.kodeRekening,
		kodeSubKegiatan: rek.kodeSubKegiatan,
		anggaran: src.anggaran,
		paguBbm: src.paguBbm,
		paguPkb: src.paguPkb,
		paguPemeliharaan: src.paguPemeliharaan,
		bbmHargaPerLiter: src.bbmHargaPerLiter,
		bbmLiterPerBulan: src.bbmLiterPerBulan,
		bbmVolumeBulan: src.bbmVolumeBulan
	};
}
function mergeTaxControlIntoVehicles(list) {
	return list.map((veh) => {
		const row = TAX_CONTROL_BY_PLAT.get(normalizePlat(veh.plat));
		if (row) return applyTaxControl(veh, row);
		return ensureVehicleDueDates(veh);
	});
}
var SEED_VEHICLES = mergeTaxControlIntoVehicles(_BASE_SEED_VEHICLES);
var SEED_TOTAL_ANGGARAN = SEED_VEHICLES.reduce((s, veh) => s + veh.anggaran, 0);
SEED_VEHICLES.reduce((s, veh) => s + veh.paguBbm, 0);
var PAGU_KOMPONEN_LABEL = {
	bbm: "BBM",
	pkb: "PKB (pajak)",
	pemeliharaan: "Pemeliharaan"
};
function num(n) {
	return typeof n === "number" && Number.isFinite(n) && n > 0 ? n : 0;
}
/** Pagu BBM RUP = harga/liter × liter/bulan × volume bulan */
function hitungPaguBbm(v) {
	return num(v.bbmHargaPerLiter) * num(v.bbmLiterPerBulan) * num(v.bbmVolumeBulan);
}
/** Pagu total unit — selalu jumlah 3 komponen, bukan angka lepas */
function paguTotal(v) {
	return num(v.paguBbm) + num(v.paguPkb) + num(v.paguPemeliharaan);
}
/** Samakan anggaran dengan BBM + PKB + pemeliharaan */
function syncPaguUnit(v) {
	const paguBbm = num(v.paguBbm);
	const paguPkb = num(v.paguPkb);
	const paguPemeliharaan = num(v.paguPemeliharaan);
	return {
		...v,
		paguBbm,
		paguPkb,
		paguPemeliharaan,
		anggaran: paguBbm + paguPkb + paguPemeliharaan
	};
}
function paguField(k) {
	if (k === "bbm") return "paguBbm";
	if (k === "pkb") return "paguPkb";
	return "paguPemeliharaan";
}
function komponenSisa(v, k) {
	if (k === "bbm") return Math.max(0, (v.paguBbm || 0) - (v.terpakaiBbm || 0));
	if (k === "pkb") return Math.max(0, (v.paguPkb || 0) - (v.terpakaiPkb || 0));
	return Math.max(0, (v.paguPemeliharaan || 0) - (v.terpakaiPemeliharaan || 0));
}
function komponenKelebihan(v, k) {
	if (k === "bbm") return Math.max(0, (v.terpakaiBbm || 0) - (v.paguBbm || 0));
	if (k === "pkb") return Math.max(0, (v.terpakaiPkb || 0) - (v.paguPkb || 0));
	return Math.max(0, (v.terpakaiPemeliharaan || 0) - (v.paguPemeliharaan || 0));
}
function normalizeSubsidy(s) {
	if (!s || !s.fromVehicleId || !s.toVehicleId) return null;
	if (s.fromVehicleId === s.toVehicleId) return null;
	const nominal = typeof s.nominal === "number" && s.nominal > 0 ? Math.round(s.nominal) : 0;
	if (!nominal) return null;
	const komponen = s.komponen === "bbm" || s.komponen === "pkb" ? s.komponen : "pemeliharaan";
	return {
		id: s.id || `sub-${Date.now().toString(36)}`,
		fromVehicleId: s.fromVehicleId,
		toVehicleId: s.toVehicleId,
		komponen,
		nominal,
		tanggal: s.tanggal || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		alasan: s.alasan ?? "",
		createdAt: s.createdAt || (/* @__PURE__ */ new Date()).toISOString()
	};
}
var SERVICE_KIND_LABELS = {
	servis: "Servis",
	perbaikan: "Perbaikan",
	ganti_part: "Ganti Part",
	bbm: "BBM",
	pajak: "Pajak / STNK",
	lainnya: "Lainnya"
};
/** Jenis pekerjaan per kategori — dipakai di form input */
var SERVICE_TYPE_BY_KIND = {
	servis: [
		"Servis Berkala",
		"Servis Ringan",
		"Servis Besar",
		"Ganti Oli",
		"Ganti Oli + Filter",
		"Tune Up",
		"Cuci & Detailing",
		"Inspeksi Rutin"
	],
	perbaikan: [
		"Perbaikan Mesin",
		"Perbaikan Transmisi",
		"Perbaikan Rem",
		"Perbaikan AC",
		"Perbaikan Kelistrikan",
		"Perbaikan Suspensi",
		"Perbaikan Body / Cat",
		"Perbaikan Radiator",
		"Perbaikan Hidrolik",
		"Overhaul"
	],
	ganti_part: [
		"Ganti Ban",
		"Ganti Kampas Rem",
		"Ganti Aki",
		"Ganti Rantai + Gir",
		"Ganti Filter",
		"Ganti Busi",
		"Ganti Shock Absorber",
		"Ganti Spare Part Lain"
	],
	bbm: [
		"Isi BBM Pertalite",
		"Isi BBM Pertamax",
		"Isi BBM Solar",
		"Isi BBM Dexlite",
		"Isi BBM Pertamina Dex",
		"Isi BBM"
	],
	pajak: [
		"Pajak Tahunan",
		"Ganti STNK 5 Tahunan",
		"Pajak / STNK"
	],
	lainnya: [
		"Lainnya",
		"Towing / Derek",
		"Pemeriksaan Dinas"
	]
};
var ALL_SERVICE_TYPES = Object.values(SERVICE_TYPE_BY_KIND).flat();
/** Infer kategori dari jenis (untuk data lama tanpa field kind) */
function inferServiceKind(jenisServis) {
	const j = jenisServis.toLowerCase();
	if (/bbm|bensin|solar|pertalite|pertamax|dexlite|pertamina dex|spbu|isi bahan bakar/.test(j)) return "bbm";
	if (/pajak|stnk/.test(j)) return "pajak";
	if (/perbaikan|overhaul|towing|derek|body|cat|radiator|hidrolik|transmisi|kelistrikan|suspensi/.test(j)) return "perbaikan";
	if (/ganti ban|ganti kampas|ganti aki|ganti rantai|ganti filter|ganti busi|ganti shock|ganti part|ganti oli/.test(j)) return "ganti_part";
	if (/servis|tune|inspeksi|cuci|oli/.test(j)) return "servis";
	return "lainnya";
}
function getServiceKind(u) {
	return u.kategoriPekerjaan ?? inferServiceKind(u.jenisServis);
}
function serviceKindBadgeVariant(kind) {
	switch (kind) {
		case "servis": return "success";
		case "perbaikan": return "warning";
		case "ganti_part": return "info";
		case "bbm": return "accent";
		case "pajak": return "accent";
		default: return "default";
	}
}
function summarizeServiceHistory(records) {
	let servis = 0;
	let perbaikan = 0;
	let gantiPart = 0;
	let bbm = 0;
	let totalBiaya = 0;
	let biayaBbm = 0;
	const sorted = [...records].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
	for (const u of records) {
		totalBiaya += u.biaya;
		const k = getServiceKind(u);
		if (k === "servis") servis += 1;
		else if (k === "perbaikan") perbaikan += 1;
		else if (k === "ganti_part") gantiPart += 1;
		else if (k === "bbm") {
			bbm += 1;
			biayaBbm += u.biaya;
		}
	}
	return {
		total: records.length,
		servis,
		perbaikan,
		gantiPart,
		bbm,
		totalBiaya,
		biayaBbm,
		lastDate: sorted[0]?.tanggal ?? null,
		lastJenis: sorted[0]?.jenisServis ?? null
	};
}
function usageKomponen(u) {
	const k = getServiceKind(u);
	if (k === "bbm") return "bbm";
	if (k === "pajak") return "pkb";
	return "pemeliharaan";
}
var QTY_TAIL = /^(.*)\(([\d.,]+)\s*([A-Za-z./]*)\s*\)\s*$/;
function parsePartString(raw) {
	let s = String(raw ?? "").trim();
	let hargaSatuan = 0;
	const at = s.match(/@\s*Rp?\s*([\d.]+)/i);
	if (at) {
		hargaSatuan = Number(String(at[1]).replace(/\D/g, "")) || 0;
		s = s.replace(/@\s*Rp?\s*[\d.]+/i, "").trim();
	}
	const m = s.match(QTY_TAIL);
	if (m) {
		const qty = Number(String(m[2]).replace(",", ".")) || 1;
		const satuan = (m[3] || "pcs").trim() || "pcs";
		return {
			name: m[1].trim().replace(/[·,]+$/, "").trim() || s,
			qty,
			satuan,
			hargaSatuan,
			jumlah: hargaSatuan > 0 ? Math.round(qty * hargaSatuan) : 0
		};
	}
	return {
		name: s,
		qty: 1,
		satuan: "pcs",
		hargaSatuan,
		jumlah: hargaSatuan
	};
}
function lineJumlah(line) {
	if (line.jumlah > 0) return line.jumlah;
	if (line.qty > 0 && line.hargaSatuan > 0) return Math.round(line.qty * line.hargaSatuan);
	return 0;
}
function formatPartLine(line) {
	const qty = Number.isInteger(line.qty) ? String(line.qty) : String(line.qty);
	return `${`${line.name} (${qty} ${line.satuan || "pcs"})`.trim()}${line.hargaSatuan > 0 ? ` @ Rp ${line.hargaSatuan}` : ""}`;
}
function normalizeSpareLines(lines, names) {
	if (Array.isArray(lines) && lines.length > 0) return lines.map((l) => ({
		name: String(l.name ?? "").trim(),
		qty: Number(l.qty) > 0 ? Number(l.qty) : 1,
		satuan: String(l.satuan || "pcs").trim() || "pcs",
		hargaSatuan: Math.max(0, Number(l.hargaSatuan) || 0),
		jumlah: 0
	})).map((l) => ({
		...l,
		jumlah: lineJumlah(l)
	})).filter((l) => l.name);
	return (names ?? []).map(parsePartString).filter((l) => l.name);
}
function spareLinesTotal(lines) {
	return lines.reduce((s, l) => s + lineJumlah(l), 0);
}
function emptySpareLine() {
	return {
		name: "",
		qty: 1,
		satuan: "pcs",
		hargaSatuan: 0,
		jumlah: 0
	};
}
var BBM_JENIS_LIST = [
	"pertalite",
	"pertamax",
	"solar",
	"dexlite",
	"pertamina_dex"
];
var BBM_JENIS_LABELS = {
	pertalite: "Pertalite",
	pertamax: "Pertamax",
	solar: "Solar",
	dexlite: "Dexlite",
	pertamina_dex: "Pertamina Dex"
};
var BBM_JENIS_SERVICE = {
	pertalite: "Isi BBM Pertalite",
	pertamax: "Isi BBM Pertamax",
	solar: "Isi BBM Solar",
	dexlite: "Isi BBM Dexlite",
	pertamina_dex: "Isi BBM Pertamina Dex"
};
/** Harga/liter default. Admin bisa ubah di menu BBM. */
var DEFAULT_BBM_HARGA = {
	pertalite: 13500,
	pertamax: 12300,
	solar: 16500,
	dexlite: 13600,
	pertamina_dex: 14050
};
function normalizeBbmHarga(raw) {
	const next = { ...DEFAULT_BBM_HARGA };
	for (const k of BBM_JENIS_LIST) {
		const n = raw?.[k];
		if (typeof n === "number" && Number.isFinite(n) && n >= 0) next[k] = n;
	}
	return next;
}
/** Jatah liter tahunan = liter/bulan × volume bulan (RUP) */
function jatahLiterTahunan(v) {
	return (v.bbmLiterPerBulan || 0) * (v.bbmVolumeBulan || 0);
}
function isBbmUsage(u) {
	return getServiceKind(u) === "bbm";
}
function literDariRiwayat(usages) {
	return usages.reduce((s, u) => s + (isBbmUsage(u) ? u.literBbm || 0 : 0), 0);
}
function literBulanIni(usages, now = /* @__PURE__ */ new Date()) {
	const key = monthKey(now.toISOString().slice(0, 10));
	return usages.reduce((s, u) => {
		if (!isBbmUsage(u)) return s;
		return monthKey(u.tanggal) === key ? s + (u.literBbm || 0) : s;
	}, 0);
}
function biayaBulanIni(usages, now = /* @__PURE__ */ new Date()) {
	const key = monthKey(now.toISOString().slice(0, 10));
	return usages.reduce((s, u) => {
		if (!isBbmUsage(u)) return s;
		return monthKey(u.tanggal) === key ? s + u.biaya : s;
	}, 0);
}
function inferBbmJenisFromUsage(u) {
	const blob = `${u.jenisServis ?? ""} ${u.keterangan ?? ""}`.toLowerCase();
	if (/pertamina dex/.test(blob)) return "pertamina_dex";
	if (/dexlite/.test(blob)) return "dexlite";
	if (/pertalite/.test(blob)) return "pertalite";
	if (/\bsolar\b/.test(blob)) return "solar";
	if (/pertamax/.test(blob)) return "pertamax";
	return "pertamax";
}
function inferBbmJenis(v) {
	const blob = `${v.merk} ${v.jenis}`.toLowerCase();
	if (/pertamina dex/.test(blob)) return "pertamina_dex";
	if (/dexlite/.test(blob)) return "dexlite";
	if (/solar|diesel|hino|hilux|elf|hiace|tronton|crane|navara|pajero|fortuner|dalmas|skylift|derek/.test(blob)) return "dexlite";
	if ((v.bbmHargaPerLiter || 0) >= 15e3) return "dexlite";
	return "pertamax";
}
function applyHargaBbm(v, harga) {
	const nextHarga = harga[inferBbmJenis(v)];
	if (!nextHarga || nextHarga <= 0) return v;
	const paguBbm = nextHarga * (v.bbmLiterPerBulan || 0) * (v.bbmVolumeBulan || 0);
	return {
		...v,
		bbmHargaPerLiter: nextHarga,
		paguBbm,
		anggaran: paguTotal({
			...v,
			paguBbm
		})
	};
}
var SEED_NOTA = /^ND-2026-(BBM-)?\d{3}$/i;
var SEED_BENGKEL = /bengkel umum dishub|bengkel r2 dishub|bengkel ac serang|toko ban banten/i;
/** Riwayat contoh/seed — bukan catatan user (`use-…`) */
function isDummyUsage(u) {
	if (!u?.id) return true;
	if (/^ND-2026-QA/i.test(u.nomorNota ?? "")) return true;
	if (u.id.startsWith("use-") || u.id.startsWith("bbm-off-") || u.id.startsWith("svc-off-") || u.id.startsWith("pkb-off-")) return false;
	if (SEED_NOTA.test(u.nomorNota ?? "")) return true;
	if (SEED_BENGKEL.test(u.bengkel ?? "")) return true;
	return true;
}
function bbmAlert(v, usages) {
	if (v.paguBbm > 0 && (v.progressBbm >= 100 || v.sisaBbm <= 0)) return "habis";
	if (v.progressBbm >= 80) return "hampir";
	const monthLit = literBulanIni(usages);
	if (v.bbmLiterPerBulan > 0 && monthLit > v.bbmLiterPerBulan) return "over_month";
	return "ok";
}
var BBM_ALERT_LABELS = {
	ok: "Aman",
	over_month: "Lebih jatah bulan",
	hampir: "Hampir habis",
	habis: "Pagu habis"
};
function buildBbmRow(vehicle, usages) {
	const own = usages.filter((u) => u.vehicleId === vehicle.id);
	const literTerpakai = literDariRiwayat(own);
	const literJatah = jatahLiterTahunan(vehicle);
	return {
		vehicle,
		literTerpakai,
		literJatah,
		literSisa: Math.max(0, literJatah - literTerpakai),
		literBulan: literBulanIni(own),
		biayaBulan: biayaBulanIni(own),
		alert: bbmAlert(vehicle, own),
		jenisBbm: inferBbmJenis(vehicle)
	};
}
/**
* Penyimpanan ganda: localStorage + IndexedDB.
* Jangan tulis data default sebelum rehydrate selesai.
* Sumber kebenaran di perangkat = snapshot dengan lastChangedAt terbaru.
*/
var IDB_NAME$1 = "pk-dishub-banten";
var IDB_STORE$1 = "kv";
function openDb() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("indexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(IDB_NAME$1, 1);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(IDB_STORE$1)) db.createObjectStore(IDB_STORE$1);
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error ?? /* @__PURE__ */ new Error("idb open failed"));
	});
}
async function idbGet(key) {
	try {
		const db = await openDb();
		return await new Promise((resolve, reject) => {
			const req = db.transaction(IDB_STORE$1, "readonly").objectStore(IDB_STORE$1).get(key);
			req.onsuccess = () => {
				const v = req.result;
				resolve(typeof v === "string" ? v : v == null ? null : String(v));
			};
			req.onerror = () => reject(req.error);
		});
	} catch {
		return null;
	}
}
async function idbSet(key, value) {
	const db = await openDb();
	await new Promise((resolve, reject) => {
		const tx = db.transaction(IDB_STORE$1, "readwrite");
		tx.objectStore(IDB_STORE$1).put(value, key);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
}
async function idbDel(key) {
	try {
		const db = await openDb();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(IDB_STORE$1, "readwrite");
			tx.objectStore(IDB_STORE$1).delete(key);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
	} catch {}
}
function lsGet(key) {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}
function lsSet(key, value) {
	try {
		window.localStorage.setItem(key, value);
		return true;
	} catch {
		return false;
	}
}
function lsDel(key) {
	try {
		window.localStorage.removeItem(key);
	} catch {}
}
/** Baca lastChangedAt dari payload Zustand persist `{ state, version }` atau objek mentah. */
function persistStampFromRaw(raw) {
	if (!raw) return "";
	try {
		const j = JSON.parse(raw);
		return String(j?.state?.lastChangedAt ?? j?.lastChangedAt ?? "");
	} catch {
		return "";
	}
}
/** Pilih snapshot yang lastChangedAt-nya lebih baru. Stamp sama → prefer `a` (biasanya localStorage). */
function pickNewerPersistedRaw(a, b) {
	if (!a) return b;
	if (!b) return a;
	return persistStampFromRaw(b) > persistStampFromRaw(a) ? b : a;
}
var persistWriteChain = Promise.resolve(true);
var persistOkListener = null;
function onPersistOk(fn) {
	persistOkListener = fn;
}
/** Tunggu penulisan yang sedang/baru diantrikan (setelah setState Zustand). */
async function waitForPersistWrite() {
	await Promise.resolve();
	await new Promise((r) => setTimeout(r, 0));
	return persistWriteChain;
}
function chainPersistWrite(task) {
	persistWriteChain = persistWriteChain.then(task, task);
	return persistWriteChain;
}
function notifyPersistOk(ok) {
	persistOkListener?.(ok);
}
function isRevisedUsage(u) {
	if (!u) return false;
	return Boolean(u.revisedAt || u.revisedBy);
}
function usageContentChanged(a, b) {
	if (a.vehicleId !== b.vehicleId) return true;
	if (a.tanggal !== b.tanggal) return true;
	if (a.jenisServis !== b.jenisServis) return true;
	if (a.nomorNota !== b.nomorNota) return true;
	if (a.biaya !== b.biaya) return true;
	if ((a.literBbm || 0) !== (b.literBbm || 0)) return true;
	if ((a.bengkel || "") !== (b.bengkel || "")) return true;
	if ((a.keterangan || "") !== (b.keterangan || "")) return true;
	if ((a.kilometer || 0) !== (b.kilometer || 0)) return true;
	if ((a.sparePartLines ?? []).map((l) => `${l.name}|${l.qty}|${l.hargaSatuan}`).join(";") !== (b.sparePartLines ?? []).map((l) => `${l.name}|${l.qty}|${l.hargaSatuan}`).join(";")) return true;
	return false;
}
/** Seed resmi vs data tersimpan: revisi / input terakhir yang menang. */
function preferRevisedUsage(seed, current) {
	if (!current) return seed;
	if (isRevisedUsage(current)) return current;
	if (usageContentChanged(current, seed)) return current;
	return seed;
}
var OFFICIAL_BBM_PREFIX = "bbm-off-";
var ROWS$2 = [
	[
		"es-001",
		1,
		100,
		13600,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"es-005",
		1,
		100,
		13600,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		1,
		100,
		12350,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		1,
		100,
		12350,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		1,
		100,
		13600,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		1,
		100,
		12350,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		1,
		100,
		13600,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-017",
		1,
		100,
		12350,
		"pertamax",
		"TRI NURTOPO, MT."
	],
	[
		"op4-010",
		1,
		100,
		12350,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		1,
		100,
		12350,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		1,
		100,
		12350,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		1,
		100,
		12350,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		1,
		100,
		12350,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		1,
		100,
		12350,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		1,
		100,
		12350,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		1,
		100,
		12350,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		1,
		100,
		12350,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		1,
		100,
		12350,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		1,
		100,
		12350,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		1,
		100,
		13600,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		1,
		100,
		13600,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		1,
		100,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		1,
		100,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		1,
		100,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		1,
		100,
		13600,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-003",
		1,
		100,
		13600,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		1,
		100,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-004",
		1,
		100,
		13600,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-020",
		1,
		100,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-001",
		2,
		100,
		13500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"es-005",
		2,
		100,
		13500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		2,
		100,
		11800,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		2,
		100,
		11800,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		2,
		100,
		13500,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		2,
		100,
		11800,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		2,
		100,
		13500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-017",
		2,
		100,
		11800,
		"pertamax",
		"TRI NURTOPO, MT."
	],
	[
		"op4-010",
		2,
		100,
		11800,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		2,
		100,
		11800,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		2,
		100,
		11800,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		2,
		100,
		11800,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		2,
		100,
		11800,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		2,
		100,
		11800,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		2,
		100,
		11800,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		2,
		100,
		11800,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		2,
		100,
		11800,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		2,
		100,
		11800,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		2,
		100,
		11800,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		2,
		100,
		13500,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		2,
		100,
		13500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		2,
		100,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		2,
		100,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		2,
		100,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		2,
		100,
		13500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-003",
		2,
		100,
		13500,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		2,
		100,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-004",
		2,
		100,
		13500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-020",
		2,
		100,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-001",
		3,
		100,
		14500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"es-005",
		3,
		100,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		3,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		3,
		100,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		3,
		100,
		14500,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		3,
		100,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		3,
		100,
		14500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-017",
		3,
		100,
		12300,
		"pertamax",
		"TRI NURTOPO, MT."
	],
	[
		"op4-010",
		3,
		100,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		3,
		100,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		3,
		100,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		3,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		3,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		3,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		3,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		3,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		3,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		3,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		3,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		3,
		100,
		14500,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		3,
		100,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		3,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		3,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		3,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		3,
		100,
		14500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-003",
		3,
		100,
		14500,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		3,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-004",
		3,
		100,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-020",
		3,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-001",
		4,
		100,
		14500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"es-005",
		4,
		100,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		4,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		4,
		100,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		4,
		100,
		14500,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		4,
		100,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		4,
		100,
		14500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-017",
		4,
		100,
		12300,
		"pertamax",
		"TRI NURTOPO, MT."
	],
	[
		"op4-010",
		4,
		100,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		4,
		100,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		4,
		100,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		4,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		4,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		4,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		4,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		4,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		4,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		4,
		100,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		4,
		100,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		4,
		100,
		14500,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		4,
		100,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		4,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		4,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		4,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		4,
		100,
		14500,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-003",
		4,
		100,
		14500,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		4,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-004",
		4,
		100,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-020",
		4,
		100,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-001",
		5,
		70,
		27900,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"es-005",
		5,
		70,
		27900,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		5,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		5,
		90,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		5,
		70,
		27900,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		5,
		90,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		5,
		70,
		27900,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-017",
		5,
		70,
		27900,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-010",
		5,
		90,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		5,
		90,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		5,
		90,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		5,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		5,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		5,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		5,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		5,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		5,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		5,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		5,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		5,
		70,
		27900,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		5,
		70,
		27900,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		5,
		70,
		27900,
		"dexlite",
		"TRI NURTOPO, MT."
	],
	[
		"op4-003",
		5,
		70,
		27900,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-020",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-001",
		6,
		70,
		24800,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"es-005",
		6,
		70,
		24800,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		6,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		6,
		90,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		6,
		70,
		24800,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		6,
		90,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		6,
		70,
		24800,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-017",
		6,
		70,
		24800,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-010",
		6,
		90,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		6,
		90,
		12300,
		"pertamax",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		6,
		90,
		12300,
		"pertamax",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		6,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		6,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		6,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		6,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		6,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		6,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		6,
		90,
		12300,
		"pertamax",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		6,
		90,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		6,
		70,
		24800,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		6,
		70,
		24800,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		6,
		70,
		24800,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-003",
		6,
		70,
		24800,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-020",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-001",
		7,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"es-005",
		7,
		70,
		21150,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		7,
		90,
		16250,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		7,
		90,
		16250,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		7,
		70,
		21150,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		7,
		90,
		16250,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		7,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-017",
		7,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-010",
		7,
		80,
		16250,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		7,
		80,
		16250,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		7,
		80,
		16250,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		7,
		80,
		16250,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		7,
		80,
		16250,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		7,
		80,
		16250,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		7,
		80,
		16250,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		7,
		80,
		16250,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		7,
		80,
		16250,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		7,
		80,
		16250,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		7,
		80,
		16250,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		7,
		70,
		21150,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		7,
		70,
		21150,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		7,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		7,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		7,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		7,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-003",
		7,
		70,
		21150,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		7,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-020",
		7,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-001",
		8,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"es-005",
		8,
		70,
		21150,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"es-007",
		8,
		90,
		15950,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"es-003",
		8,
		90,
		15950,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"es-006",
		8,
		70,
		21150,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"es-004",
		8,
		90,
		15950,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"es-002",
		8,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-017",
		8,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-010",
		8,
		80,
		15950,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-016",
		8,
		80,
		15950,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-011",
		8,
		80,
		15950,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-012",
		8,
		80,
		15950,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-015",
		8,
		80,
		15950,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-021",
		8,
		80,
		15950,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-008",
		8,
		80,
		15950,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-009",
		8,
		80,
		15950,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-013",
		8,
		80,
		15950,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-019",
		8,
		80,
		15950,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-014",
		8,
		80,
		15950,
		"dexlite",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"op4-018",
		8,
		70,
		21150,
		"dexlite",
		"VERRY JUNANTA, SE, M.Si."
	],
	[
		"op4-022",
		8,
		70,
		21150,
		"dexlite",
		"Drs. SUSKA DESWIANTO"
	],
	[
		"op4-001",
		8,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-006",
		8,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-007",
		8,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-002",
		8,
		70,
		21150,
		"dexlite",
		"ENDAD HARYANTO, SE, M.SI."
	],
	[
		"op4-003",
		8,
		70,
		21150,
		"dexlite",
		"USEP HERDIANA, MM."
	],
	[
		"op4-005",
		8,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"op4-020",
		8,
		70,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r2-018",
		1,
		27,
		12350,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"r2-015",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-031",
		1,
		27,
		12350,
		"pertamax",
		"Drs. DANI HENDRA"
	],
	[
		"r2-027",
		1,
		27,
		12350,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-028",
		1,
		27,
		12350,
		"pertamax",
		"OPI RAFIUN NAJIKH, S.Kom., M.Si."
	],
	[
		"r2-026",
		1,
		27,
		12350,
		"pertamax",
		"IMAN WAHYU, SE M.Si."
	],
	[
		"r2-021",
		1,
		27,
		12350,
		"pertamax",
		"ERIK HERLAMBANG, ST, MM."
	],
	[
		"r2-022",
		1,
		27,
		12350,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-020",
		1,
		27,
		12350,
		"pertamax",
		"KHOLID, S.Ag."
	],
	[
		"r2-007",
		1,
		27,
		12350,
		"pertamax",
		"ALDI MOHAMAD PRINALDI, SE, MM."
	],
	[
		"r2-002",
		1,
		27,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-003",
		1,
		27,
		12350,
		"pertamax",
		"ADE NURYASIN, SE, M.Si."
	],
	[
		"r2-029",
		1,
		27,
		12350,
		"pertamax",
		"YULIUS ANWAR, ATD, MT."
	],
	[
		"r2-030",
		1,
		27,
		12350,
		"pertamax",
		"RAHMATULLAH, S.Kom."
	],
	[
		"r2-024",
		1,
		27,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-025",
		1,
		27,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-016",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-014",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-013",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-019",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-017",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-006",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-008",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-001",
		1,
		27,
		12350,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-004",
		1,
		27,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-005",
		1,
		27,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-009",
		1,
		27,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-023",
		1,
		27,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		1,
		36,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		1,
		36,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		1,
		36,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		1,
		36,
		12350,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-018",
		2,
		27,
		11800,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"r2-015",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-031",
		2,
		27,
		11800,
		"pertamax",
		"Drs. DANI HENDRA"
	],
	[
		"r2-027",
		2,
		27,
		11800,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-028",
		2,
		27,
		11800,
		"pertamax",
		"OPI RAFIUN NAJIKH, S.Kom., M.Si."
	],
	[
		"r2-026",
		2,
		27,
		11800,
		"pertamax",
		"IMAN WAHYU, SE M.Si."
	],
	[
		"r2-021",
		2,
		27,
		11800,
		"pertamax",
		"ERIK HERLAMBANG, ST, MM."
	],
	[
		"r2-022",
		2,
		27,
		11800,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-020",
		2,
		27,
		11800,
		"pertamax",
		"KHOLID, S.Ag."
	],
	[
		"r2-007",
		2,
		27,
		11800,
		"pertamax",
		"ALDI MOHAMAD PRINALDI, SE, MM."
	],
	[
		"r2-002",
		2,
		27,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-003",
		2,
		27,
		11800,
		"pertamax",
		"ADE NURYASIN, SE, M.Si."
	],
	[
		"r2-029",
		2,
		27,
		11800,
		"pertamax",
		"YULIUS ANWAR, ATD, MT."
	],
	[
		"r2-030",
		2,
		27,
		11800,
		"pertamax",
		"RAHMATULLAH, S.Kom."
	],
	[
		"r2-024",
		2,
		27,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-025",
		2,
		27,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-016",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-014",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-013",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-019",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-017",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-006",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-008",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-001",
		2,
		27,
		11800,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-004",
		2,
		27,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-005",
		2,
		27,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-009",
		2,
		27,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-023",
		2,
		27,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		2,
		36,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		2,
		36,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		2,
		36,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		2,
		36,
		11800,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-018",
		3,
		27,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"r2-015",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-031",
		3,
		27,
		12300,
		"pertamax",
		"Drs. DANI HENDRA"
	],
	[
		"r2-027",
		3,
		27,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-028",
		3,
		27,
		12300,
		"pertamax",
		"OPI RAFIUN NAJIKH, S.Kom., M.Si."
	],
	[
		"r2-026",
		3,
		27,
		12300,
		"pertamax",
		"IMAN WAHYU, SE M.Si."
	],
	[
		"r2-021",
		3,
		27,
		12300,
		"pertamax",
		"ERIK HERLAMBANG, ST, MM."
	],
	[
		"r2-022",
		3,
		27,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-020",
		3,
		27,
		12300,
		"pertamax",
		"KHOLID, S.Ag."
	],
	[
		"r2-007",
		3,
		27,
		12300,
		"pertamax",
		"ALDI MOHAMAD PRINALDI, SE, MM."
	],
	[
		"r2-002",
		3,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-003",
		3,
		27,
		12300,
		"pertamax",
		"ADE NURYASIN, SE, M.Si."
	],
	[
		"r2-029",
		3,
		27,
		12300,
		"pertamax",
		"YULIUS ANWAR, ATD, MT."
	],
	[
		"r2-030",
		3,
		27,
		12300,
		"pertamax",
		"RAHMATULLAH, S.Kom."
	],
	[
		"r2-024",
		3,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-025",
		3,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-016",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-014",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-013",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-019",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-017",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-006",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-008",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-001",
		3,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-004",
		3,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-005",
		3,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-009",
		3,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-023",
		3,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		3,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		3,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		3,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		3,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-018",
		4,
		27,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"r2-015",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-031",
		4,
		27,
		12300,
		"pertamax",
		"Drs. DANI HENDRA"
	],
	[
		"r2-027",
		4,
		27,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-028",
		4,
		27,
		12300,
		"pertamax",
		"OPI RAFIUN NAJIKH, S.Kom., M.Si."
	],
	[
		"r2-026",
		4,
		27,
		12300,
		"pertamax",
		"IMAN WAHYU, SE M.Si."
	],
	[
		"r2-021",
		4,
		27,
		12300,
		"pertamax",
		"ERIK HERLAMBANG, ST, MM."
	],
	[
		"r2-022",
		4,
		27,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-020",
		4,
		27,
		12300,
		"pertamax",
		"KHOLID, S.Ag."
	],
	[
		"r2-007",
		4,
		27,
		12300,
		"pertamax",
		"ALDI MOHAMAD PRINALDI, SE, MM."
	],
	[
		"r2-002",
		4,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-003",
		4,
		27,
		12300,
		"pertamax",
		"ADE NURYASIN, SE, M.Si."
	],
	[
		"r2-029",
		4,
		27,
		12300,
		"pertamax",
		"YULIUS ANWAR, ATD, MT."
	],
	[
		"r2-030",
		4,
		27,
		12300,
		"pertamax",
		"RAHMATULLAH, S.Kom."
	],
	[
		"r2-024",
		4,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-025",
		4,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-016",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-014",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-013",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-019",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-017",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-006",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-008",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-001",
		4,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-004",
		4,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-005",
		4,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-009",
		4,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-023",
		4,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		4,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		4,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		4,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		4,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-018",
		5,
		27,
		12300,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"r2-015",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-031",
		5,
		27,
		12300,
		"pertamax",
		"Drs. DANI HENDRA"
	],
	[
		"r2-027",
		5,
		27,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-028",
		5,
		27,
		12300,
		"pertamax",
		"OPI RAFIUN NAJIKH, S.Kom., M.Si."
	],
	[
		"r2-026",
		5,
		27,
		12300,
		"pertamax",
		"IMAN WAHYU, SE M.Si."
	],
	[
		"r2-021",
		5,
		27,
		12300,
		"pertamax",
		"ERIK HERLAMBANG, ST, MM."
	],
	[
		"r2-022",
		5,
		27,
		12300,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-020",
		5,
		27,
		12300,
		"pertamax",
		"KHOLID, S.Ag."
	],
	[
		"r2-007",
		5,
		27,
		12300,
		"pertamax",
		"ALDI MOHAMAD PRINALDI, SE, MM."
	],
	[
		"r2-002",
		5,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-003",
		5,
		27,
		12300,
		"pertamax",
		"ADE NURYASIN, SE, M.Si."
	],
	[
		"r2-029",
		5,
		27,
		12300,
		"pertamax",
		"YULIUS ANWAR, ATD, MT."
	],
	[
		"r2-030",
		5,
		27,
		12300,
		"pertamax",
		"RAHMATULLAH, S.Kom."
	],
	[
		"r2-024",
		5,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-025",
		5,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-016",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-014",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-013",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-019",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-017",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-006",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-008",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-001",
		5,
		27,
		12300,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-004",
		5,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-005",
		5,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-009",
		5,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-023",
		5,
		27,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		5,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		5,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		5,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		5,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		6,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		6,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		6,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		6,
		36,
		12300,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-018",
		7,
		27,
		16250,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"r2-015",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-031",
		7,
		27,
		16250,
		"pertamax",
		"Drs. DANI HENDRA"
	],
	[
		"r2-027",
		7,
		27,
		16250,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-028",
		7,
		27,
		16250,
		"pertamax",
		"OPI RAFIUN NAJIKH, S.Kom., M.Si."
	],
	[
		"r2-026",
		7,
		27,
		16250,
		"pertamax",
		"IMAN WAHYU, SE M.Si."
	],
	[
		"r2-021",
		7,
		27,
		16250,
		"pertamax",
		"ERIK HERLAMBANG, ST, MM."
	],
	[
		"r2-022",
		7,
		27,
		16250,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-020",
		7,
		27,
		16250,
		"pertamax",
		"KHOLID, S.Ag."
	],
	[
		"r2-007",
		7,
		27,
		16250,
		"pertamax",
		"ALDI MOHAMAD PRINALDI, SE, MM."
	],
	[
		"r2-002",
		7,
		27,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-003",
		7,
		27,
		16250,
		"pertamax",
		"ADE NURYASIN, SE, M.Si."
	],
	[
		"r2-029",
		7,
		27,
		16250,
		"pertamax",
		"YULIUS ANWAR, ATD, MT."
	],
	[
		"r2-030",
		7,
		27,
		16250,
		"pertamax",
		"RAHMATULLAH, S.Kom."
	],
	[
		"r2-024",
		7,
		27,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-025",
		7,
		27,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-016",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-014",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-013",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-019",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-017",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-006",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-008",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-001",
		7,
		27,
		16250,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-004",
		7,
		27,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-005",
		7,
		27,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-009",
		7,
		27,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-023",
		7,
		27,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		7,
		36,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		7,
		36,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		7,
		36,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		7,
		36,
		16250,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-018",
		8,
		27,
		15950,
		"pertamax",
		"TEDDY HENDRA PRATAMA, S.STP."
	],
	[
		"r2-015",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-031",
		8,
		27,
		15950,
		"pertamax",
		"Drs. DANI HENDRA"
	],
	[
		"r2-027",
		8,
		27,
		15950,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-028",
		8,
		27,
		15950,
		"pertamax",
		"OPI RAFIUN NAJIKH, S.Kom., M.Si."
	],
	[
		"r2-026",
		8,
		27,
		15950,
		"pertamax",
		"IMAN WAHYU, SE M.Si."
	],
	[
		"r2-021",
		8,
		27,
		15950,
		"pertamax",
		"ERIK HERLAMBANG, ST, MM."
	],
	[
		"r2-022",
		8,
		27,
		15950,
		"pertamax",
		"USEP HERDIANA, MM."
	],
	[
		"r2-020",
		8,
		27,
		15950,
		"pertamax",
		"KHOLID, S.Ag."
	],
	[
		"r2-007",
		8,
		27,
		15950,
		"pertamax",
		"ALDI MOHAMAD PRINALDI, SE, MM."
	],
	[
		"r2-002",
		8,
		27,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-003",
		8,
		27,
		15950,
		"pertamax",
		"ADE NURYASIN, SE, M.Si."
	],
	[
		"r2-029",
		8,
		27,
		15950,
		"pertamax",
		"YULIUS ANWAR, ATD, MT."
	],
	[
		"r2-030",
		8,
		27,
		15950,
		"pertamax",
		"RAHMATULLAH, S.Kom."
	],
	[
		"r2-024",
		8,
		27,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-025",
		8,
		27,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-016",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-014",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-013",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-019",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-017",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-006",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-008",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-001",
		8,
		27,
		15950,
		"pertamax",
		"H. TUBAGUS AAN ANDRIAWAN, SE, M.Si."
	],
	[
		"r2-004",
		8,
		27,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-005",
		8,
		27,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-009",
		8,
		27,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r2-023",
		8,
		27,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-003",
		8,
		36,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-004",
		8,
		36,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-001",
		8,
		36,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"mot-002",
		8,
		36,
		15950,
		"pertamax",
		"IMAM ADI PRIBADI, S.Sos, M.Si"
	],
	[
		"r6-003",
		1,
		120,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		1,
		120,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		1,
		120,
		13600,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		1,
		120,
		13600,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-003",
		2,
		120,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		2,
		120,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		2,
		120,
		13500,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		2,
		120,
		13500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-003",
		3,
		120,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		3,
		120,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		3,
		120,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		3,
		120,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-003",
		4,
		120,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		4,
		120,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		4,
		120,
		14500,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		4,
		120,
		14500,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-003",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		5,
		70,
		27900,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		5,
		70,
		27900,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-003",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		6,
		70,
		24800,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		6,
		70,
		24800,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-003",
		7,
		80,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		7,
		80,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		7,
		80,
		21150,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		7,
		80,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-003",
		8,
		80,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-002",
		8,
		80,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	],
	[
		"r6-004",
		8,
		80,
		21150,
		"dexlite",
		"Drs. SUSKA DESWIYANTO"
	],
	[
		"r6-001",
		8,
		80,
		21150,
		"dexlite",
		"ENTIS BASARI ILYAS, S.Pd, M.M."
	]
];
var PEMEGANG_BY_PLAT = {
	"A 5981 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 5982 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 5983 Z": "ADE NURYASIN, SE, M.Si.",
	"A 5984 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 5985 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 6240 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 6242 Z": "ALDI MOHAMAD PRINALDI, SE, MM.",
	"A 6243 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 5992 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 6227 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 6228 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 6229 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 6244 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 6230 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 6231 Z": "TEDDY HENDRA PRATAMA, S.STP.",
	"A 6232 Z": "H. TUBAGUS AAN ANDRIAWAN, SE, M.Si.",
	"A 6233 Z": "KHOLID, S.Ag.",
	"A 6234 Z": "ERIK HERLAMBANG, ST, MM.",
	"A 6236 Z": "USEP HERDIANA, MM.",
	"A 4284 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 4285 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 4288 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 5977 Z": "IMAN WAHYU, SE M.Si.",
	"A 6146 Z": "USEP HERDIANA, MM.",
	"A 6143 Z": "OPI RAFIUN NAJIKH, S.Kom., M.Si.",
	"A 6144 Z": "YULIUS ANWAR, ATD, MT.",
	"A 6145 Z": "RAHMATULLAH, S.Kom.",
	"A 5961 Z": "Drs. DANI HENDRA",
	"A 1639": "ENDAD HARYANTO, SE, M.SI.",
	"A 8324": "ENDAD HARYANTO, SE, M.SI.",
	"A 1547": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 1502": "VERRY JUNANTA, SE, M.Si.",
	"A 1491": "Drs. SUSKA DESWIANTO",
	"A 1399": "USEP HERDIANA, MM.",
	"A 1506": "TEDDY HENDRA PRATAMA, S.STP.",
	"A 1563": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 8318": "ENDAD HARYANTO, SE, M.SI.",
	"A 8328": "USEP HERDIANA, MM.",
	"A 8341": "Drs. SUSKA DESWIANTO",
	"A 8288": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 8289": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 8287": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 951": "Drs. SUSKA DESWIANTO",
	"A 1025": "TEDDY HENDRA PRATAMA, S.STP.",
	"A 1504": "USEP HERDIANA, MM.",
	"A 1170": "VERRY JUNANTA, SE, M.Si.",
	"A 1503": "TEDDY HENDRA PRATAMA, S.STP.",
	"A 1171": "Drs. SUSKA DESWIANTO",
	"A 506": "TEDDY HENDRA PRATAMA, S.STP.",
	"A 1565": "Drs. SUSKA DESWIANTO",
	"A 1275": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 7081": "ENDAD HARYANTO, SE, M.SI.",
	"A 8334": "VERRY JUNANTA, SE, M.Si.",
	"A 8114": "Drs. SUSKA DESWIANTO",
	"A 8686": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 85": "Drs. SUSKA DESWIANTO",
	"A 7067": "Drs. SUSKA DESWIANTO",
	"A 6225 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 6226 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 4338 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 4332 Z": "IMAM ADI PRIBADI, S.Sos, M.Si",
	"A 8242": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 8302": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 8382": "ENTIS BASARI ILYAS, S.Pd, M.M.",
	"A 8397": "Drs. SUSKA DESWIYANTO"
};
function pad(n) {
	return String(n).padStart(2, "0");
}
var PEMEGANG_INDEX = new Map(Object.entries(PEMEGANG_BY_PLAT).map(([plat, name]) => [normalizePlat(plat), name]));
function pemegangForPlat(plat) {
	return PEMEGANG_INDEX.get(normalizePlat(plat));
}
function officialBbmUsages() {
	return ROWS$2.map(([vehicleId, month, liter, harga, jenis, pemegang]) => {
		const id = `${OFFICIAL_BBM_PREFIX}2026-${pad(month)}-${vehicleId}`;
		const tanggal = `2026-${pad(month)}-15`;
		const biaya = liter * harga;
		return {
			id,
			vehicleId,
			tanggal,
			kategoriPekerjaan: "bbm",
			jenisServis: BBM_JENIS_SERVICE[jenis],
			nomorNota: `BBM-2026-${pad(month)}-${vehicleId.toUpperCase()}`,
			biaya,
			spareParts: [],
			bengkel: "SPBU Pertamina",
			literBbm: liter,
			keterangan: `${liter} liter ${jenis} @ Rp ${harga.toLocaleString("id-ID")} · ${pemegang}`,
			createdAt: `${tanggal}T00:00:00.000Z`,
			workflow: "posted",
			createdBy: "daftar-penerima-bbm-2026"
		};
	});
}
function mergeOfficialBbm(usages) {
	const official = officialBbmUsages();
	const byId = new Map(usages.map((u) => [u.id, u]));
	const officialIds = new Set(official.map((u) => u.id));
	const kept = official.map((seed) => preferRevisedUsage(seed, byId.get(seed.id)));
	const rest = usages.filter((u) => !officialIds.has(u.id));
	return [...kept, ...rest];
}
function applyOfficialPemegang(vehicles) {
	return vehicles.map((v) => {
		if (v.pemegang && v.pemegang.trim()) return v;
		const name = pemegangForPlat(v.plat);
		if (!name) return v;
		return {
			...v,
			pemegang: name
		};
	});
}
var SPARE_PRICE_OVERLAY = {
	"A 1025|2025-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 15e4
		},
		{
			name: "BULB",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 7e4,
			jumlah: 7e4
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 118e3,
			jumlah: 118e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "GASONLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1025|2026-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 15e4
		},
		{
			name: "BULB",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 7e4,
			jumlah: 7e4
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 118e3,
			jumlah: 118e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "GASONLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1171|2025-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "MVP WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 159e3,
			jumlah: 159e3
		},
		{
			name: "BLADE FR WIPER RH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 153e3,
			jumlah: 153e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1171|2026-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "MVP WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 159e3,
			jumlah: 159e3
		},
		{
			name: "BLADE FR WIPER RH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 153e3,
			jumlah: 153e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1275|2025-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		}
	],
	"A 1275|2025-08-04": [
		{
			name: "MAGNETIC CLUTCH AC",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 317460,
			jumlah: 317460
		},
		{
			name: "MAGNETIC CLUTCH COMPRESSOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 2141412,
			jumlah: 2141412
		},
		{
			name: "FREON (DOUBLE)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 603174,
			jumlah: 603174
		}
	],
	"A 1275|2026-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		}
	],
	"A 1275|2026-08-04": [
		{
			name: "MAGNETIC CLUTCH AC",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 317460,
			jumlah: 317460
		},
		{
			name: "MAGNETIC CLUTCH COMPRESSOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 2141412,
			jumlah: 2141412
		},
		{
			name: "FREON (DOUBLE)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 603174,
			jumlah: 603174
		}
	],
	"A 1399|2025-02-24": [
		{
			name: "SERVICE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS REM 4 RODA",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT CAKRAM",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FITER AC",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 175e3,
			jumlah: 175e3
		},
		{
			name: "BRAKE PAD",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 195e4,
			jumlah: 195e4
		},
		{
			name: "CENTRAL REM",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 18e5,
			jumlah: 18e5
		},
		{
			name: "KARET REM",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 12e4
		},
		{
			name: "MINYAK REM",
			qty: 3,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 9e4
		}
	],
	"A 1399|2025-04-10": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "CEK KAKI-KAKI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "NOZLE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e6,
			jumlah: 6e6
		},
		{
			name: "KARET STABIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "WIPER BLADE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 8e4,
			jumlah: 8e4
		}
	],
	"A 1399|2025-07-22": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "PASANG BAN",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 75e3,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "BAN 256/65 R17",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 225e4,
			jumlah: 45e5
		}
	],
	"A 1399|2025-10-16": [
		{
			name: "SERVIS BOCOR OLI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SERVIS REM 4 RODA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "OLI MESIN MMO",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "F. OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "PACKING TUTUP KLEP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "GROMER TUTUP KLEP",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 2e5
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e5,
			jumlah: 16e5
		}
	],
	"A 1399|2026-02-24": [
		{
			name: "SERVICE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS REM 4 RODA",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT CAKRAM",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FITER AC",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 175e3,
			jumlah: 175e3
		},
		{
			name: "BRAKE PAD",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 195e4,
			jumlah: 195e4
		},
		{
			name: "CENTRAL REM",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 18e5,
			jumlah: 18e5
		},
		{
			name: "KARET REM",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 12e4
		},
		{
			name: "MINYAK REM",
			qty: 3,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 9e4
		}
	],
	"A 1399|2026-04-10": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "CEK KAKI-KAKI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "NOZLE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e6,
			jumlah: 6e6
		},
		{
			name: "KARET STABIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "WIPER BLADE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 8e4,
			jumlah: 8e4
		}
	],
	"A 1399|2026-07-22": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "PASANG BAN",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 75e3,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "BAN 256/65 R17",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 225e4,
			jumlah: 45e5
		}
	],
	"A 1399|2026-10-16": [
		{
			name: "SERVIS BOCOR OLI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SERVIS REM 4 RODA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "OLI MESIN MMO",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 6e5
		},
		{
			name: "F. OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "PACKING TUTUP KLEP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "GROMER TUTUP KLEP",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 2e5
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e5,
			jumlah: 16e5
		}
	],
	"A 1467|2023-10-12": [
		{
			name: "SERVICE RADIATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "SERVICE LAMPU-LAMPU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 85e3,
			jumlah: 34e4
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 135e4,
			jumlah: 135e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "HALOGEN H4",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 6e4,
			jumlah: 12e4
		},
		{
			name: "HALOGEN H11",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "TUNE UP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "STEL FAN BELT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "PASANG BAN",
			qty: 4,
			satuan: "SET",
			hargaSatuan: 75e3,
			jumlah: 3e5
		},
		{
			name: "SERVICE ALTERNATOR",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "PACKING TUTUP KLEP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "CARB JET",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "WIPER BLADE DEPAN",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 8e4,
			jumlah: 16e4
		},
		{
			name: "WIPER BLADE BELAKANG",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 125e3
		},
		{
			name: "ANGKER ALTERNATOR",
			qty: 1,
			satuan: "BOTOL",
			hargaSatuan: 75e4,
			jumlah: 75e4
		},
		{
			name: "COOL ALTERNATOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "BAN (185/65 R15)",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 85e4,
			jumlah: 34e5
		}
	],
	"A 1491|2025-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "ALI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "FILER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "NOZLE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e6,
			jumlah: 6e6
		}
	],
	"A 1491|2025-04-10": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE RADIATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FAN BELT 6PK 1515",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "ACCU 95D31L KERING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 235e4,
			jumlah: 235e4
		},
		{
			name: "OLI TRANSMISI MATIC",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 9e5,
			jumlah: 9e5
		},
		{
			name: "TERMOSTAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "BOHLANM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 15e3,
			jumlah: 3e4
		}
	],
	"A 1491|2025-07-25": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "BRAKE PAD",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 195e4,
			jumlah: 195e4
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e5,
			jumlah: 16e5
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 75e3,
			jumlah: 15e4
		}
	],
	"A 1491|2025-10-22": [
		{
			name: "SERVIS RADIOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "OLI MESIN SHELL RIMULA R4 6 LTR",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "EXTRA FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 9e5,
			jumlah: 9e5
		},
		{
			name: "TERMOSTAT",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 6e5,
			jumlah: 6e5
		}
	],
	"A 1491|2026-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "ALI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "FILER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "NOZLE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e6,
			jumlah: 6e6
		}
	],
	"A 1491|2026-04-10": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE RADIATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "FAN BELT 6PK 1515",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "ACCU 95D31L KERING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 235e4,
			jumlah: 235e4
		},
		{
			name: "OLI TRANSMISI MATIC",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 9e5,
			jumlah: 9e5
		},
		{
			name: "TERMOSTAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "BOHLANM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 15e3,
			jumlah: 3e4
		}
	],
	"A 1491|2026-07-25": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "OLI MESIN",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "BRAKE PAD",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 195e4,
			jumlah: 195e4
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e5,
			jumlah: 16e5
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 75e3,
			jumlah: 15e4
		}
	],
	"A 1491|2026-10-22": [
		{
			name: "SERVIS RADIOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "OLI MESIN SHELL RIMULA R4 6 LTR",
			qty: 6,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 39e4
		},
		{
			name: "EXTRA FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 9e5,
			jumlah: 9e5
		},
		{
			name: "TERMOSTAT",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 6e5,
			jumlah: 6e5
		}
	],
	"A 1502|2025-03-13": [{
		name: "BATTERY",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 69930,
		jumlah: 69930
	}, {
		name: "BATTERY MF 34B19R",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 89e4,
		jumlah: 89e4
	}],
	"A 1502|2025-03-26": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 505050,
			jumlah: 505050
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "GASOLINE INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		}
	],
	"A 1502|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "BULB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "BOTOL",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "GASOLINE INJ CLR 182",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115280,
			jumlah: 115280
		}
	],
	"A 1502|2025-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 98e3,
			jumlah: 98e3
		},
		{
			name: "MVP WIFER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 159e3,
			jumlah: 159e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 7e4,
			jumlah: 7e4
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 118e3,
			jumlah: 118e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GASOLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1502|2025-07-18": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "SUPER LONG LIFE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASOLINE INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "BASE GRILLE EMBEM",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 31e3,
			jumlah: 31e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		},
		{
			name: "GROMMET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 67e3,
			jumlah: 67e3
		},
		{
			name: "PLUG K16R-U",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 21e3,
			jumlah: 84e3
		}
	],
	"A 1502|2026-03-13": [{
		name: "BATTERY",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 69930,
		jumlah: 69930
	}, {
		name: "BATTERY MF 34B19R",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 89e4,
		jumlah: 89e4
	}],
	"A 1502|2026-03-26": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 505050,
			jumlah: 505050
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "GASOLINE INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		}
	],
	"A 1502|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "BULB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "BOTOL",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "GASOLINE INJ CLR 182",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115280,
			jumlah: 115280
		}
	],
	"A 1502|2026-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 98e3,
			jumlah: 98e3
		},
		{
			name: "MVP WIFER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 159e3,
			jumlah: 159e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 7e4,
			jumlah: 7e4
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 118e3,
			jumlah: 118e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GASOLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1502|2026-07-18": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "SUPER LONG LIFE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASOLINE INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "BASE GRILLE EMBEM",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 31e3,
			jumlah: 31e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		},
		{
			name: "GROMMET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 67e3,
			jumlah: 67e3
		},
		{
			name: "PLUG K16R-U",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 21e3,
			jumlah: 84e3
		}
	],
	"A 1503|2025-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "BATTERY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "BLADE FR WIPER RH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 61e3,
			jumlah: 61e3
		},
		{
			name: "BULB 12V,5W",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e3,
			jumlah: 5e4
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 118e3,
			jumlah: 118e3
		},
		{
			name: "BATTERY MF 34B19R",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 89e4,
			jumlah: 89e4
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1503|2026-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "BATTERY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "BLADE FR WIPER RH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 61e3,
			jumlah: 61e3
		},
		{
			name: "BULB 12V,5W",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e3,
			jumlah: 5e4
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 118e3,
			jumlah: 118e3
		},
		{
			name: "BATTERY MF 34B19R",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 89e4,
			jumlah: 89e4
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1504|2025-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1504|2026-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 1506|2025-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS RADIATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "BUSI",
			qty: 4,
			satuan: "PC",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "COIL",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 8e5,
			jumlah: 16e5
		},
		{
			name: "ARB JET",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 125e4,
			jumlah: 125e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "OUT LER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 1506|2025-03-14": [
		{
			name: "SERVICE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "OLI MESIN",
			qty: 5,
			satuan: "LITER",
			hargaSatuan: 7e4,
			jumlah: 35e4
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "BUSI IRIDIUM",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "CARB JET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "KALIPER KIT",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "STELAN REM TANGAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		},
		{
			name: "KACA FILM",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 11e5,
			jumlah: 11e5
		}
	],
	"A 1506|2025-06-25": [
		{
			name: "SERVICE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM TANGAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 87500,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "COIL",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 16e5
		},
		{
			name: "KABEL REM TANGAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 75e3,
			jumlah: 15e4
		}
	],
	"A 1506|2025-09-22": [
		{
			name: "SERVIS KAKI KAKI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SHOCKBREAKER DEPAN",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 125e4,
			jumlah: 25e5
		},
		{
			name: "KARET STABIL",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 1e5
		}
	],
	"A 1506|2026-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS RADIATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "BUSI",
			qty: 4,
			satuan: "PC",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "COIL",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 8e5,
			jumlah: 16e5
		},
		{
			name: "ARB JET",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 125e4,
			jumlah: 125e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "OUT LER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 1506|2026-03-14": [
		{
			name: "SERVICE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "OLI MESIN",
			qty: 5,
			satuan: "LITER",
			hargaSatuan: 7e4,
			jumlah: 35e4
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "BUSI IRIDIUM",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "CARB JET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "KALIPER KIT",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "STELAN REM TANGAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		},
		{
			name: "KACA FILM",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 11e5,
			jumlah: 11e5
		}
	],
	"A 1506|2026-06-25": [
		{
			name: "SERVICE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM TANGAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 87500,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "COIL",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 16e5
		},
		{
			name: "KABEL REM TANGAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 75e3,
			jumlah: 15e4
		}
	],
	"A 1506|2026-09-22": [
		{
			name: "SERVIS KAKI KAKI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SHOCKBREAKER DEPAN",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 125e4,
			jumlah: 25e5
		},
		{
			name: "KARET STABIL",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 1e5
		}
	],
	"A 1547|2025-03-26": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 505050,
			jumlah: 505050
		},
		{
			name: "CYLINDER KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 235e3,
			jumlah: 235e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 5,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 625e3
		},
		{
			name: "GASOLINE INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 96e3,
			jumlah: 96e3
		}
	],
	"A 1547|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "BOTOL",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "MVP ELEMENT KIT, OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 154e3,
			jumlah: 154e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GASOLINE INJ CLR 182",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 1547|2025-04-29": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 222e3,
			jumlah: 222e3
		},
		{
			name: "BRIDGESTONE TECHNO SPORT  215/45 R17",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 166e4,
			jumlah: 664e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		}
	],
	"A 1547|2025-05-05": [{
		name: "FRONT POWER SEAT MOTOR RH",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 248640,
		jumlah: 248640
	}],
	"A 1547|2025-05-20": [{
		name: "BATTERY",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 99456,
		jumlah: 99456
	}, {
		name: "BATTERY",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 945e3,
		jumlah: 945e3
	}],
	"A 1547|2025-07-02": [
		{
			name: "BRAKE ALL C/A",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 567210,
			jumlah: 567210
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "RUBBER WIPER BLADE 428090",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 127e3,
			jumlah: 127e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "RUBBER WIPER BLADE 452110",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 22e4,
			jumlah: 22e4
		},
		{
			name: "NEW HHO",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "MVP ELEMENT KIT,OIL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 154e3,
			jumlah: 154e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "REMATCHING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CABIN AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 79365,
			jumlah: 79365
		}
	],
	"A 1547|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1LTR",
			qty: 5,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 625e3
		},
		{
			name: "MVP ELEMENT OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 154e3,
			jumlah: 154e3
		},
		{
			name: "GASOLINE INJECTOR CLR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SCR ANTI RAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132200,
			jumlah: 133200
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 242e3,
			jumlah: 242e3
		},
		{
			name: "SUPER LONG LIFE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 1547|2026-03-26": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 505050,
			jumlah: 505050
		},
		{
			name: "CYLINDER KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 235e3,
			jumlah: 235e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 5,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 625e3
		},
		{
			name: "GASOLINE INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 96e3,
			jumlah: 96e3
		}
	],
	"A 1547|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 4,
			satuan: "BOTOL",
			hargaSatuan: 125e3,
			jumlah: 5e5
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "MVP ELEMENT KIT, OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 154e3,
			jumlah: 154e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GASOLINE INJ CLR 182",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 1547|2026-04-29": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 222e3,
			jumlah: 222e3
		},
		{
			name: "BRIDGESTONE TECHNO SPORT  215/45 R17",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 166e4,
			jumlah: 664e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		}
	],
	"A 1547|2026-05-05": [{
		name: "FRONT POWER SEAT MOTOR RH",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 248640,
		jumlah: 248640
	}],
	"A 1547|2026-05-20": [{
		name: "BATTERY",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 99456,
		jumlah: 99456
	}, {
		name: "BATTERY",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 945e3,
		jumlah: 945e3
	}],
	"A 1547|2026-07-02": [
		{
			name: "BRAKE ALL C/A",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 567210,
			jumlah: 567210
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "RUBBER WIPER BLADE 428090",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 127e3,
			jumlah: 127e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "RUBBER WIPER BLADE 452110",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 22e4,
			jumlah: 22e4
		},
		{
			name: "NEW HHO",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "MVP ELEMENT KIT,OIL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 154e3,
			jumlah: 154e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "REMATCHING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CABIN AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 79365,
			jumlah: 79365
		}
	],
	"A 1547|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1LTR",
			qty: 5,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 625e3
		},
		{
			name: "MVP ELEMENT OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 154e3,
			jumlah: 154e3
		},
		{
			name: "GASOLINE INJECTOR CLR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SCR ANTI RAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132200,
			jumlah: 133200
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 242e3,
			jumlah: 242e3
		},
		{
			name: "SUPER LONG LIFE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 1563|2025-03-26": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 1563|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "BALANCE NEW 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "TMO 15W-40 Cl-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "HHO (HYDROGEN CARBON)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "STEERING RACK END R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 497280,
			jumlah: 497280
		},
		{
			name: "PROTEC LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 83250,
			jumlah: 83250
		},
		{
			name: "PAD KIT DISC BRAKE L/FITTING PARTS FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1345e3,
			jumlah: 1345e3
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 101e4,
			jumlah: 202e4
		}
	],
	"A 1563|2025-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 133e3,
			jumlah: 1064e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEAN DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "TMO DASHBOARD CLEAN",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "FUEL FILTER ASSEMBLY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 226884,
			jumlah: 226884
		},
		{
			name: "ELEMENT ASSY FUEL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 737e3,
			jumlah: 737e3
		},
		{
			name: "MAGNETIC CLUTCH COMPRESSOR AC",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO ATF D-II",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 107e3,
			jumlah: 107e3
		},
		{
			name: "FREON",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 548340,
			jumlah: 548340
		},
		{
			name: "CLUTCH ASSY MAGNET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 79e4,
			jumlah: 79e4
		},
		{
			name: "COMPRESOR ASSY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 199e4,
			jumlah: 199e4
		},
		{
			name: "SPR LONG LIFE CLN 4L",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "CAP TANK",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "NUT HEXAGON",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 46e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e3,
			jumlah: 15e3
		},
		{
			name: "BULB",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 34e3,
			jumlah: 136e3
		},
		{
			name: "BOLT W/WASHER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e3,
			jumlah: 48e3
		},
		{
			name: "SILENCER RR FLOOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 112e4,
			jumlah: 112e4
		},
		{
			name: "PLUG HOLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 36e3,
			jumlah: 72e3
		},
		{
			name: "SPRING A/S FUEL FILL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "WASHER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e3,
			jumlah: 34e3
		},
		{
			name: "CABLE S/A BACK DOOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 47e3,
			jumlah: 47e3
		},
		{
			name: "HOSE WATER BY-PASS 4",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 46e3,
			jumlah: 46e3
		},
		{
			name: "CUSHION, HOOD BUMPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49e3,
			jumlah: 49e3
		},
		{
			name: "BASE DOOR ASSIST GRIP RH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e3,
			jumlah: 48e3
		}
	],
	"A 1563|2025-09-18": [
		{
			name: "AC LIGHT SERVICE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 923520,
			jumlah: 923520
		},
		{
			name: "DISC ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 117e4,
			jumlah: 117e4
		},
		{
			name: "FREON",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 476190,
			jumlah: 476190
		},
		{
			name: "COVER ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 123e4,
			jumlah: 123e4
		},
		{
			name: "DISC COVER CLUTCH & RELEASE BEARING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 1094016,
			jumlah: 1094016
		},
		{
			name: "BEARING ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 191e4,
			jumlah: 191e4
		},
		{
			name: "TGGO MANUAL TRANSFLD",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 72e3,
			jumlah: 72e3
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 264e4,
			jumlah: 264e4
		}
	],
	"A 1563|2025-10-29": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4-1 LTR",
			qty: 8,
			satuan: "PC",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANE DIESER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		}
	],
	"A 1563|2026-03-26": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 1563|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "BALANCE NEW 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "TMO 15W-40 Cl-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "HHO (HYDROGEN CARBON)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "STEERING RACK END R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 497280,
			jumlah: 497280
		},
		{
			name: "PROTEC LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 83250,
			jumlah: 83250
		},
		{
			name: "PAD KIT DISC BRAKE L/FITTING PARTS FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1345e3,
			jumlah: 1345e3
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 101e4,
			jumlah: 202e4
		}
	],
	"A 1563|2026-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 133e3,
			jumlah: 1064e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEAN DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "TMO DASHBOARD CLEAN",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "FUEL FILTER ASSEMBLY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 226884,
			jumlah: 226884
		},
		{
			name: "ELEMENT ASSY FUEL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 737e3,
			jumlah: 737e3
		},
		{
			name: "MAGNETIC CLUTCH COMPRESSOR AC",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO ATF D-II",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 107e3,
			jumlah: 107e3
		},
		{
			name: "FREON",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 548340,
			jumlah: 548340
		},
		{
			name: "CLUTCH ASSY MAGNET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 79e4,
			jumlah: 79e4
		},
		{
			name: "COMPRESOR ASSY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 199e4,
			jumlah: 199e4
		},
		{
			name: "SPR LONG LIFE CLN 4L",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "CAP TANK",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "NUT HEXAGON",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 46e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e3,
			jumlah: 15e3
		},
		{
			name: "BULB",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 34e3,
			jumlah: 136e3
		},
		{
			name: "BOLT W/WASHER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e3,
			jumlah: 48e3
		},
		{
			name: "SILENCER RR FLOOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 112e4,
			jumlah: 112e4
		},
		{
			name: "PLUG HOLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 36e3,
			jumlah: 72e3
		},
		{
			name: "SPRING A/S FUEL FILL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "WASHER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e3,
			jumlah: 34e3
		},
		{
			name: "CABLE S/A BACK DOOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 47e3,
			jumlah: 47e3
		},
		{
			name: "HOSE WATER BY-PASS 4",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 46e3,
			jumlah: 46e3
		},
		{
			name: "CUSHION, HOOD BUMPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49e3,
			jumlah: 49e3
		},
		{
			name: "BASE DOOR ASSIST GRIP RH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e3,
			jumlah: 48e3
		}
	],
	"A 1563|2026-09-18": [
		{
			name: "AC LIGHT SERVICE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 923520,
			jumlah: 923520
		},
		{
			name: "DISC ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 117e4,
			jumlah: 117e4
		},
		{
			name: "FREON",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 476190,
			jumlah: 476190
		},
		{
			name: "COVER ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 123e4,
			jumlah: 123e4
		},
		{
			name: "DISC COVER CLUTCH & RELEASE BEARING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 1094016,
			jumlah: 1094016
		},
		{
			name: "BEARING ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 191e4,
			jumlah: 191e4
		},
		{
			name: "TGGO MANUAL TRANSFLD",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 72e3,
			jumlah: 72e3
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 264e4,
			jumlah: 264e4
		}
	],
	"A 1563|2026-10-29": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4-1 LTR",
			qty: 8,
			satuan: "PC",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANE DIESER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		}
	],
	"A 1565|2025-08-04": [
		{
			name: "SERVIS BERKALA 160.000 KM",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 897435,
			jumlah: 897435
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 222e3,
			jumlah: 222e3
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "NITROGEN 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "HHO (HIDROGEN CARBON CLNR)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "RING 0",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 53e3,
			jumlah: 212e3
		},
		{
			name: "INSULATOR INJECTOR VIBRATION",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 2e5
		},
		{
			name: "LOCK ASSY FR DOOR RH",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 44e4,
			jumlah: 44e4
		},
		{
			name: "GAS KIT PWR STRG",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		}
	],
	"A 1565|2026-08-04": [
		{
			name: "SERVIS BERKALA 160.000 KM",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 897435,
			jumlah: 897435
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 222e3,
			jumlah: 222e3
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "NITROGEN 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "HHO (HIDROGEN CARBON CLNR)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "RING 0",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 53e3,
			jumlah: 212e3
		},
		{
			name: "INSULATOR INJECTOR VIBRATION",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 2e5
		},
		{
			name: "LOCK ASSY FR DOOR RH",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 44e4,
			jumlah: 44e4
		},
		{
			name: "GAS KIT PWR STRG",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		}
	],
	"A 1639|2025-03-14": [{
		name: "REMATCHING DISC",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 333e3,
		jumlah: 333e3
	}, {
		name: "PAD KIT, DISC BRAKE FR",
		qty: 1,
		satuan: "SET",
		hargaSatuan: 1336e3,
		jumlah: 1336e3
	}],
	"A 1639|2025-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 1639|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "BOTOL",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "BATTERY, TRANSMITTER",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 31e4
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		}
	],
	"A 1639|2025-04-29": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "ELEMENT, AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "JOINT A/S LWR BALL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 665e3,
			jumlah: 665e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "JOINT SET FR UP BALL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 473e3,
			jumlah: 473e3
		},
		{
			name: "ENGINE CLEANING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 276545,
			jumlah: 276545
		},
		{
			name: "HHO (HYDROGEN CARBON CLEANER)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		}
	],
	"A 1639|2025-05-05": [
		{
			name: "TIRE 2 PCS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 248640,
			jumlah: 248640
		},
		{
			name: "BRIDGESTONE D-684 265/60 R18 ALL NEW",
			qty: 2,
			satuan: "UNIT",
			hargaSatuan: 3436e3,
			jumlah: 6872e3
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BELT V-RIBBED",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1565e3,
			jumlah: 1565e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "NITROGEN 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "HHO",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		}
	],
	"A 1639|2025-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 264e4,
			jumlah: 264e4
		},
		{
			name: "BATTERY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "ELEMENT SA AIR REFINER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 133e3,
			jumlah: 1064e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "ENGINE DRESSING COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "TMO DASHBOARD CLEAN",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "TMO DEGREASE DRESS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 83e3,
			jumlah: 83e3
		}
	],
	"A 1639|2025-07-12": [{
		name: "ATF CHANGER",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 347317,
		jumlah: 347317
	}, {
		name: "AUTO FLUID",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 378e3,
		jumlah: 756e3
	}],
	"A 1639|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		}
	],
	"A 1639|2025-08-27": [
		{
			name: "SHOCK ABSORBER R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 696192,
			jumlah: 696192
		},
		{
			name: "BELT, V-RIBBED",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1565e3,
			jumlah: 1565e3
		},
		{
			name: "REAR SHOCK ABSORBER R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 447552,
			jumlah: 447552
		},
		{
			name: "GASKET TRANS OIL PAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e4,
			jumlah: 57e4
		},
		{
			name: "AUTOMATIC TRANSMISSION",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 646464,
			jumlah: 646464
		},
		{
			name: "AUTO FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 378e3,
			jumlah: 378e3
		},
		{
			name: "FUEL TANK CLEAN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 397824,
			jumlah: 397824
		},
		{
			name: "BLADE, RR WIPER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 153e3,
			jumlah: 153e3
		},
		{
			name: "NANO GLASS PAKET C (ALL)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 317520,
			jumlah: 317520
		},
		{
			name: "ABSORBER SET, FR RH",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 1019e3,
			jumlah: 2038e3
		},
		{
			name: "ABSORBER ASSY. SHOCK RR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 375e3,
			jumlah: 75e4
		},
		{
			name: "BUSH, STABILIZER",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 239e3,
			jumlah: 478e3
		},
		{
			name: "SUPPORT S/A, FR SUSP",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 3e5,
			jumlah: 6e5
		},
		{
			name: "STAINER ASSY, OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 111e4,
			jumlah: 111e4
		},
		{
			name: "BATTERY, TRANSMITTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "PREMIUM HOM",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 299e3,
			jumlah: 299e3
		},
		{
			name: "SEAL PACKING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 845e3,
			jumlah: 845e3
		}
	],
	"A 1639|2025-10-15": [{
		name: "FRONT DISC BRAKE CALIPER RH",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 298368,
		jumlah: 298368
	}, {
		name: "ELEMENT ASSY, FUEL F",
		qty: 1,
		satuan: "PCS",
		hargaSatuan: 737e3,
		jumlah: 737e3
	}],
	"A 1639|2026-03-14": [{
		name: "REMATCHING DISC",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 333e3,
		jumlah: 333e3
	}, {
		name: "PAD KIT, DISC BRAKE FR",
		qty: 1,
		satuan: "SET",
		hargaSatuan: 1336e3,
		jumlah: 1336e3
	}],
	"A 1639|2026-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 1639|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "BOTOL",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "BATTERY, TRANSMITTER",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 31e4
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		}
	],
	"A 1639|2026-04-29": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "ELEMENT, AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "JOINT A/S LWR BALL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 665e3,
			jumlah: 665e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "JOINT SET FR UP BALL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 473e3,
			jumlah: 473e3
		},
		{
			name: "ENGINE CLEANING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 276545,
			jumlah: 276545
		},
		{
			name: "HHO (HYDROGEN CARBON CLEANER)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		}
	],
	"A 1639|2026-05-05": [
		{
			name: "TIRE 2 PCS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 248640,
			jumlah: 248640
		},
		{
			name: "BRIDGESTONE D-684 265/60 R18 ALL NEW",
			qty: 2,
			satuan: "UNIT",
			hargaSatuan: 3436e3,
			jumlah: 6872e3
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BELT V-RIBBED",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1565e3,
			jumlah: 1565e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "NITROGEN 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "HHO",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		}
	],
	"A 1639|2026-07-02": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 264e4,
			jumlah: 264e4
		},
		{
			name: "BATTERY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "ELEMENT SA AIR REFINER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 133e3,
			jumlah: 1064e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "ENGINE DRESSING COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "TMO DASHBOARD CLEAN",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "TMO DEGREASE DRESS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 83e3,
			jumlah: 83e3
		}
	],
	"A 1639|2026-07-12": [{
		name: "ATF CHANGER",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 347317,
		jumlah: 347317
	}, {
		name: "AUTO FLUID",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 378e3,
		jumlah: 756e3
	}],
	"A 1639|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		}
	],
	"A 1639|2026-08-27": [
		{
			name: "SHOCK ABSORBER R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 696192,
			jumlah: 696192
		},
		{
			name: "BELT, V-RIBBED",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1565e3,
			jumlah: 1565e3
		},
		{
			name: "REAR SHOCK ABSORBER R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 447552,
			jumlah: 447552
		},
		{
			name: "GASKET TRANS OIL PAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e4,
			jumlah: 57e4
		},
		{
			name: "AUTOMATIC TRANSMISSION",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 646464,
			jumlah: 646464
		},
		{
			name: "AUTO FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 378e3,
			jumlah: 378e3
		},
		{
			name: "FUEL TANK CLEAN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 397824,
			jumlah: 397824
		},
		{
			name: "BLADE, RR WIPER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 153e3,
			jumlah: 153e3
		},
		{
			name: "NANO GLASS PAKET C (ALL)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 317520,
			jumlah: 317520
		},
		{
			name: "ABSORBER SET, FR RH",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 1019e3,
			jumlah: 2038e3
		},
		{
			name: "ABSORBER ASSY. SHOCK RR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 375e3,
			jumlah: 75e4
		},
		{
			name: "BUSH, STABILIZER",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 239e3,
			jumlah: 478e3
		},
		{
			name: "SUPPORT S/A, FR SUSP",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 3e5,
			jumlah: 6e5
		},
		{
			name: "STAINER ASSY, OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 111e4,
			jumlah: 111e4
		},
		{
			name: "BATTERY, TRANSMITTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "PREMIUM HOM",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 299e3,
			jumlah: 299e3
		},
		{
			name: "SEAL PACKING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 845e3,
			jumlah: 845e3
		}
	],
	"A 1639|2026-10-15": [{
		name: "FRONT DISC BRAKE CALIPER RH",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 298368,
		jumlah: 298368
	}, {
		name: "ELEMENT ASSY, FUEL F",
		qty: 1,
		satuan: "PCS",
		hargaSatuan: 737e3,
		jumlah: 737e3
	}],
	"A 2732 A|2025-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2732 A|2025-04-17": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad, Kampas Rem Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2732 A|2026-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2732 A|2026-04-17": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad, Kampas Rem Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2732 Z|2025-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2732 Z|2025-04-17": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad, Kampas Rem Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2732 Z|2026-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2732 Z|2026-04-17": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad, Kampas Rem Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2733 A|2025-02-23": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Sein",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 19500,
			jumlah: 39e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Minyak Rem 50Ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 2e4,
			jumlah: 2e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2733 A|2025-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Handle Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Handle Rem Kanan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Ban Luar Depan R19",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Jasa Service/Tune Up",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Las Knalpot dan Rangka Belakang",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 2733 A|2026-02-23": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Sein",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 19500,
			jumlah: 39e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Minyak Rem 50Ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 2e4,
			jumlah: 2e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2733 A|2026-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Handle Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Handle Rem Kanan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Ban Luar Depan R19",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Jasa Service/Tune Up",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Las Knalpot dan Rangka Belakang",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 2733 Z|2025-02-23": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Sein",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 19500,
			jumlah: 39e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Minyak Rem 50Ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 2e4,
			jumlah: 2e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2733 Z|2025-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Handle Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Handle Rem Kanan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Ban Luar Depan R19",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Jasa Service/Tune Up",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Las Knalpot dan Rangka Belakang",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 2733 Z|2026-02-23": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kepala Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Sein",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 19500,
			jumlah: 39e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Minyak Rem 50Ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 2e4,
			jumlah: 2e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 2733 Z|2026-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Handle Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Handle Rem Kanan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Ban Luar Depan R19",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Jasa Service/Tune Up",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Las Knalpot dan Rangka Belakang",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 4284 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BRG COMP DRIVE SHAFT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 38300,
			jumlah: 38300
		},
		{
			name: "AHM CVT GREASE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e3,
			jumlah: 15e3
		},
		{
			name: "GASKET HEAD COVER",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 24e3,
			jumlah: 48e3
		},
		{
			name: "ELEMENT COMP AIR/C",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 78500,
			jumlah: 78500
		},
		{
			name: "PASD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 432e3,
			jumlah: 432e3
		}
	],
	"A 4284 A|2025-03-28": [
		{
			name: "PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4284 A|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4284 A|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "OIL SEAL 19.5X31.5X6",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "SEAL WATER PUMP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 4284 A|2026-03-28": [
		{
			name: "PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4284 A|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4284 A|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "OIL SEAL 19.5X31.5X6",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "SEAL WATER PUMP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 4284 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BRG COMP DRIVE SHAFT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 38300,
			jumlah: 38300
		},
		{
			name: "AHM CVT GREASE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e3,
			jumlah: 15e3
		},
		{
			name: "GASKET HEAD COVER",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 24e3,
			jumlah: 48e3
		},
		{
			name: "ELEMENT COMP AIR/C",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 78500,
			jumlah: 78500
		},
		{
			name: "PASD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 432e3,
			jumlah: 432e3
		}
	],
	"A 4284 Z|2025-03-28": [
		{
			name: "PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4284 Z|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4284 Z|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "OIL SEAL 19.5X31.5X6",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "SEAL WATER PUMP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 4284 Z|2026-03-28": [
		{
			name: "PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4284 Z|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4284 Z|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "OIL SEAL 19.5X31.5X6",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "SEAL WATER PUMP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 4285 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 4285 A|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 4285 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 442e3,
			jumlah: 442e3
		},
		{
			name: "PENGGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 4285 A|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "TIRE FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4285 A|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL -SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE FR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PAD SET (NA)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 58500,
			jumlah: 58500
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 8500,
			jumlah: 8500
		}
	],
	"A 4285 A|2025-10-31": [{
		name: "PERAWATAN PAKET LENGKAP PCX",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 59e3,
		jumlah: 59e3
	}],
	"A 4285 A|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 4285 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 442e3,
			jumlah: 442e3
		},
		{
			name: "PENGGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 4285 A|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "TIRE FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4285 A|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL -SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE FR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PAD SET (NA)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 58500,
			jumlah: 58500
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 8500,
			jumlah: 8500
		}
	],
	"A 4285 A|2026-10-31": [{
		name: "PERAWATAN PAKET LENGKAP PCX",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 59e3,
		jumlah: 59e3
	}],
	"A 4285 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 4285 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 4285 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 442e3,
			jumlah: 442e3
		},
		{
			name: "PENGGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 4285 Z|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "TIRE FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4285 Z|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL -SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE FR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PAD SET (NA)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 58500,
			jumlah: 58500
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 8500,
			jumlah: 8500
		}
	],
	"A 4285 Z|2025-10-31": [{
		name: "PERAWATAN PAKET LENGKAP PCX",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 59e3,
		jumlah: 59e3
	}],
	"A 4285 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 4285 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 442e3,
			jumlah: 442e3
		},
		{
			name: "PENGGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 4285 Z|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "TIRE FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4285 Z|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN DEPAN PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI SET CVT PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL -SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE FR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "PAD SET (NA)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 58500,
			jumlah: 58500
		},
		{
			name: "PAD SET RR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 8500,
			jumlah: 8500
		}
	],
	"A 4285 Z|2026-10-31": [{
		name: "PERAWATAN PAKET LENGKAP PCX",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 59e3,
		jumlah: 59e3
	}],
	"A 4288 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 432e3,
			jumlah: 432e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "ELEMENT SA, AIR FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4288 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4288 A|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4288 A|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "FACE COMP MOVABLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 208e3
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 49e3,
			jumlah: 196e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		}
	],
	"A 4288 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4288 A|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4288 A|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "FACE COMP MOVABLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 208e3
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 49e3,
			jumlah: 196e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		}
	],
	"A 4288 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE RR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 432e3,
			jumlah: 432e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "ELEMENT SA, AIR FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4288 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4288 Z|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4288 Z|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "FACE COMP MOVABLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 208e3
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 49e3,
			jumlah: 196e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		}
	],
	"A 4288 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP PCX",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 4288 Z|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 4288 Z|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "FACE COMP MOVABLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 208e3
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 49e3,
			jumlah: 196e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		}
	],
	"A 4332 A|2024-10-31": [{
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 76500,
		jumlah: 153e3
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 15e4,
		jumlah: 15e4
	}],
	"A 4332 A|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 A|2025-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Botol",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Servis Radiator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 A|2025-12-03": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 A|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 A|2026-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Botol",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Servis Radiator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 A|2026-12-03": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 Z|2024-10-31": [{
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 76500,
		jumlah: 153e3
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 15e4,
		jumlah: 15e4
	}],
	"A 4332 Z|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 Z|2025-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Botol",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Servis Radiator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 Z|2025-12-03": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 Z|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 Z|2026-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Botol",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Servis Radiator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4332 Z|2026-12-03": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 A|2024-10-31": [{
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 76500,
		jumlah: 153e3
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 15e4,
		jumlah: 15e4
	}],
	"A 4338 A|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 2500,
			jumlah: 5e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 A|2025-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Fuel Pump CRF 250 Rally",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 169e4,
			jumlah: 169e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Refarasi Tangki CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 135e4,
			jumlah: 135e4
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 A|2025-12-04": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 A|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 2500,
			jumlah: 5e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 A|2026-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Fuel Pump CRF 250 Rally",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 169e4,
			jumlah: 169e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Refarasi Tangki CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 135e4,
			jumlah: 135e4
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 A|2026-12-04": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 Z|2024-10-31": [{
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 76500,
		jumlah: 153e3
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 15e4,
		jumlah: 15e4
	}],
	"A 4338 Z|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 2500,
			jumlah: 5e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 Z|2025-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Fuel Pump CRF 250 Rally",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 169e4,
			jumlah: 169e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Refarasi Tangki CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 135e4,
			jumlah: 135e4
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 Z|2025-12-04": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 Z|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Ban Luar Depan 300 R21",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 945e3,
			jumlah: 945e3
		},
		{
			name: "Ban Luar Belakang 460 R18",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 105e4,
			jumlah: 105e4
		},
		{
			name: "Ring 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 2500,
			jumlah: 5e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Jasa Bongkar Pasang Ban",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 73e3,
			jumlah: 146e3
		},
		{
			name: "Tune Up/ Paket Lengkap CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 Z|2026-07-10": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 215e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Air Radiator",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "Fuel Pump CRF 250 Rally",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 169e4,
			jumlah: 169e4
		},
		{
			name: "Accu YTZ8V",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 115e4,
			jumlah: 115e4
		},
		{
			name: "Refarasi Tangki CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 135e4,
			jumlah: 135e4
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 4338 Z|2026-12-04": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Baut 10",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 5e3,
			jumlah: 1e4
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Mur 10",
			qty: 5,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 1e4
		},
		{
			name: "Plat Penahan Rotator",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 7e4
		},
		{
			name: "Mur 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 3e3,
			jumlah: 6e3
		},
		{
			name: "Baut 12",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/ Paket Lengkap Honda CRF 250 Rally",
			qty: 1,
			satuan: "paket",
			hargaSatuan: 285e3,
			jumlah: 285e3
		}
	],
	"A 506|2025-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "BLADE FR WIPER RH 220",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "BLADE FR WIPER RH 010",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 79e3,
			jumlah: 79e3
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 153e3,
			jumlah: 153e3
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 98e3,
			jumlah: 98e3
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 506|2026-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "BLADE FR WIPER RH 220",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "BLADE FR WIPER RH 010",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 79e3,
			jumlah: 79e3
		},
		{
			name: "BLADE RR WIPER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 153e3,
			jumlah: 153e3
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 98e3,
			jumlah: 98e3
		},
		{
			name: "FILTER AIR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 73e3,
			jumlah: 73e3
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 5961 A|2024-07-03": [{
		name: "PC",
		qty: 76500,
		satuan: "76500",
		hargaSatuan: 0,
		jumlah: 76500
	}, {
		name: "PC",
		qty: 18e3,
		satuan: "18000",
		hargaSatuan: 0,
		jumlah: 18e3
	}],
	"A 5961 A|2024-10-31": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 77500,
		jumlah: 77500
	}],
	"A 5961 Z|2024-07-03": [{
		name: "PC",
		qty: 76500,
		satuan: "76500",
		hargaSatuan: 0,
		jumlah: 76500
	}, {
		name: "PC",
		qty: 18e3,
		satuan: "18000",
		hargaSatuan: 0,
		jumlah: 18e3
	}],
	"A 5961 Z|2024-10-31": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 77500,
		jumlah: 77500
	}],
	"A 5977 A|2024-10-31": [{
		name: "SPX2 10W30 SLMA 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 89e3,
		jumlah: 89e3
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}],
	"A 5977 A|2025-03-28": [{
		name: "PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 77500,
		jumlah: 77500
	}],
	"A 5977 A|2025-07-17": [{
		name: "MPX10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}],
	"A 5977 A|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "MPX 10W30 SLMA 1L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 5977 A|2025-10-31": [
		{
			name: "TIRE RR (100/80-17NR85 T/L)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e4,
			jumlah: 48e4
		},
		{
			name: "BATTERY GTZ25S",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "MPX 1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "GANTI BAN DEPAN CB 150",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 5977 A|2026-03-28": [{
		name: "PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 77500,
		jumlah: 77500
	}],
	"A 5977 A|2026-07-17": [{
		name: "MPX10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}],
	"A 5977 A|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "MPX 10W30 SLMA 1L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 5977 A|2026-10-31": [
		{
			name: "TIRE RR (100/80-17NR85 T/L)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e4,
			jumlah: 48e4
		},
		{
			name: "BATTERY GTZ25S",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "MPX 1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "GANTI BAN DEPAN CB 150",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 5977 Z|2024-10-31": [{
		name: "SPX2 10W30 SLMA 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 89e3,
		jumlah: 89e3
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}],
	"A 5977 Z|2025-03-28": [{
		name: "PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 77500,
		jumlah: 77500
	}],
	"A 5977 Z|2025-07-17": [{
		name: "MPX10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}],
	"A 5977 Z|2025-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "MPX 10W30 SLMA 1L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 5977 Z|2025-10-31": [
		{
			name: "TIRE RR (100/80-17NR85 T/L)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e4,
			jumlah: 48e4
		},
		{
			name: "BATTERY GTZ25S",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "MPX 1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "GANTI BAN DEPAN CB 150",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 5977 Z|2026-03-28": [{
		name: "PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 77500,
		jumlah: 77500
	}],
	"A 5977 Z|2026-07-17": [{
		name: "MPX10W30 SLMA 1L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}, {
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}],
	"A 5977 Z|2026-08-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP MEGAPRO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "MPX 10W30 SLMA 1L REP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "BRAKE FLUID",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "SPARK PLUG CPREA-9 (NG)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "BEARING BALL (SET)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 49900,
			jumlah: 49900
		}
	],
	"A 5977 Z|2026-10-31": [
		{
			name: "TIRE RR (100/80-17NR85 T/L)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 48e4,
			jumlah: 48e4
		},
		{
			name: "BATTERY GTZ25S",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "MPX 1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 65500,
			jumlah: 65500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTIAN GANTI ACCU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "GANTI BAN DEPAN CB 150",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 5981 A|2025-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator klx",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5981 A|2025-04-18": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5981 A|2026-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator klx",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5981 A|2026-04-18": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5981 Z|2025-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator klx",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5981 Z|2025-04-18": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5981 Z|2026-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator klx",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5981 Z|2026-04-18": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5982 A|2025-03-04": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5982 A|2025-04-12": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Ban Luar Depan 100/80 R-17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Ban Dalam Depan 2.75-300 R17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5982 A|2026-03-04": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5982 A|2026-04-12": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Ban Luar Depan 100/80 R-17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Ban Dalam Depan 2.75-300 R17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5982 Z|2025-03-04": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5982 Z|2025-04-12": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Ban Luar Depan 100/80 R-17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Ban Dalam Depan 2.75-300 R17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5982 Z|2026-03-04": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 5982 Z|2026-04-12": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Ban Luar Depan 100/80 R-17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Ban Dalam Depan 2.75-300 R17",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5983 A|2025-02-20": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5983 A|2025-03-28": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kiprox",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Stel Rantai",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		}
	],
	"A 5983 A|2026-02-20": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5983 A|2026-03-28": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kiprox",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Stel Rantai",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		}
	],
	"A 5983 Z|2025-02-20": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5983 Z|2025-03-28": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kiprox",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Stel Rantai",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		}
	],
	"A 5983 Z|2026-02-20": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5983 Z|2026-03-28": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kiprox",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Stel Rantai",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		}
	],
	"A 5984 A|2025-03-02": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Accu GTZ6V",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Baut 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 7500
		},
		{
			name: "Ring 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 2e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5984 A|2025-04-16": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Lampu Sein Belakang",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Spion",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 85e3,
			jumlah: 17e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ring 14",
			qty: 4,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 2e4
		},
		{
			name: "Jasa Pemasangan Lampu Sein",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5984 A|2026-03-02": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Accu GTZ6V",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Baut 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 7500
		},
		{
			name: "Ring 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 2e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5984 A|2026-04-16": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Lampu Sein Belakang",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Spion",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 85e3,
			jumlah: 17e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ring 14",
			qty: 4,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 2e4
		},
		{
			name: "Jasa Pemasangan Lampu Sein",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5984 Z|2025-03-02": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Accu GTZ6V",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Baut 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 7500
		},
		{
			name: "Ring 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 2e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5984 Z|2025-04-16": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Lampu Sein Belakang",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Spion",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 85e3,
			jumlah: 17e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ring 14",
			qty: 4,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 2e4
		},
		{
			name: "Jasa Pemasangan Lampu Sein",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5984 Z|2026-03-02": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Kiprok klx",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 275e3,
			jumlah: 275e3
		},
		{
			name: "Accu GTZ6V",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Baut 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 7500
		},
		{
			name: "Ring 10",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 2e3,
			jumlah: 2e3
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Bohlam Depan",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5984 Z|2026-04-16": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Lampu Sein Belakang",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Spion",
			qty: 2,
			satuan: "Pcs",
			hargaSatuan: 85e3,
			jumlah: 17e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Gear Set",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ring 14",
			qty: 4,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 2e4
		},
		{
			name: "Jasa Pemasangan Lampu Sein",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 A|2025-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 A|2025-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Seal Tutup Debu Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 23e4,
			jumlah: 23e4
		},
		{
			name: "Seal Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 24e4,
			jumlah: 24e4
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Oli Shockbreaker",
			qty: 4,
			satuan: "Botol",
			hargaSatuan: 55e3,
			jumlah: 22e4
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Jasa Service Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 37e4,
			jumlah: 37e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 A|2026-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 A|2026-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Seal Tutup Debu Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 23e4,
			jumlah: 23e4
		},
		{
			name: "Seal Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 24e4,
			jumlah: 24e4
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Oli Shockbreaker",
			qty: 4,
			satuan: "Botol",
			hargaSatuan: 55e3,
			jumlah: 22e4
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Jasa Service Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 37e4,
			jumlah: 37e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 Z|2025-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 Z|2025-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Seal Tutup Debu Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 23e4,
			jumlah: 23e4
		},
		{
			name: "Seal Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 24e4,
			jumlah: 24e4
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Oli Shockbreaker",
			qty: 4,
			satuan: "Botol",
			hargaSatuan: 55e3,
			jumlah: 22e4
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Jasa Service Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 37e4,
			jumlah: 37e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 Z|2026-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5985 Z|2026-04-14": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Seal Tutup Debu Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 23e4,
			jumlah: 23e4
		},
		{
			name: "Seal Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 24e4,
			jumlah: 24e4
		},
		{
			name: "Accu",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Oli Shockbreaker",
			qty: 4,
			satuan: "Botol",
			hargaSatuan: 55e3,
			jumlah: 22e4
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Discpad, Kampas Rem Belakang",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "Jasa Service Shock Depan",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 37e4,
			jumlah: 37e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5992 A|2025-02-26": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Ban Luar 120/70 R17",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 595e3,
			jumlah: 595e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 5992 A|2025-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5992 A|2026-02-26": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Ban Luar 120/70 R17",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 595e3,
			jumlah: 595e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 5992 A|2026-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5992 Z|2025-02-26": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Ban Luar 120/70 R17",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 595e3,
			jumlah: 595e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 5992 Z|2025-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 5992 Z|2026-02-26": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "set",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Ban Luar 120/70 R17",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 595e3,
			jumlah: 595e3
		},
		{
			name: "Kulit Jok",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "Jasa Bongkar/Pasang Jok",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/Pasang Ban",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 5992 Z|2026-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Bendik Stater",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e3,
			jumlah: 195e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Bohlam Stop",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6144 A|2024-07-03": [{
		name: "PC",
		qty: 22500,
		satuan: "22500",
		hargaSatuan: 0,
		jumlah: 22500
	}],
	"A 6144 A|2024-10-31": [
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 51e3,
			jumlah: 51e3
		},
		{
			name: "TUBELESS TIRE RR 130/70-17",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 616e3,
			jumlah: 616e3
		},
		{
			name: "PENGGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 41e3,
			jumlah: 41e3
		},
		{
			name: "CAP ASSY NOISE SUPRESSOR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 135500,
			jumlah: 135500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6144 Z|2024-07-03": [{
		name: "PC",
		qty: 22500,
		satuan: "22500",
		hargaSatuan: 0,
		jumlah: 22500
	}],
	"A 6144 Z|2024-10-31": [
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 51e3,
			jumlah: 51e3
		},
		{
			name: "TUBELESS TIRE RR 130/70-17",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 616e3,
			jumlah: 616e3
		},
		{
			name: "PENGGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 41e3,
			jumlah: 41e3
		},
		{
			name: "CAP ASSY NOISE SUPRESSOR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 135500,
			jumlah: 135500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6145 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB150R",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "CAP ASSY NOISE SUPRESSOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 135500,
			jumlah: 135500
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 72e3,
			jumlah: 72e3
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		}
	],
	"A 6145 A|2025-03-28": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 75e3,
		jumlah: 75e3
	}, {
		name: "MPX1 10W30 SLMA 1L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}],
	"A 6145 A|2025-08-31": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 77500,
		jumlah: 155e3
	}],
	"A 6145 A|2026-03-28": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 75e3,
		jumlah: 75e3
	}, {
		name: "MPX1 10W30 SLMA 1L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}],
	"A 6145 A|2026-08-31": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 77500,
		jumlah: 155e3
	}],
	"A 6145 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB150R",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "CAP ASSY NOISE SUPRESSOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 135500,
			jumlah: 135500
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 72e3,
			jumlah: 72e3
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		}
	],
	"A 6145 Z|2025-03-28": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 75e3,
		jumlah: 75e3
	}, {
		name: "MPX1 10W30 SLMA 1L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}],
	"A 6145 Z|2025-08-31": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 77500,
		jumlah: 155e3
	}],
	"A 6145 Z|2026-03-28": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 75e3,
		jumlah: 75e3
	}, {
		name: "MPX1 10W30 SLMA 1L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 65500,
		jumlah: 65500
	}],
	"A 6145 Z|2026-08-31": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX1 10W30 SLMA 1L REP",
		qty: 2,
		satuan: "PCS",
		hargaSatuan: 77500,
		jumlah: 155e3
	}],
	"A 6146 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB150R",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 357e3,
			jumlah: 357e3
		}
	],
	"A 6146 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		}
	],
	"A 6146 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		}
	],
	"A 6146 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB150R",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 357e3,
			jumlah: 357e3
		}
	],
	"A 6146 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		}
	],
	"A 6146 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		}
	],
	"A 6164 A|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "MPX1 10W30 SLMA 1.2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 73500,
			jumlah: 73500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		}
	],
	"A 6164 A|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "MPX1 10W30 SLMA 1.2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 73500,
			jumlah: 73500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		}
	],
	"A 6164 Z|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "MPX1 10W30 SLMA 1.2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 73500,
			jumlah: 73500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		}
	],
	"A 6164 Z|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "MPX1 10W30 SLMA 1.2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 73500,
			jumlah: 73500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		}
	],
	"A 6225 A|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6225 A|2025-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6225 A|2025-09-11": [
		{
			name: "Baut Bodi",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Ring 10",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 8e3
		},
		{
			name: "Cuting Stiker bodi Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e4,
			jumlah: 195e4
		}
	],
	"A 6225 A|2025-12-01": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6225 A|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6225 A|2026-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6225 A|2026-09-11": [
		{
			name: "Baut Bodi",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Ring 10",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 8e3
		},
		{
			name: "Cuting Stiker bodi Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e4,
			jumlah: 195e4
		}
	],
	"A 6225 A|2026-12-01": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6225 Z|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6225 Z|2025-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6225 Z|2025-09-11": [
		{
			name: "Baut Bodi",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Ring 10",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 8e3
		},
		{
			name: "Cuting Stiker bodi Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e4,
			jumlah: 195e4
		}
	],
	"A 6225 Z|2025-12-01": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6225 Z|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6225 Z|2026-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6225 Z|2026-09-11": [
		{
			name: "Baut Bodi",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Ring 10",
			qty: 4,
			satuan: "Pc",
			hargaSatuan: 2e3,
			jumlah: 8e3
		},
		{
			name: "Cuting Stiker bodi Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 195e4,
			jumlah: 195e4
		}
	],
	"A 6225 Z|2026-12-01": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 A|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Baut 10",
			qty: 4,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6226 A|2025-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 A|2025-09-11": [{
		name: "Cuting Stiker bodi Kawasaki Versys",
		qty: 1,
		satuan: "Pc",
		hargaSatuan: 195e4,
		jumlah: 195e4
	}],
	"A 6226 A|2025-12-02": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 A|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Baut 10",
			qty: 4,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6226 A|2026-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 A|2026-09-11": [{
		name: "Cuting Stiker bodi Kawasaki Versys",
		qty: 1,
		satuan: "Pc",
		hargaSatuan: 195e4,
		jumlah: 195e4
	}],
	"A 6226 A|2026-12-02": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 Z|2025-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Baut 10",
			qty: 4,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6226 Z|2025-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 Z|2025-09-11": [{
		name: "Cuting Stiker bodi Kawasaki Versys",
		qty: 1,
		satuan: "Pc",
		hargaSatuan: 195e4,
		jumlah: 195e4
	}],
	"A 6226 Z|2025-12-02": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 Z|2026-05-08": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "btl",
			hargaSatuan: 264e3,
			jumlah: 528e3
		},
		{
			name: "Discpad Belakang Versys 650",
			qty: 1,
			satuan: "set",
			hargaSatuan: 46e4,
			jumlah: 46e4
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "btl",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "Baut 10",
			qty: 4,
			satuan: "pcs",
			hargaSatuan: 7500,
			jumlah: 3e4
		},
		{
			name: "Filter Udara Versys 650",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 495e3,
			jumlah: 495e3
		},
		{
			name: "Jasa Bongkar Pasang Discpad",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 375e3,
			jumlah: 375e3
		}
	],
	"A 6226 Z|2026-07-11": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Busi Iridium",
			qty: 2,
			satuan: "Pc",
			hargaSatuan: 215e3,
			jumlah: 43e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Chain Lube",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6226 Z|2026-09-11": [{
		name: "Cuting Stiker bodi Kawasaki Versys",
		qty: 1,
		satuan: "Pc",
		hargaSatuan: 195e4,
		jumlah: 195e4
	}],
	"A 6226 Z|2026-12-02": [
		{
			name: "Oli Motul 4T 1L",
			qty: 2,
			satuan: "Botol",
			hargaSatuan: 237e3,
			jumlah: 474e3
		},
		{
			name: "Filter Oli",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 310500,
			jumlah: 310500
		},
		{
			name: "Seal Shok Versys",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 295e3,
			jumlah: 59e4
		},
		{
			name: "Seal Tutup Debu Versis",
			qty: 2,
			satuan: "pcs",
			hargaSatuan: 28e4,
			jumlah: 56e4
		},
		{
			name: "Oli Shockbreaker 100 ml",
			qty: 9,
			satuan: "Botol",
			hargaSatuan: 5e4,
			jumlah: 45e4
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Jasa Servis Shok Depan",
			qty: 2,
			satuan: "Pkt",
			hargaSatuan: 35e4,
			jumlah: 7e5
		},
		{
			name: "Tune Up/ Paket Lengkap Kawasaki Versys",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 325e3,
			jumlah: 325e3
		}
	],
	"A 6227 A|2024-07-11": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 85e3,
			jumlah: 85e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		}
	],
	"A 6227 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "TIRE RR (90/90-14 FT2350",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6227 Z|2024-07-11": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 85e3,
			jumlah: 85e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		}
	],
	"A 6227 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "TIRE RR (90/90-14 FT2350",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6228 A|2024-07-03": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		}
	],
	"A 6228 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "PIPE COMP FR FORK",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 293e3,
			jumlah: 293e3
		},
		{
			name: "OIL SHOCK",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 28500,
			jumlah: 28500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 56e3,
			jumlah: 112e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6228 Z|2024-07-03": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		}
	],
	"A 6228 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "PIPE COMP FR FORK",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 293e3,
			jumlah: 293e3
		},
		{
			name: "OIL SHOCK",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 28500,
			jumlah: 28500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 56e3,
			jumlah: 112e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6229 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SHOE SET BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "TIRE FRONT (SRI) (100/80-14M/C 48",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 336e3,
			jumlah: 336e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 225e3,
			jumlah: 255e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANAG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		}
	],
	"A 6229 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6229 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6229 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SHOE SET BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "TIRE FRONT (SRI) (100/80-14M/C 48",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 336e3,
			jumlah: 336e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 225e3,
			jumlah: 255e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANAG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		}
	],
	"A 6229 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6229 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6230 A|2024-07-03": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET KUR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24500,
			jumlah: 24500
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 6230 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "RACE STEERING KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 6230 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6230 A|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6230 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6230 A|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6230 Z|2024-07-03": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET KUR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 23e3,
			jumlah: 23e3
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24500,
			jumlah: 24500
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 6230 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "RACE STEERING KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 6230 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6230 Z|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6230 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6230 Z|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6231 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "SHOE SET BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "TIRE FR (80/90-14 FT2350",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24500,
			jumlah: 24500
		}
	],
	"A 6231 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 188500,
			jumlah: 188500
		},
		{
			name: "SHOE SET BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "TIRE FR (80/90-14 FT2350",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24500,
			jumlah: 24500
		}
	],
	"A 6232 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		}
	],
	"A 6232 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6232 A|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6232 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6232 A|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6232 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		}
	],
	"A 6232 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6232 Z|2025-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6232 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6232 Z|2026-07-17": [
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6233 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "RACE STEERING KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		}
	],
	"A 6233 A|2025-04-11": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 295e3,
			jumlah: 295e3
		},
		{
			name: "LEVER L STRG HANDLE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		},
		{
			name: "GASKET CYLINDER HEAD COVER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		}
	],
	"A 6233 A|2026-04-11": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 295e3,
			jumlah: 295e3
		},
		{
			name: "LEVER L STRG HANDLE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		},
		{
			name: "GASKET CYLINDER HEAD COVER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		}
	],
	"A 6233 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "RACE STEERING KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		}
	],
	"A 6233 Z|2025-04-11": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 295e3,
			jumlah: 295e3
		},
		{
			name: "LEVER L STRG HANDLE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		},
		{
			name: "GASKET CYLINDER HEAD COVER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		}
	],
	"A 6233 Z|2026-04-11": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 295e3,
			jumlah: 295e3
		},
		{
			name: "LEVER L STRG HANDLE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		},
		{
			name: "GASKET CYLINDER HEAD COVER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		}
	],
	"A 6234 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "SHOE SET BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "FACE COMP MOVABLE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 82e3,
			jumlah: 82e3
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24500
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6234 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6234 A|2025-07-17": [
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 200500,
			jumlah: 200500
		},
		{
			name: "BOSS DRIVE FACE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE COMP, MOVABLE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 6234 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6234 A|2026-07-17": [
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 200500,
			jumlah: 200500
		},
		{
			name: "BOSS DRIVE FACE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE COMP, MOVABLE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 6234 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "SHOE SET BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "FACE COMP MOVABLE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 82e3,
			jumlah: 82e3
		},
		{
			name: "ROLLER SET WEIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24500
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6234 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6234 Z|2025-07-17": [
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 200500,
			jumlah: 200500
		},
		{
			name: "BOSS DRIVE FACE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE COMP, MOVABLE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 6234 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		}
	],
	"A 6234 Z|2026-07-17": [
		{
			name: "BELT DRIVE KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 200500,
			jumlah: 200500
		},
		{
			name: "BOSS DRIVE FACE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE COMP, MOVABLE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 6235 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6235 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6235 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6235 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ5S)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "WEIGHT SET CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 173500,
			jumlah: 173500
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6235 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6235 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6236 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		}
	],
	"A 6236 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 6236 A|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6236 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 6236 A|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6236 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "TIRE RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 29e4,
			jumlah: 29e4
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		}
	],
	"A 6236 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 6236 Z|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6236 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "ELEMENT SET, AIR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN GANTI FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 6236 Z|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "FACE DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52500,
			jumlah: 52500
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6240 A|2025-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service Komstir",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 87e3,
			jumlah: 87e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6240 A|2025-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Baut Body",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 45e3
		},
		{
			name: "Kabel Gas A",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Kabel Gas B",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Baut 10",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 7500,
			jumlah: 67500
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Chainlube Rantai",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6240 A|2026-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service Komstir",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 87e3,
			jumlah: 87e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6240 A|2026-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Baut Body",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 45e3
		},
		{
			name: "Kabel Gas A",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Kabel Gas B",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Baut 10",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 7500,
			jumlah: 67500
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Chainlube Rantai",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6240 Z|2025-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service Komstir",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 87e3,
			jumlah: 87e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6240 Z|2025-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Baut Body",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 45e3
		},
		{
			name: "Kabel Gas A",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Kabel Gas B",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Baut 10",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 7500,
			jumlah: 67500
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Chainlube Rantai",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6240 Z|2026-03-09": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Ban Dalam Belakang 300-3.25 R-17",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 95e3,
			jumlah: 95e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service Komstir",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 87e3,
			jumlah: 87e3
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6240 Z|2026-04-21": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Baut Body",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 5e3,
			jumlah: 45e3
		},
		{
			name: "Kabel Gas A",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Kabel Gas B",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "Baut 10",
			qty: 9,
			satuan: "Pcs",
			hargaSatuan: 7500,
			jumlah: 67500
		},
		{
			name: "Ring 10",
			qty: 6,
			satuan: "Pcs",
			hargaSatuan: 2e3,
			jumlah: 12e3
		},
		{
			name: "Chainlube Rantai",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6242 A|2025-03-10": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Aki GTZ6V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6242 A|2025-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6242 A|2026-03-10": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Aki GTZ6V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6242 A|2026-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6242 Z|2025-03-10": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Aki GTZ6V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6242 Z|2025-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6242 Z|2026-03-10": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Aki GTZ6V",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 395e3,
			jumlah: 395e3
		},
		{
			name: "Gear Set klx",
			qty: 1,
			satuan: "Set",
			hargaSatuan: 435e3,
			jumlah: 435e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Gear",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 45e3,
			jumlah: 45e3
		}
	],
	"A 6242 Z|2026-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Kabel Kopling",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 145e3,
			jumlah: 145e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6243 A|2025-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6243 A|2025-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Komstir",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 285e3,
			jumlah: 285e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Komstir",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 175e3,
			jumlah: 175e3
		}
	],
	"A 6243 A|2026-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6243 A|2026-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Komstir",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 285e3,
			jumlah: 285e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Komstir",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 175e3,
			jumlah: 175e3
		}
	],
	"A 6243 Z|2025-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6243 Z|2025-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Komstir",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 285e3,
			jumlah: 285e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Komstir",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 175e3,
			jumlah: 175e3
		}
	],
	"A 6243 Z|2026-03-26": [
		{
			name: "Oli Shell AX5 1,2 L",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 108e3,
			jumlah: 108e3
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Vacum Karburator",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 185e3,
			jumlah: 185e3
		},
		{
			name: "Carburator Cleaner",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Tune Up/Paket Lengkap",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		}
	],
	"A 6243 Z|2026-03-30": [
		{
			name: "Oli Shell AX5 4T 1,2L",
			qty: 1.2,
			satuan: "ltr",
			hargaSatuan: 9e4,
			jumlah: 108e3
		},
		{
			name: "Carburator Cleaner 500ml",
			qty: 1,
			satuan: "Pcs",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "Komstir",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 285e3,
			jumlah: 285e3
		},
		{
			name: "Discpad Rem Depan KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Discpad Rem Belakang KLX",
			qty: 1,
			satuan: "Pc",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "Busi",
			qty: 1,
			satuan: "pcs",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "Jasa Service/Tune Up ( PAKET LENGKAP )",
			qty: 1,
			satuan: "Pkt",
			hargaSatuan: 18e4,
			jumlah: 18e4
		},
		{
			name: "Jasa Bongkar/pasang Komstir",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 175e3,
			jumlah: 175e3
		}
	],
	"A 6244 A|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "BEARING BALL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 48400,
			jumlah: 48400
		}
	],
	"A 6244 A|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SCOOTER GEAR OIL (120ML)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6244 A|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "CARBON CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45500,
			jumlah: 45500
		},
		{
			name: "TIRE FRONT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 298e3,
			jumlah: 298e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 44e3,
			jumlah: 176e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "GANTI SIL + OLI SOK VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 26e3,
			jumlah: 26e3
		}
	],
	"A 6244 A|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SCOOTER GEAR OIL (120ML)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6244 A|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "CARBON CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45500,
			jumlah: 45500
		},
		{
			name: "TIRE FRONT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 298e3,
			jumlah: 298e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 44e3,
			jumlah: 176e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "GANTI SIL + OLI SOK VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 26e3,
			jumlah: 26e3
		}
	],
	"A 6244 Z|2024-10-31": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN/PERAWATAN MOTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 69500,
			jumlah: 69500
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "BATTERY (GTZ6V)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "CAP ASSY NOISE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 53500,
			jumlah: 53500
		},
		{
			name: "SPARK PLUG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 255e3,
			jumlah: 255e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6e4,
			jumlah: 6e4
		},
		{
			name: "BEARING BALL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 48400,
			jumlah: 48400
		}
	],
	"A 6244 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SCOOTER GEAR OIL (120ML)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6244 Z|2025-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "CARBON CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45500,
			jumlah: 45500
		},
		{
			name: "TIRE FRONT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 298e3,
			jumlah: 298e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 44e3,
			jumlah: 176e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "GANTI SIL + OLI SOK VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 26e3,
			jumlah: 26e3
		}
	],
	"A 6244 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SCOOTER GEAR OIL (120ML)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		}
	],
	"A 6244 Z|2026-07-17": [
		{
			name: "SPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "CARBON CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45500,
			jumlah: 45500
		},
		{
			name: "TIRE FRONT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 298e3,
			jumlah: 298e3
		},
		{
			name: "SCOOTER GEAR OIL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16500,
			jumlah: 16500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 44e3,
			jumlah: 176e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI SET CVT VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "GANTI SIL + OLI SOK VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 26e3,
			jumlah: 26e3
		}
	],
	"A 7067|2023-10-12": [
		{
			name: "TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE PEMANTIK API",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SERVICE STIR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SERVICE/ CEK AC",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 6e4,
			jumlah: 42e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 125e3
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "ACCU",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "KANVAS REM DEPAN",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "KARET REM BELAKANG",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 24e4
		},
		{
			name: "CENTRAL REM ATAS",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 17e5,
			jumlah: 17e5
		},
		{
			name: "WHEEL REM BELAKANG",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 32e4,
			jumlah: 64e4
		},
		{
			name: "PISTON REM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "STEMPLET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MINYAK REM",
			qty: 4,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 12e4
		},
		{
			name: "SIKRING",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e3,
			jumlah: 5e3
		}
	],
	"A 7067|2025-02-25": [
		{
			name: "SERVIS DINAMO STATER",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "SERVIS AC",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "EXTRA FAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 125e4,
			jumlah: 125e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "FREON",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75e4,
			jumlah: 75e4
		},
		{
			name: "OLI COMPRESOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 7067|2025-04-30": [
		{
			name: "SERVICE KACA PINTU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "SERVICE EVAPORATOR DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "SERVICE EVAPORATOR BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 75e4,
			jumlah: 75e4
		},
		{
			name: "PUTARAN KACA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 125e3,
			jumlah: 125e3
		},
		{
			name: "WIPER BLADE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 8e4,
			jumlah: 16e4
		},
		{
			name: "COMPRESSOR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 495e4,
			jumlah: 495e4
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "FREON + FLASING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75e4,
			jumlah: 75e4
		},
		{
			name: "OLI COMPESSOR",
			qty: 1,
			satuan: "KALENG",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FAN BELT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		}
	],
	"A 7067|2025-07-14": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT TROMOL",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "KANVAS REM DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KARET REM DEPAN/BELAKANG",
			qty: 12,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 36e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		}
	],
	"A 7067|2025-10-15": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS/STEL INJEKTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN SHELL RIMULA R4 8 LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FUEL PUMP TUTUP RADIOTOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "TUTUP RADIATOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "BOHLAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 7067|2026-02-25": [
		{
			name: "SERVIS DINAMO STATER",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "SERVIS AC",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 6e5,
			jumlah: 6e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "EXTRA FAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 125e4,
			jumlah: 125e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "FREON",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75e4,
			jumlah: 75e4
		},
		{
			name: "OLI COMPRESOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 7067|2026-04-30": [
		{
			name: "SERVICE KACA PINTU",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "SERVICE EVAPORATOR DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "SERVICE EVAPORATOR BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 75e4,
			jumlah: 75e4
		},
		{
			name: "PUTARAN KACA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 125e3,
			jumlah: 125e3
		},
		{
			name: "WIPER BLADE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 8e4,
			jumlah: 16e4
		},
		{
			name: "COMPRESSOR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 495e4,
			jumlah: 495e4
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "FREON + FLASING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75e4,
			jumlah: 75e4
		},
		{
			name: "OLI COMPESSOR",
			qty: 1,
			satuan: "KALENG",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FAN BELT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		}
	],
	"A 7067|2026-07-14": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT TROMOL",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "KANVAS REM DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KARET REM DEPAN/BELAKANG",
			qty: 12,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 36e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		}
	],
	"A 7067|2026-10-15": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS/STEL INJEKTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN SHELL RIMULA R4 8 LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FUEL PUMP TUTUP RADIOTOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "TUTUP RADIATOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "BOHLAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e4,
			jumlah: 1e4
		}
	],
	"A 7100|2025-04-22": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 7100|2025-07-01": [
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT TROMOL",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "KANPAS REM DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KARET REM DEPAN/BELAKANG",
			qty: 12,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 36e4
		},
		{
			name: "CENTRAL REM ATAS",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 17e5,
			jumlah: 17e5
		},
		{
			name: "PISTON REM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		},
		{
			name: "OLI GARDAN",
			qty: 3,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 165e3
		},
		{
			name: "OLI TRANSMISI",
			qty: 3,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 165e3
		}
	],
	"A 7100|2026-04-22": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 7100|2026-07-01": [
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT TROMOL",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "KANPAS REM DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "KARET REM DEPAN/BELAKANG",
			qty: 12,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 36e4
		},
		{
			name: "CENTRAL REM ATAS",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 17e5,
			jumlah: 17e5
		},
		{
			name: "PISTON REM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		},
		{
			name: "OLI GARDAN",
			qty: 3,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 165e3
		},
		{
			name: "OLI TRANSMISI",
			qty: 3,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 165e3
		}
	],
	"A 7111|2025-04-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		}
	],
	"A 7111|2026-04-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		}
	],
	"A 8114|2025-08-04": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BRIDGESTONE DURAVIS R 624 205/70 R17",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 1858e3,
			jumlah: 7432e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "NITROGEN 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		}
	],
	"A 8114|2025-08-27": [
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 6,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 75e4
		},
		{
			name: "REAR SHOCK ABSOREBER R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 296703,
			jumlah: 296703
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "GASOLINE ANJ CLR 182",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANER (250 ml)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ml",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SUPER LONG LFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "BULB 12V, 21W5W",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "ABSORBER SHOCK RR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 596e3,
			jumlah: 1192e3
		},
		{
			name: "BULB H4",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "PART DEGREASER 500 ml",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ALL PURPOSE CLEANER 350 ml",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 344500,
			jumlah: 34500
		},
		{
			name: "TENSIONER ASSY, V-RI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 232e4,
			jumlah: 232e4
		}
	],
	"A 8114|2026-08-04": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BRIDGESTONE DURAVIS R 624 205/70 R17",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 1858e3,
			jumlah: 7432e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "NITROGEN 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		}
	],
	"A 8114|2026-08-27": [
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "TMO 5W-30 GFS NEWF 1L",
			qty: 6,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 75e4
		},
		{
			name: "REAR SHOCK ABSOREBER R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 296703,
			jumlah: 296703
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "GASOLINE ANJ CLR 182",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEANER (250 ml)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ml",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SUPER LONG LFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "BULB 12V, 21W5W",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "ABSORBER SHOCK RR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 596e3,
			jumlah: 1192e3
		},
		{
			name: "BULB H4",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 89e3
		},
		{
			name: "PART DEGREASER 500 ml",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ALL PURPOSE CLEANER 350 ml",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 344500,
			jumlah: 34500
		},
		{
			name: "TENSIONER ASSY, V-RI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 232e4,
			jumlah: 232e4
		}
	],
	"A 8192|2025-05-15": [
		{
			name: "LAS KETOK/CAT FULL BODY",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 7e6,
			jumlah: 7e6
		},
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 8192|2026-05-15": [
		{
			name: "LAS KETOK/CAT FULL BODY",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 7e6,
			jumlah: 7e6
		},
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 8242|2025-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		},
		{
			name: "SELANG NOZLE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "BLOSI PEMANAS/GLOW PLUGH",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 2e5,
			jumlah: 8e5
		}
	],
	"A 8242|2026-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 52e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		},
		{
			name: "SELANG NOZLE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "BLOSI PEMANAS/GLOW PLUGH",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 2e5,
			jumlah: 8e5
		}
	],
	"A 8287|2024-04-24": [
		{
			name: "WHEEL DISC OR TIRE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 153180,
			jumlah: 153180
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 44e3,
			jumlah: 44e3
		}
	],
	"A 8287|2025-03-13": [
		{
			name: "BATTERY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 91908,
			jumlah: 91908
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 264e4,
			jumlah: 264e4
		},
		{
			name: "FUEL FILTER ASSEMBLY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 122544,
			jumlah: 122544
		},
		{
			name: "ELEMENT ASSY FUEL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 737e3,
			jumlah: 737e3
		}
	],
	"A 8287|2025-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		}
	],
	"A 8287|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 8287|2025-04-29": [{
		name: "PARKING BRAKE SWITCH ASSEMBLY",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 98901,
		jumlah: 98901
	}, {
		name: "ELECTRICAL SYSTEM",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 230769,
		jumlah: 230769
	}],
	"A 8287|2025-05-31": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 66600,
			jumlah: 66600
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		}
	],
	"A 8287|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "REMATCHING BRAKE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "HHO (HYDROGEN CARBON)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 7,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 735e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "SCR GREASE ALL ANTISEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 83250,
			jumlah: 83250
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		}
	],
	"A 8287|2025-08-04": [
		{
			name: "V BELT REPLACE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "REMATCHING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "BULB 12V 21W5W",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "HHO (HIDROGEN CARBON CLNR)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "PAD KIT, DISC BRK FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1155e3,
			jumlah: 1155e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "BULB 12V,5W",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "MVP WIPER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "BELT V-RIBBED",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1296e3,
			jumlah: 1296e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 11e4
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEAN DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "LOWER BALL JOINT 1 SIDE LH",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 494505,
			jumlah: 494505
		},
		{
			name: "JOIN A/S, LWR BALL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 685e3,
			jumlah: 685e3
		}
	],
	"A 8287|2026-03-13": [
		{
			name: "BATTERY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 91908,
			jumlah: 91908
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 264e4,
			jumlah: 264e4
		},
		{
			name: "FUEL FILTER ASSEMBLY",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 122544,
			jumlah: 122544
		},
		{
			name: "ELEMENT ASSY FUEL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 737e3,
			jumlah: 737e3
		}
	],
	"A 8287|2026-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		}
	],
	"A 8287|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 8287|2026-04-29": [{
		name: "PARKING BRAKE SWITCH ASSEMBLY",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 98901,
		jumlah: 98901
	}, {
		name: "ELECTRICAL SYSTEM",
		qty: 1,
		satuan: "pkt",
		hargaSatuan: 230769,
		jumlah: 230769
	}],
	"A 8287|2026-05-31": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 66600,
			jumlah: 66600
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		}
	],
	"A 8287|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "REMATCHING BRAKE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "HHO (HYDROGEN CARBON)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 7,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 735e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "SCR GREASE ALL ANTISEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 83250,
			jumlah: 83250
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		}
	],
	"A 8287|2026-08-04": [
		{
			name: "V BELT REPLACE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "REMATCHING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "BULB 12V 21W5W",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "HHO (HIDROGEN CARBON CLNR)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "PAD KIT, DISC BRK FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1155e3,
			jumlah: 1155e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "BULB 12V,5W",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "MVP WIPER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "BELT V-RIBBED",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1296e3,
			jumlah: 1296e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 11e4
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEAN DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "LOWER BALL JOINT 1 SIDE LH",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 494505,
			jumlah: 494505
		},
		{
			name: "JOIN A/S, LWR BALL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 685e3,
			jumlah: 685e3
		}
	],
	"A 8288|2025-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 8288|2025-04-08": [
		{
			name: "STEERING RACK END R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 329670,
			jumlah: 329670
		},
		{
			name: "DISC FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 52e4,
			jumlah: 52e4
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BOLT WASHER HEAD",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "CABIN AIR FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79365,
			jumlah: 79365
		},
		{
			name: "REMATCHING 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 101e4,
			jumlah: 202e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "PAD KIT DISC BRK FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1155e3,
			jumlah: 1155e3
		},
		{
			name: "TIRE 2 PCS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 164835,
			jumlah: 164835
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17 FORTUNER",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "PULLEY ALT W/CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 825e3,
			jumlah: 825e3
		},
		{
			name: "BATTERY TRANSMITTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ATF-D-III (PSF)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 114e3,
			jumlah: 114e3
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		}
	],
	"A 8288|2025-04-29": [
		{
			name: "WHEEL DISC OR TIRE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 164835,
			jumlah: 164835
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 44400,
			jumlah: 44400
		},
		{
			name: "BALANCE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 66600,
			jumlah: 66600
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		}
	],
	"A 8288|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR ANTI RAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 8288|2026-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 8288|2026-04-08": [
		{
			name: "STEERING RACK END R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 329670,
			jumlah: 329670
		},
		{
			name: "DISC FR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 52e4,
			jumlah: 52e4
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "BOLT WASHER HEAD",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "CABIN AIR FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79365,
			jumlah: 79365
		},
		{
			name: "REMATCHING 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 101e4,
			jumlah: 202e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "PAD KIT DISC BRK FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1155e3,
			jumlah: 1155e3
		},
		{
			name: "TIRE 2 PCS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 164835,
			jumlah: 164835
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 87500,
			jumlah: 87500
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17 FORTUNER",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "PULLEY ALT W/CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 825e3,
			jumlah: 825e3
		},
		{
			name: "BATTERY TRANSMITTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ATF-D-III (PSF)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 114e3,
			jumlah: 114e3
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		}
	],
	"A 8288|2026-04-29": [
		{
			name: "WHEEL DISC OR TIRE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 164835,
			jumlah: 164835
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 44400,
			jumlah: 44400
		},
		{
			name: "BALANCE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 66600,
			jumlah: 66600
		},
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		}
	],
	"A 8288|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR ANTI RAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 8289|2025-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "ELEMENT ASSY FUEL F",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 737e3,
			jumlah: 737e3
		}
	],
	"A 8289|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 8289|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 242e3,
			jumlah: 242e3
		}
	],
	"A 8289|2025-08-27": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "MVP WIPER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 141e3,
			jumlah: 141e3
		},
		{
			name: "BALANCE NEW 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "MVP WIPER BLADE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "NITROGEN NEW 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17 FORTUNER",
			qty: 4,
			satuan: "PC",
			hargaSatuan: 2775e3,
			jumlah: 111e5
		},
		{
			name: "WHO (Hidrogen Carbonn Vleaner)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "NANO GLASS PAKET A",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 238074,
			jumlah: 238074
		},
		{
			name: "FRONT WIPER BLADE ASSEMBLY (ALL)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 32967,
			jumlah: 32967
		}
	],
	"A 8289|2026-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "ELEMENT ASSY FUEL F",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 737e3,
			jumlah: 737e3
		}
	],
	"A 8289|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 8289|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 242e3,
			jumlah: 242e3
		}
	],
	"A 8289|2026-08-27": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "MVP WIPER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 141e3,
			jumlah: 141e3
		},
		{
			name: "BALANCE NEW 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "MVP WIPER BLADE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 135e3,
			jumlah: 135e3
		},
		{
			name: "NITROGEN NEW 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17 FORTUNER",
			qty: 4,
			satuan: "PC",
			hargaSatuan: 2775e3,
			jumlah: 111e5
		},
		{
			name: "WHO (Hidrogen Carbonn Vleaner)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "NANO GLASS PAKET A",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 238074,
			jumlah: 238074
		},
		{
			name: "FRONT WIPER BLADE ASSEMBLY (ALL)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 32967,
			jumlah: 32967
		}
	],
	"A 8302|2025-02-24": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS RADIATOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "CLUTH FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "TERMOSTAD",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "OUT LET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 8302|2025-03-20": [
		{
			name: "SERVICE EXHAUST BRAKE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "BNONGKAR PASANG BAN",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "SERVICE KLAKSON",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "KARET VACUM BRAKE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SWITCH BRAKE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "KLAKSON",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 2e5
		},
		{
			name: "BAN LUAR",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 195e4,
			jumlah: 39e5
		},
		{
			name: "BAN DALAM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "BAN PERUT",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 2e5
		},
		{
			name: "KACA DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 175e4,
			jumlah: 175e4
		}
	],
	"A 8302|2025-05-13": [
		{
			name: "STORING",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "SERVICE CENTER KOPLING",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "CENTER KOPLING ATAS",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "CENTER KOPLING BAWAH",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "MINYAK REM",
			qty: 3,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 9e4
		},
		{
			name: "KEPALA ACCU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 8302|2025-09-26": [
		{
			name: "SERVIS REM 4 RODA",
			qty: 4,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "SERVIS HYDROLIC",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 125e4,
			jumlah: 125e4
		},
		{
			name: "KARET REM",
			qty: 12,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 36e4
		},
		{
			name: "MINYAK REM",
			qty: 4,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 12e4
		},
		{
			name: "OLI HYDROLIC",
			qty: 20,
			satuan: "LITER",
			hargaSatuan: 8e4,
			jumlah: 16e5
		},
		{
			name: "KABEL PRO",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 45e4
		}
	],
	"A 8302|2026-02-24": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS RADIATOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "CLUTH FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "TERMOSTAD",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "OUT LET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 8302|2026-03-20": [
		{
			name: "SERVICE EXHAUST BRAKE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "BNONGKAR PASANG BAN",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 3e5
		},
		{
			name: "SERVICE KLAKSON",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "KARET VACUM BRAKE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SWITCH BRAKE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "KLAKSON",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 2e5
		},
		{
			name: "BAN LUAR",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 195e4,
			jumlah: 39e5
		},
		{
			name: "BAN DALAM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "BAN PERUT",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 2e5
		},
		{
			name: "KACA DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 175e4,
			jumlah: 175e4
		}
	],
	"A 8302|2026-05-13": [
		{
			name: "STORING",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "SERVICE CENTER KOPLING",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "CENTER KOPLING ATAS",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "CENTER KOPLING BAWAH",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "MINYAK REM",
			qty: 3,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 9e4
		},
		{
			name: "KEPALA ACCU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 8302|2026-09-26": [
		{
			name: "SERVIS REM 4 RODA",
			qty: 4,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "SERVIS HYDROLIC",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 125e4,
			jumlah: 125e4
		},
		{
			name: "KARET REM",
			qty: 12,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 36e4
		},
		{
			name: "MINYAK REM",
			qty: 4,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 12e4
		},
		{
			name: "OLI HYDROLIC",
			qty: 20,
			satuan: "LITER",
			hargaSatuan: 8e4,
			jumlah: 16e5
		},
		{
			name: "KABEL PRO",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 45e4
		}
	],
	"A 8318|2024-04-04": [
		{
			name: "ALTERNATOR BEARING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 275724,
			jumlah: 275724
		},
		{
			name: "PULLEY, ALT W/CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 825e3,
			jumlah: 825e3
		},
		{
			name: "WHEEL DISC OR TIRE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 153180,
			jumlah: 153180
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 555e4
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 44e3,
			jumlah: 44e3
		},
		{
			name: "BALANCE WEIGHT",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 33300,
			jumlah: 66600
		}
	],
	"A 8318|2025-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "SUPER LONG  LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		}
	],
	"A 8318|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 8318|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "BATTERY, TRANSMITTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 8318|2026-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "SUPER LONG  LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		}
	],
	"A 8318|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		}
	],
	"A 8318|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "BATTERY, TRANSMITTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 155e3,
			jumlah: 155e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 8324|2025-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 8324|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "BOTOL",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ATF D-III (PSF)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 114e3,
			jumlah: 114e3
		}
	],
	"A 8324|2025-04-29": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 101e4,
			jumlah: 202e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "AUTO FLUID",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 378e3,
			jumlah: 756e3
		},
		{
			name: "ATF CHANGER",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 347317,
			jumlah: 347317
		},
		{
			name: "PAD KIT, DISC BRAKE L/FITTING PARTS FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1336e3,
			jumlah: 1336e3
		},
		{
			name: "STEERING RACK END R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 329670,
			jumlah: 329670
		},
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 8324|2025-05-05": [
		{
			name: "TIMING BELT",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 494505,
			jumlah: 494505
		},
		{
			name: "BELT TIMING",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 912e3,
			jumlah: 912e3
		},
		{
			name: "FRONT WIPER BLADE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 32967,
			jumlah: 32967
		},
		{
			name: "IDLER SA TIMING BELT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1195e3,
			jumlah: 1195e3
		},
		{
			name: "MVP WIFER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 81e3,
			jumlah: 81e3
		}
	],
	"A 8324|2025-07-03": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIR REFINER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 133e3,
			jumlah: 1064e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "ENGINE DRESSING COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "TMO DASHBOARD CLEAN",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "TGP ENGINE FLUSH DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 125e3
		}
	],
	"A 8324|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		}
	],
	"A 8324|2026-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 8324|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "BOTOL",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ATF D-III (PSF)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 114e3,
			jumlah: 114e3
		}
	],
	"A 8324|2026-04-29": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 101e4,
			jumlah: 202e4
		},
		{
			name: "BALANCING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "AUTO FLUID",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 378e3,
			jumlah: 756e3
		},
		{
			name: "ATF CHANGER",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 347317,
			jumlah: 347317
		},
		{
			name: "PAD KIT, DISC BRAKE L/FITTING PARTS FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1336e3,
			jumlah: 1336e3
		},
		{
			name: "STEERING RACK END R/L",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 329670,
			jumlah: 329670
		},
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		}
	],
	"A 8324|2026-05-05": [
		{
			name: "TIMING BELT",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 494505,
			jumlah: 494505
		},
		{
			name: "BELT TIMING",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 912e3,
			jumlah: 912e3
		},
		{
			name: "FRONT WIPER BLADE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 32967,
			jumlah: 32967
		},
		{
			name: "IDLER SA TIMING BELT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1195e3,
			jumlah: 1195e3
		},
		{
			name: "MVP WIFER BLADE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 225e3,
			jumlah: 225e3
		},
		{
			name: "BLADE FR WIPER LH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 81e3,
			jumlah: 81e3
		}
	],
	"A 8324|2026-07-03": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT SA AIR REFINER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "ELEMENT SA AIR FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "TMO 15W-40 CI-4 1LTR",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 133e3,
			jumlah: 1064e3
		},
		{
			name: "OIL FILTER 75*85",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "DIESEL INJECTOR CLNR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER DIESER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "ENGINE DRESSING COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "TMO DASHBOARD CLEAN",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e3,
			jumlah: 45e3
		},
		{
			name: "TGP ENGINE FLUSH DSL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 125e3,
			jumlah: 125e3
		}
	],
	"A 8324|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "PART DEGREASER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "ENGINE DRESSING & COATING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 151364,
			jumlah: 151364
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		}
	],
	"A 8328|2025-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		}
	],
	"A 8328|2025-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "BULB-CCD",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 178e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ATF-D-III (PSF)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 114e3,
			jumlah: 114e3
		}
	],
	"A 8328|2025-05-21": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE / STEL INJECTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 25e4
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 8328|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SCR ANTI RAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "WEATHERSTRIP BACK DR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 284e3,
			jumlah: 284e3
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 8328|2026-03-27": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		}
	],
	"A 8328|2026-04-08": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER 75 85",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "BULB-CCD",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 89e3,
			jumlah: 178e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "ATF-D-III (PSF)",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 114e3,
			jumlah: 114e3
		}
	],
	"A 8328|2026-05-21": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE / STEL INJECTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 25e4
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 8328|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 8,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 84e4
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		},
		{
			name: "SCR CATALYTIC & CHAMBER CLEAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 233100,
			jumlah: 233100
		},
		{
			name: "WIPER FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "SCR ANTI RAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "WEATHERSTRIP BACK DR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 284e3,
			jumlah: 284e3
		},
		{
			name: "DETAIL CLOTH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 44900,
			jumlah: 44900
		},
		{
			name: "ALL PURPOSE CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 34500,
			jumlah: 34500
		}
	],
	"A 8341|2024-04-04": [
		{
			name: "DISC COVER CLUTCH & RELEASE BEARING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 673992,
			jumlah: 673992
		},
		{
			name: "DISC ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 117e4,
			jumlah: 117e4
		},
		{
			name: "COVER ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 967e3,
			jumlah: 967e3
		},
		{
			name: "BEARING ASSY CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 191e4,
			jumlah: 191e4
		},
		{
			name: "BEARING RADIAL BALL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 72e3,
			jumlah: 72e3
		}
	],
	"A 8341|2025-04-29": [
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 242e3,
			jumlah: 242e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "BELT V RIBBED",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1071e3,
			jumlah: 1071e3
		},
		{
			name: "V BELT REPLACE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 7,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 735e3
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		}
	],
	"A 8341|2025-05-31": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 101e4,
			jumlah: 202e4
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 111e5
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "STEERING RACK",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 263736,
			jumlah: 263736
		}
	],
	"A 8341|2025-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "HHO (HYDROGEN CARBON)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 7,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 735e3
		},
		{
			name: "ALTERNATOR BEARING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 121090,
			jumlah: 121090
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 83250,
			jumlah: 83250
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 264e4,
			jumlah: 264e4
		},
		{
			name: "PULLEY, ALT W/CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 825e3,
			jumlah: 825e3
		}
	],
	"A 8341|2026-04-29": [
		{
			name: "REMATCHING NEW 2 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 242e3,
			jumlah: 242e3
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "BELT V RIBBED",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1071e3,
			jumlah: 1071e3
		},
		{
			name: "V BELT REPLACE",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 98901,
			jumlah: 98901
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 7,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 735e3
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "DIESEL INJECTOR CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 115e3,
			jumlah: 115e3
		}
	],
	"A 8341|2026-05-31": [
		{
			name: "SPOORING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "END SA STEERING RACK",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 101e4,
			jumlah: 202e4
		},
		{
			name: "BALANCE 4 RODA",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 133200,
			jumlah: 133200
		},
		{
			name: "BRIDGESTONE D-684 265/65 R17",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 2775e3,
			jumlah: 111e5
		},
		{
			name: "NITROGEN",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 88800,
			jumlah: 88800
		},
		{
			name: "STEERING RACK",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 263736,
			jumlah: 263736
		}
	],
	"A 8341|2026-07-17": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "OIL FILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 102e3,
			jumlah: 102e3
		},
		{
			name: "HHO (HYDROGEN CARBON)",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 396724,
			jumlah: 396724
		},
		{
			name: "ELEMENT AIR REFINER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e4,
			jumlah: 21e4
		},
		{
			name: "AC CARE PLUS",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 288600,
			jumlah: 288600
		},
		{
			name: "TMO 15W-40 CL-4-1LTR",
			qty: 7,
			satuan: "PCS",
			hargaSatuan: 105e3,
			jumlah: 735e3
		},
		{
			name: "ALTERNATOR BEARING",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 121090,
			jumlah: 121090
		},
		{
			name: "OIL CLEANER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "SCR GREASE ANTI SEIZE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 83250,
			jumlah: 83250
		},
		{
			name: "PART DEGREASER 500 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 75682,
			jumlah: 75682
		},
		{
			name: "PROTECT LUBRICANT ENCHANCEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "SCR AIR INTAKE SYSTEM CLEANER DIESEL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 333e3,
			jumlah: 333e3
		},
		{
			name: "ELEMENT SA AIRFILTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 286e3,
			jumlah: 286e3
		},
		{
			name: "BATTERY LN3",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 264e4,
			jumlah: 264e4
		},
		{
			name: "PULLEY, ALT W/CLUTCH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 825e3,
			jumlah: 825e3
		}
	],
	"A 8382|2025-02-25": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS ALTENATOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "BUSI PEMANAS",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 2e5,
			jumlah: 8e5
		},
		{
			name: "ANGKER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		},
		{
			name: "IC",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "COOL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "BAUT + RING 12",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e3,
			jumlah: 5e3
		}
	],
	"A 8382|2025-05-21": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE / STEL INJECTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 25e4
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 8382|2026-02-25": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS ALTENATOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "BUSI PEMANAS",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 2e5,
			jumlah: 8e5
		},
		{
			name: "ANGKER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		},
		{
			name: "IC",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "COOL",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "BAUT + RING 12",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e3,
			jumlah: 5e3
		}
	],
	"A 8382|2026-05-21": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE / STEL INJECTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 25e4
		},
		{
			name: "NOZLE",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 8397|2025-02-25": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS / STEL INJECTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "SERVIS LAMPU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 17,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 85e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "WIPER BLADE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e4,
			jumlah: 16e4
		},
		{
			name: "LAMPU STOP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		},
		{
			name: "HALOGEN H4",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 6e4,
			jumlah: 12e4
		},
		{
			name: "SIKRING",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e3,
			jumlah: 5e3
		}
	],
	"A 8397|2025-04-14": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 8397|2025-07-29": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE ALTERNATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 17,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 85e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "ANGKER ALTERNATOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		},
		{
			name: "COIL ALTERNATOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 8397|2026-02-25": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS / STEL INJECTOR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "SERVIS LAMPU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 17,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 85e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "WIPER BLADE",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e4,
			jumlah: 16e4
		},
		{
			name: "LAMPU STOP",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		},
		{
			name: "HALOGEN H4",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 6e4,
			jumlah: 12e4
		},
		{
			name: "SIKRING",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 5e3,
			jumlah: 5e3
		}
	],
	"A 8397|2026-04-14": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 8,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 4e5
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 8397|2026-07-29": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE ALTERNATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 17,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 85e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR BAWAH",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "ANGKER ALTERNATOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 8e5,
			jumlah: 8e5
		},
		{
			name: "COIL ALTERNATOR",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 15e4
		}
	],
	"A 85|2023-10-12": [
		{
			name: "SERVICE KAKI-KAKI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SHOCKBREAKER DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 35e5,
			jumlah: 35e5
		},
		{
			name: "SHOCKBREAKER BELAKANG",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 32e5,
			jumlah: 32e5
		},
		{
			name: "BALL JOINT R/L",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 9e5
		},
		{
			name: "KARET STABIL ROTI",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 75e3
		},
		{
			name: "BOHLAM REM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 1e4,
			jumlah: 1e4
		},
		{
			name: "SEPI BALL JOINT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 15e3,
			jumlah: 15e3
		}
	],
	"A 85|2025-02-24": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS KETOK PINTU DEPAN RH",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "COIL",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 75e4,
			jumlah: 15e5
		},
		{
			name: "SOCKBREKER PINTU BAGASI",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 9e5
		},
		{
			name: "ACCU GS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "KEPALA ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "KABEL ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 85|2025-03-14": [
		{
			name: "SERVICE LAMPU-LAMPU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "SERVICE PINTU KIRI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE SPION ELECTRIC",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SERVICE AC",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "LAS/SAMBUNG FITTING ALUMUNIUM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 2e5
		},
		{
			name: "BOHLAM LAMPU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GEAR ELECTRIC SPION",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SLANG 1/2 X 1M",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FITTING PRESS",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "FILTER AC",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FREON R134",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "OLI COMPRESSOR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 85|2025-04-22": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE RADIATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT CAKRAM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 87500,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "BUSI",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "BOHLAM TANCAP",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "BRAKE PAD",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 17e5,
			jumlah: 17e5
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		}
	],
	"A 85|2025-07-21": [
		{
			name: "SERVICE KAKI-KAKI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SERVICE KEBOCORAN OLI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "CEK KABEL-KABEL",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 87500,
			jumlah: 35e4
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "SHOCKBREAKER DEPAN",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 175e4,
			jumlah: 35e5
		},
		{
			name: "SUPORT SHOCKBREAKER",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 7e5
		}
	],
	"A 85|2025-10-20": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS TROTOL BODY",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "SERVIS MOUNTING TRANSMISI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "BUBUT FRONT COVER",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN SHELL HX6",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "BUSI",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BAUT 191 MOUNTING",
			qty: 3,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 15e4
		},
		{
			name: "RING PLAT PEN",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 12500,
			jumlah: 5e4
		},
		{
			name: "RING + SEAL FRONT COVER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "FAN BELL 7 PK 2061",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 275e3,
			jumlah: 275e3
		}
	],
	"A 85|2026-02-24": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS KETOK PINTU DEPAN RH",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "COIL",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 75e4,
			jumlah: 15e5
		},
		{
			name: "SOCKBREKER PINTU BAGASI",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 9e5
		},
		{
			name: "ACCU GS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "KEPALA ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		},
		{
			name: "KABEL ACCU",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 85|2026-03-14": [
		{
			name: "SERVICE LAMPU-LAMPU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "SERVICE PINTU KIRI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE SPION ELECTRIC",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SERVICE AC",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "LAS/SAMBUNG FITTING ALUMUNIUM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 2e5
		},
		{
			name: "BOHLAM LAMPU",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GEAR ELECTRIC SPION",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "SLANG 1/2 X 1M",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FITTING PRESS",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 1e5
		},
		{
			name: "FILTER AC",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FREON R134",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "OLI COMPRESSOR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 5e4,
			jumlah: 5e4
		}
	],
	"A 85|2026-04-22": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVICE RADIATOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT CAKRAM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "OLI MESIN",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 87500,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "BUSI",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 145e4,
			jumlah: 145e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "BOHLAM TANCAP",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 1e4,
			jumlah: 2e4
		},
		{
			name: "BRAKE PAD",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 17e5,
			jumlah: 17e5
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		}
	],
	"A 85|2026-07-21": [
		{
			name: "SERVICE KAKI-KAKI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SERVICE KEBOCORAN OLI",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "CEK KABEL-KABEL",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 87500,
			jumlah: 35e4
		},
		{
			name: "FILTER UDARA",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "SHOCKBREAKER DEPAN",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 175e4,
			jumlah: 35e5
		},
		{
			name: "SUPORT SHOCKBREAKER",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 7e5
		}
	],
	"A 85|2026-10-20": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS TROTOL BODY",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 5e5,
			jumlah: 5e5
		},
		{
			name: "SERVIS MOUNTING TRANSMISI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "BUBUT FRONT COVER",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN SHELL HX6",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 35e4,
			jumlah: 35e4
		},
		{
			name: "BUSI",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BAUT 191 MOUNTING",
			qty: 3,
			satuan: "PCS",
			hargaSatuan: 5e4,
			jumlah: 15e4
		},
		{
			name: "RING PLAT PEN",
			qty: 4,
			satuan: "PCS",
			hargaSatuan: 12500,
			jumlah: 5e4
		},
		{
			name: "RING + SEAL FRONT COVER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 25e4
		},
		{
			name: "FAN BELL 7 PK 2061",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 275e3,
			jumlah: 275e3
		}
	],
	"A 8686|2023-10-12": [
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "BUBUT CAKRAM",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 25e4,
			jumlah: 5e5
		},
		{
			name: "SPOORING BALANCING",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 6e4,
			jumlah: 42e4
		},
		{
			name: "BRAKE PAD",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 16e5,
			jumlah: 16e5
		},
		{
			name: "KANVAS REM BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e5,
			jumlah: 9e5
		},
		{
			name: "KALIPER KIT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "CENTRAL REM ATAS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 25e5,
			jumlah: 25e5
		},
		{
			name: "KARET REM BELAKANG",
			qty: 4,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 12e4
		},
		{
			name: "SIKRING",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 5e3,
			jumlah: 1e4
		}
	],
	"A 8686|2025-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS RADIATOR",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 455e3
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 195e4,
			jumlah: 195e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 95e4,
			jumlah: 95e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 3e5
		}
	],
	"A 8686|2025-03-13": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "ACCU N70 ZL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 195e4,
			jumlah: 195e4
		}
	],
	"A 8686|2025-05-06": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "PASANG BAN",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 35e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "BAN 265/70 R16",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 22e5,
			jumlah: 44e5
		}
	],
	"A 8686|2025-07-25": [
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "SERVICE/STEL INJECTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 455e3
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "KANVAS REM DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e5,
			jumlah: 16e5
		},
		{
			name: "KALIPER KIT",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		},
		{
			name: "WIPER PISANG 24\"",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19e4,
			jumlah: 19e4
		},
		{
			name: "WIPER PISANG 18\"",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 175e3,
			jumlah: 175e3
		}
	],
	"A 8686|2025-10-22": [
		{
			name: "SERVIS KAKI KAKI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SPOORING BALANCING",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN SHELL RAMULA R4 7 LTR",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 455e3
		},
		{
			name: "SHOCKBREAKER DEPAN",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 1325e3,
			jumlah: 265e4
		},
		{
			name: "SUPORT SHOCKBREAKER",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 8686|2026-02-23": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "SERVIS RADIATOR",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 455e3
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e4,
			jumlah: 65e4
		},
		{
			name: "MOTOR FAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 195e4,
			jumlah: 195e4
		},
		{
			name: "WATER PUMP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 95e4,
			jumlah: 95e4
		},
		{
			name: "SELANG RADIATOR",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 15e4,
			jumlah: 3e5
		}
	],
	"A 8686|2026-03-13": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 35e4
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "ACCU N70 ZL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 195e4,
			jumlah: 195e4
		}
	],
	"A 8686|2026-05-06": [
		{
			name: "ENGINE TUNE UP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 2e5,
			jumlah: 2e5
		},
		{
			name: "PASANG BAN",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 75e3,
			jumlah: 15e4
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 5e4,
			jumlah: 35e4
		},
		{
			name: "FILTER SOLAR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 7e5,
			jumlah: 7e5
		},
		{
			name: "FUEL PUMP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "BAN 265/70 R16",
			qty: 2,
			satuan: "PCS",
			hargaSatuan: 22e5,
			jumlah: 44e5
		}
	],
	"A 8686|2026-07-25": [
		{
			name: "SERVICE REM",
			qty: 4,
			satuan: "RODA",
			hargaSatuan: 1e5,
			jumlah: 4e5
		},
		{
			name: "SERVICE/STEL INJECTOR",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 15e5,
			jumlah: 15e5
		},
		{
			name: "OLI MESIN",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 455e3
		},
		{
			name: "FILTER OLI",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 15e4,
			jumlah: 15e4
		},
		{
			name: "KANVAS REM DEPAN",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 16e5,
			jumlah: 16e5
		},
		{
			name: "KALIPER KIT",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 45e4,
			jumlah: 45e4
		},
		{
			name: "MINYAK REM",
			qty: 2,
			satuan: "BOTOL",
			hargaSatuan: 3e4,
			jumlah: 6e4
		},
		{
			name: "WIPER PISANG 24\"",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 19e4,
			jumlah: 19e4
		},
		{
			name: "WIPER PISANG 18\"",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 175e3,
			jumlah: 175e3
		}
	],
	"A 8686|2026-10-22": [
		{
			name: "SERVIS KAKI KAKI",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e5,
			jumlah: 4e5
		},
		{
			name: "SPOORING BALANCING",
			qty: 1,
			satuan: "SET",
			hargaSatuan: 3e5,
			jumlah: 3e5
		},
		{
			name: "OLI MESIN SHELL RAMULA R4 7 LTR",
			qty: 7,
			satuan: "LITER",
			hargaSatuan: 65e3,
			jumlah: 455e3
		},
		{
			name: "SHOCKBREAKER DEPAN",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 1325e3,
			jumlah: 265e4
		},
		{
			name: "SUPORT SHOCKBREAKER",
			qty: 2,
			satuan: "SET",
			hargaSatuan: 45e4,
			jumlah: 9e5
		}
	],
	"A 951|2025-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 951|2026-08-04": [
		{
			name: "ENGINE OIL",
			qty: 1,
			satuan: "pkt",
			hargaSatuan: 53818,
			jumlah: 53818
		},
		{
			name: "TMO 5W-30 GF5 NEWF 1L",
			qty: 4,
			satuan: "LITER",
			hargaSatuan: 138e3,
			jumlah: 552e3
		},
		{
			name: "ELEMENT SA OIL FILTER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "GASKET",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 12e3,
			jumlah: 12e3
		},
		{
			name: "OIL CLEANER 325 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 79466,
			jumlah: 79466
		},
		{
			name: "PROTEC LUBRICANT ENHANCEMENT",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 149850,
			jumlah: 149850
		},
		{
			name: "GAS OLINE INJ CLR 182",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "SCR CATALYTIC CHAMBER CLEANER 250 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 245e3,
			jumlah: 245e3
		},
		{
			name: "FUEL TANK WATER CLEANER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 34e4,
			jumlah: 34e4
		},
		{
			name: "CARBON CLEANER FOAM DEGREASER",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 385e3,
			jumlah: 385e3
		},
		{
			name: "ENGINE CONDITIONER JET FOAM 330 GMS",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 115280,
			jumlah: 115280
		},
		{
			name: "WIPER FLUID CONCENTRATE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "ENGINE DRESSING & COATING 500 ML",
			qty: 1,
			satuan: "ML",
			hargaSatuan: 158932,
			jumlah: 158932
		},
		{
			name: "AC CLEANER FOAM",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 28e4,
			jumlah: 28e4
		},
		{
			name: "SILICONE SPRAY",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 104e3,
			jumlah: 104e3
		},
		{
			name: "SUPER LONG LIFE C 1L",
			qty: 1,
			satuan: "LITER",
			hargaSatuan: 55e3,
			jumlah: 55e3
		},
		{
			name: "CONVERTER DECARBONIZE",
			qty: 1,
			satuan: "PCS",
			hargaSatuan: 505050,
			jumlah: 505050
		}
	],
	"A 4285 Z|2026-04-27": [{
		name: "PENGGANTIAN BAN BELAKANG",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 21e3,
		jumlah: 21e3
	}, {
		name: "TIRE,FR (IRC)",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 442e3,
		jumlah: 442e3
	}],
	"A 4285 Z|2025-04-27": [{
		name: "PENGGANTIAN BAN BELAKANG",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 21e3,
		jumlah: 21e3
	}, {
		name: "TIRE,FR (IRC)",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 442e3,
		jumlah: 442e3
	}],
	"A 6234 Z|2026-05-06": [
		{
			name: "PERBAIKAN/PERAWATAN SETING",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 204e3,
			jumlah: 204e3
		},
		{
			name: "PERGANTIAN REPARASI BERAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 285e3,
			jumlah: 285e3
		},
		{
			name: "PERBAIKAN/PERAWATAN KORTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "PUMP, ASSY WATER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 288500,
			jumlah: 288500
		},
		{
			name: "OLI SEAL 19.5X31.5X6",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "CRANK CASE COMP RIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 505e3,
			jumlah: 505e3
		},
		{
			name: "OLI SEAL 20X32X6",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 22500,
			jumlah: 45e3
		},
		{
			name: "BEARING RADIAL BALL SPECIAL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "PISTON KIT 0,50",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 153500,
			jumlah: 153500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L IDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "PERGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE,FRONT(SRI)(100/80-14M/C)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 369e3,
			jumlah: 369e3
		}
	],
	"A 6234 Z|2025-05-06": [
		{
			name: "PERBAIKAN/PERAWATAN SETING",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 204e3,
			jumlah: 204e3
		},
		{
			name: "PERGANTIAN REPARASI BERAT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 285e3,
			jumlah: 285e3
		},
		{
			name: "PERBAIKAN/PERAWATAN KORTER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "PUMP, ASSY WATER",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 288500,
			jumlah: 288500
		},
		{
			name: "OLI SEAL 19.5X31.5X6",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 24e3,
			jumlah: 24e3
		},
		{
			name: "CRANK CASE COMP RIGHT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 505e3,
			jumlah: 505e3
		},
		{
			name: "OLI SEAL 20X32X6",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 22500,
			jumlah: 45e3
		},
		{
			name: "BEARING RADIAL BALL SPECIAL",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 13e4,
			jumlah: 13e4
		},
		{
			name: "PISTON KIT 0,50",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 153500,
			jumlah: 153500
		},
		{
			name: "SPX2 10W30 SLMB 0,8L IDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 81e3,
			jumlah: 81e3
		},
		{
			name: "PERGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE,FRONT(SRI)(100/80-14M/C)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 369e3,
			jumlah: 369e3
		}
	],
	"A 4288 Z|2026-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 68e3,
		jumlah: 68e3
	}],
	"A 4288 Z|2025-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 68e3,
		jumlah: 68e3
	}],
	"A 6228 Z|2026-05-30": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "CUSHION ASSY RR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 251e3,
			jumlah: 251e3
		},
		{
			name: "GANTI SOK BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 26e3,
			jumlah: 26e3
		}
	],
	"A 6228 Z|2025-05-30": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "CUSHION ASSY RR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 251e3,
			jumlah: 251e3
		},
		{
			name: "GANTI SOK BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 26e3,
			jumlah: 26e3
		}
	],
	"A 6233 Z|2026-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET  FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "GANTI KAMPAS REM DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		}
	],
	"A 6233 Z|2025-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET  FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "GANTI KAMPAS REM DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		}
	],
	"A 4284 Z|2026-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 68e3,
		jumlah: 68e3
	}],
	"A 4284 Z|2025-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 68e3,
		jumlah: 68e3
	}],
	"A 6231 Z|2026-05-30": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "PENGGANTIAN KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PENGGANTIAN SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "KEY SET ASSY",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "DRIVE BELT KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 171e3,
			jumlah: 171e3
		}
	],
	"A 6231 Z|2025-05-30": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "PENGGANTIAN KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PENGGANTIAN SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "KEY SET ASSY",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 277500,
			jumlah: 277500
		},
		{
			name: "DRIVE BELT KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 171e3,
			jumlah: 171e3
		}
	],
	"A 6146 Z|2026-05-30": [
		{
			name: "MPX1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "TIRE FR 80/100",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "GANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 6146 Z|2025-05-30": [
		{
			name: "MPX1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "TIRE FR 80/100",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "GANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 6143 Z|2026-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 12e4,
		jumlah: 12e4
	}, {
		name: "MPX2 10W30 SLMA 1L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 76e3,
		jumlah: 76e3
	}],
	"A 6143 Z|2025-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 12e4,
		jumlah: 12e4
	}, {
		name: "MPX2 10W30 SLMA 1L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 76e3,
		jumlah: 76e3
	}],
	"A 4285 Z|2026-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 68e3,
		jumlah: 68e3
	}],
	"A 4285 Z|2025-05-30": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "MPX2 10W30 SLMB 0,8L CAS",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 68e3,
		jumlah: 68e3
	}],
	"A 5977 Z|2026-05-30": [
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 318e3,
			jumlah: 318e3
		},
		{
			name: "MPX2 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN PASANG SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 52e3,
			jumlah: 52e3
		}
	],
	"A 5977 Z|2025-05-30": [
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 318e3,
			jumlah: 318e3
		},
		{
			name: "MPX2 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN PASANG SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 52e3,
			jumlah: 52e3
		}
	],
	"A 6244 Z|2026-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 22e3,
			jumlah: 22e3
		}
	],
	"A 6244 Z|2025-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 22e3,
			jumlah: 22e3
		}
	],
	"A 6227 Z|2026-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "KEY SET ASSY",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 277500,
			jumlah: 277500
		}
	],
	"A 6227 Z|2025-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "KEY SET ASSY",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 277500,
			jumlah: 277500
		}
	],
	"A 6236 Z|2026-05-30": [
		{
			name: "PERGANTIAN GANTI MASTER REM",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "BREKE FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "CYLINDER SET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79500,
			jumlah: 79500
		},
		{
			name: "PENGGANTIAN GANTI BOLHAM",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 9e3,
			jumlah: 9e3
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "BULD WEDGE  BASE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6500,
			jumlah: 6500
		}
	],
	"A 6236 Z|2025-05-30": [
		{
			name: "PERGANTIAN GANTI MASTER REM",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 42e3,
			jumlah: 42e3
		},
		{
			name: "BREKE FLUID",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 8500,
			jumlah: 8500
		},
		{
			name: "CYLINDER SET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 79500,
			jumlah: 79500
		},
		{
			name: "PENGGANTIAN GANTI BOLHAM",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 9e3,
			jumlah: 9e3
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "BULD WEDGE  BASE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 6500,
			jumlah: 6500
		}
	],
	"A 6232 Z|2026-05-30": [
		{
			name: "MPX1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 56e3,
			jumlah: 56e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "PERBAIKAN PAKET LENGKAP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "PENGGANTIAN GANTI BOLHAM",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e3,
			jumlah: 9e3
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "JASA GANTI KAMPAS REM DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		}
	],
	"A 6232 Z|2025-05-30": [
		{
			name: "MPX1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 56e3,
			jumlah: 56e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "PERBAIKAN PAKET LENGKAP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "PENGGANTIAN GANTI BOLHAM",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e3,
			jumlah: 9e3
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 33e3,
			jumlah: 33e3
		},
		{
			name: "JASA GANTI KAMPAS REM DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		}
	],
	"A 6230 Z|2026-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		}
	],
	"A 6230 Z|2025-05-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 62500,
			jumlah: 62500
		},
		{
			name: "SHOE COMP BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		},
		{
			name: "GANTI KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 22e3,
			jumlah: 22e3
		}
	],
	"A 6145 Z|2026-05-30": [
		{
			name: "MPX1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "TIRE FR 80/100",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "GANTI BAN DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 6145 Z|2025-05-30": [
		{
			name: "MPX1 10W30 SLMA 1L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		},
		{
			name: "TIRE FR 80/100",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "GANTI BAN DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 42e3,
			jumlah: 42e3
		}
	],
	"A 2938 Z|2026-06-02": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI RANTAI MESIN REVO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "PASANG SUKU CADANG CUB 1",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "RANTAI RODA KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 208e3,
			jumlah: 208e3
		},
		{
			name: "BATTERY GTZ5S",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "MPX1 10W30 SLMA 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		}
	],
	"A 2938 Z|2025-06-02": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "GANTI RANTAI MESIN REVO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 57e3,
			jumlah: 57e3
		},
		{
			name: "PASANG SUKU CADANG CUB 1",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "RANTAI RODA KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 208e3,
			jumlah: 208e3
		},
		{
			name: "BATTERY GTZ5S",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 248e3,
			jumlah: 248e3
		},
		{
			name: "MPX1 10W30 SLMA 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76e3,
			jumlah: 76e3
		}
	],
	"A 6229 Z|2026-06-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 20999,
			jumlah: 21e3
		},
		{
			name: "TIRE,FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 300001,
			jumlah: 3e5
		}
	],
	"A 6229 Z|2025-06-30": [
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 68e3,
			jumlah: 68e3
		},
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 20999,
			jumlah: 21e3
		},
		{
			name: "TIRE,FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 300001,
			jumlah: 3e5
		}
	],
	"A 4284 Z|2026-07-31": [
		{
			name: "PERGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE,FR(IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "TIRE, RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 32e4,
			jumlah: 32e4
		}
	],
	"A 4284 Z|2025-07-31": [
		{
			name: "PERGANTIAN GANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PERGANTIAN GANTI BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "TIRE,FR(IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		},
		{
			name: "TIRE, RR (90/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 32e4,
			jumlah: 32e4
		}
	],
	"A 6144 Z|2026-08-04": [
		{
			name: "PERAWATAN PAKET LENGKAP CB150 R",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "PENGGANTIAN PASANG SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 51999,
			jumlah: 52e3
		},
		{
			name: "OLI SPX 10W30 SLMA 1,2L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 119500,
			jumlah: 119500
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "HORN COMP. (HIGH)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		}
	],
	"A 6144 Z|2025-08-04": [
		{
			name: "PERAWATAN PAKET LENGKAP CB150 R",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 12e4,
			jumlah: 12e4
		},
		{
			name: "PENGGANTIAN PASANG SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 51999,
			jumlah: 52e3
		},
		{
			name: "OLI SPX 10W30 SLMA 1,2L",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 119500,
			jumlah: 119500
		},
		{
			name: "BATTERY GTZ6V",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 302e3,
			jumlah: 302e3
		},
		{
			name: "HORN COMP. (HIGH)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		}
	],
	"A 6244 Z|2026-02-12": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "TIRE RR L (SRI) 90/90-14",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 297e3,
			jumlah: 297e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI BAN DEPAN VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKNG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "SET ILLUST AIR/C ELEMENT",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 65e3,
			jumlah: 65e3
		}
	],
	"A 6244 Z|2025-02-12": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "TIRE RR L (SRI) 90/90-14",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 297e3,
			jumlah: 297e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "GANTI BAN DEPAN VARIO",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN BAN BELAKANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKNG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "SET ILLUST AIR/C ELEMENT",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 65e3,
			jumlah: 65e3
		}
	],
	"A 6233 Z|2026-02-18": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "SPX2 10W30 SLMB 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 70500,
		jumlah: 70500
	}],
	"A 6233 Z|2025-02-18": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 1e5,
		jumlah: 1e5
	}, {
		name: "SPX2 10W30 SLMB 0,8L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 70500,
		jumlah: 70500
	}],
	"A 6234 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PLATE COMP DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "SET ILLUST AIR/C ELEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "PERBAIKAN PEKERJAAN LUAR RING",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6234 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PLATE COMP DRIVE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "SET ILLUST AIR/C ELEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "PERBAIKAN PEKERJAAN LUAR RING",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PERBAIKAN KAMPAS REM BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		}
	],
	"A 6227 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ROLLER WIGHT SET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PERBAIKAN PEKERJAAN LUAR RING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6227 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ROLLER WIGHT SET",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PERBAIKAN PEKERJAAN LUAR RING",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 1e5,
			jumlah: 1e5
		}
	],
	"A 6230 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 6230 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 6232 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTI BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "TIRE RR L (SRI) 90/90-14",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 297e3,
			jumlah: 297e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "SCHON CVT CLENER-150 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		}
	],
	"A 6232 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTI BAN BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "TIRE RR L (SRI) 90/90-14",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 297e3,
			jumlah: 297e3
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "SCHON CVT CLENER-150 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		}
	],
	"A 4288 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 49e3,
			jumlah: 98e3
		},
		{
			name: "OIL SHOCK",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 29500,
			jumlah: 59e3
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "PAD SET (NA)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 58500,
			jumlah: 58500
		},
		{
			name: "TIRE,FR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		}
	],
	"A 4288 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGANTI BAN DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SEAL SET FR FORK",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 49e3,
			jumlah: 98e3
		},
		{
			name: "OIL SHOCK",
			qty: 2,
			satuan: "PC",
			hargaSatuan: 29500,
			jumlah: 59e3
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 132500,
			jumlah: 132500
		},
		{
			name: "PAD SET (NA)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 58500,
			jumlah: 58500
		},
		{
			name: "TIRE,FR (IRC)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 371e3,
			jumlah: 371e3
		}
	],
	"A 6231 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 18500,
			jumlah: 18500
		},
		{
			name: "SCHON CVT CLENER-150 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ELEMENT COMP,AIR/C",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76500,
			jumlah: 76500
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		}
	],
	"A 6231 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 18500,
			jumlah: 18500
		},
		{
			name: "SCHON CVT CLENER-150 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "ELEMENT COMP,AIR/C",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 76500,
			jumlah: 76500
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		}
	],
	"A 6229 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 18500,
			jumlah: 18500
		},
		{
			name: "SET ILLUST AIR/C ELEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "SCHON CVT CLENER-150 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		}
	],
	"A 6229 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 25e3,
			jumlah: 25e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L CAS",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "PIECE SET SLIDE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 18500,
			jumlah: 18500
		},
		{
			name: "SET ILLUST AIR/C ELEMENT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 65e3,
			jumlah: 65e3
		},
		{
			name: "SCHON CVT CLENER-150 ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 35e3,
			jumlah: 35e3
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		}
	],
	"A 6145 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 52e3,
			jumlah: 52e3
		},
		{
			name: "SPX2 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 36e4,
			jumlah: 36e4
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "BATTERY GTZ5S",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		}
	],
	"A 6145 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTI SUKU CADANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 52e3,
			jumlah: 52e3
		},
		{
			name: "SPX2 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		},
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 36e4,
			jumlah: 36e4
		},
		{
			name: "SCHON INJECTOR CLEANER 50ML",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 4e4,
			jumlah: 4e4
		},
		{
			name: "BATTERY GTZ5S",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 248e3,
			jumlah: 248e3
		}
	],
	"A 5977 Z|2026-02-28": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX2 10W30 SLMA 1,2L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 9e4,
		jumlah: 9e4
	}],
	"A 5977 Z|2025-02-28": [{
		name: "PERBAIKAN/PERAWATAN PAKET LENGKAP",
		qty: 1,
		satuan: "UNIT",
		hargaSatuan: 11e4,
		jumlah: 11e4
	}, {
		name: "SPX2 10W30 SLMA 1,2L REP",
		qty: 1,
		satuan: "PC",
		hargaSatuan: 9e4,
		jumlah: 9e4
	}],
	"A 6228 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "ELEMENT COMP,AIR/C",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 6228 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 70500,
			jumlah: 70500
		},
		{
			name: "TIRE FR (80/90-14 FT235)",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 263e3,
			jumlah: 263e3
		},
		{
			name: "ELEMENT COMP,AIR/C",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "PAD SET FR",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 60500,
			jumlah: 60500
		},
		{
			name: "HONDA M/C GENUINE COOLANT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		}
	],
	"A 6236 Z|2026-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		}
	],
	"A 6236 Z|2025-02-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 1e5,
			jumlah: 1e5
		},
		{
			name: "PENGGANTIAN KAMPAS BELAKANG",
			qty: 1,
			satuan: "UNIT",
			hargaSatuan: 21e3,
			jumlah: 21e3
		},
		{
			name: "MPX2 10W30 SLMB 0,8L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 59e3,
			jumlah: 59e3
		},
		{
			name: "SCOOTER GEAR OIL-SYN120MLREP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 19500,
			jumlah: 19500
		},
		{
			name: "SHOE TAIR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 55500,
			jumlah: 55500
		}
	],
	"A 6143 Z|2025-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 64500,
			jumlah: 64500
		},
		{
			name: "PENGGANTIAN PASANG SUKU CADANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52e3,
			jumlah: 52e3
		},
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 36e4,
			jumlah: 36e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		}
	],
	"A 6143 Z|2026-03-28": [
		{
			name: "PERBAIKAN/PERAWATAN PAKET LENGKAP CB",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 11e4,
			jumlah: 11e4
		},
		{
			name: "PENGGANTIAN GANTI KAMPAS DEPAN",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 3e4,
			jumlah: 3e4
		},
		{
			name: "PAD SET FR BRAKE",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 64500,
			jumlah: 64500
		},
		{
			name: "PENGGANTIAN PASANG SUKU CADANG",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 52e3,
			jumlah: 52e3
		},
		{
			name: "DRIVE CHAIN KIT",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 36e4,
			jumlah: 36e4
		},
		{
			name: "SPX1 10W30 SLMA 1,2L REP",
			qty: 1,
			satuan: "PC",
			hargaSatuan: 9e4,
			jumlah: 9e4
		}
	]
};
function overlayFor(plat, tanggal) {
	const p = String(plat ?? "").replace(/\s+/g, " ").trim().toUpperCase();
	const plats = [p];
	const m = p.match(/^(A \d+) ([AZ])$/);
	if (m) plats.push(`${m[1]} ${m[2] === "A" ? "Z" : "A"}`);
	const dates = [tanggal];
	if (tanggal.startsWith("2026-")) dates.push(`2025${tanggal.slice(4)}`);
	else if (tanggal.startsWith("2025-")) dates.push(`2026${tanggal.slice(4)}`);
	for (const platKey of plats) for (const d of dates) {
		const raw = SPARE_PRICE_OVERLAY[`${platKey}|${d}`];
		if (!raw?.length) continue;
		const lines = raw.filter((l) => {
			const n = String(l.name ?? "").trim();
			if (!n || /^\d+$/.test(n)) return false;
			if ((l.hargaSatuan ?? 0) > 0 && (l.hargaSatuan ?? 0) < 50 && (l.jumlah ?? 0) < 50) return false;
			return true;
		});
		if (lines.length) return lines;
	}
	return [];
}
var OFFICIAL_SVC_PREFIX = "svc-off-";
var ROWS$1 = [
	{
		id: "svc-off-2026-02-23-op4-020",
		vehicleId: "op4-020",
		tanggal: "2026-02-23",
		jenis: "Engine Tune Up",
		biaya: 4955e3,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 SET)",
			"SERVIS RADIATOR (1 LITER)",
			"OLI MESIN (7 PC)",
			"FILTER OLI (1 PC)",
			"FILTER SOLAR (1 PC)",
			"MOTOR FAN (1 SET)",
			"WATER PUMP (1 SET)",
			"SELANG RADIATOR (2 PCS)"
		]
	},
	{
		id: "svc-off-2026-02-24-op4-021",
		vehicleId: "op4-021",
		tanggal: "2026-02-24",
		jenis: "Engine Tune Up",
		biaya: 47e5,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 SET)",
			"SERVIS KETOK PINTU DEPAN RH (1 SET)",
			"COIL (2 SET)",
			"SOCKBREKER PINTU BAGASI (2 PC)",
			"ACCU GS (1 PCS)",
			"KEPALA ACCU (1 PC )",
			"KABEL ACCU (1 PC )"
		]
	},
	{
		id: "svc-off-2026-02-25-op4-022",
		vehicleId: "op4-022",
		tanggal: "2026-02-25",
		jenis: "Servis Dinamo Stater",
		biaya: 497e4,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"SERVIS DINAMO STATER (1 UNIT)",
			"SERVIS AC (1 PCS)",
			"OLI MESIN (8 LITER)",
			"FILTER OLI (1 PC)",
			"EXTRA FAN (1 PC)",
			"WATER PUMP (1 LITER)",
			"SELANG RADIATOR (2 PC)",
			"FREON (1 PC)",
			"OLI COMPRESOR (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-02-23-r6-001",
		vehicleId: "r6-001",
		tanggal: "2026-02-23",
		jenis: "Engine Tune Up",
		biaya: 332e4,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 SET)",
			"OLI MESIN (8 LITER)",
			"FILTER OLI (1 SET)",
			"FILTER SOLAR ATAS (1 SET)",
			"FILTER SOLAR BAWAH (1 SET)",
			"NOZLE (2 PCS)",
			"SELANG NOZLE (1 PCS)",
			"BLOSI PEMANAS/GLOW PLUGH (4 PCS)"
		]
	},
	{
		id: "svc-off-2026-02-24-r6-002",
		vehicleId: "r6-002",
		tanggal: "2026-02-24",
		jenis: "Engine Tune Up",
		biaya: 455e4,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 UNIT)",
			"SERVIS RADIATOR (1 UNIT)",
			"OLI MESIN (8 LITER)",
			"FILTER OLI (1 PC)",
			"FILTER SOLAR ATAS (1 PC)",
			"FILTER SOLAR BAWAH (1 PC)",
			"FILTER UDARA (1 PCS)",
			"CLUTH FAN (1 SET)",
			"WATER PUMP (1 SET)",
			"SELANG RADIATOR (2 PC)",
			"TERMOSTAD (1 PC)",
			"OUT LET (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-02-25-r6-003",
		vehicleId: "r6-003",
		tanggal: "2026-02-25",
		jenis: "Engine Tune Up",
		biaya: 5455e3,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 UNIT)",
			"SERVIS ALTENATOR (1 UNIT)",
			"OLI MESIN (8 LITER)",
			"FILTER OLI (1 PC)",
			"FILTER SOLAR ATAS (1 PC)",
			"FILTER SOLAR BAWAH (1 PC)",
			"FUEL PUMP (1 PCS)",
			"BUSI PEMANAS (4 PCS)",
			"ANGKER (1 PCS)",
			"IC (1 PCS)",
			"COOL (1 PCS)",
			"BAUT + RING 12 (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-02-25-r6-004",
		vehicleId: "r6-004",
		tanggal: "2026-02-25",
		jenis: "Engine Tune Up",
		biaya: 4435e3,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 SET)",
			"SERVIS / STEL INJECTOR (1 UNIT)",
			"SERVIS LAMPU (1 SET)",
			"OLI MESIN (17 LITER)",
			"FILTER OLI (1 PC)",
			"FILTER SOLAR ATAS (1 PC)",
			"FILTER SOLAR BAWAH (1 PC)",
			"FILTER UDARA (1 PCS)",
			"WIPER BLADE (1 SET)",
			"LAMPU STOP (1 PCS)",
			"HALOGEN H4 (2 PCS)",
			"SIKRING (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-02-23-es-005",
		vehicleId: "es-005",
		tanggal: "2026-02-23",
		jenis: "Engine Tune Up",
		biaya: 779e4,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 UNIT)",
			"ALI MESIN (6 LITER)",
			"FILER OLI (1 PCS )",
			"FILTER SOLAR (1 PCS )",
			"FILTER UDARA (1 PCS )",
			"NOZLE (1 PCS )"
		]
	},
	{
		id: "svc-off-2026-02-24-es-006",
		vehicleId: "es-006",
		tanggal: "2026-02-24",
		jenis: "Service Tune Up",
		biaya: 6585e3,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"SERVICE TUNE UP (1 UNIT)",
			"SERVIS REM 4 RODA (1 UNIT)",
			"BUBUT CAKRAM (2 SET)",
			"OLI MESIN (6 LITER)",
			"FILTER OLI (1 PCS)",
			"FILTER SOLAR (1 PCS)",
			"FITER AC (1 PCS)",
			"BRAKE PAD (1 SET)",
			"CENTRAL REM (1 SET)",
			"KARET REM (4 PCS)",
			"MINYAK REM (3 BOTOL)"
		]
	},
	{
		id: "svc-off-2026-02-23-es-007",
		vehicleId: "es-007",
		tanggal: "2026-02-23",
		jenis: "Engine Tune Up",
		biaya: 5745e3,
		bengkel: "Bengkel Darmajaya",
		parts: [
			"ENGINE TUNE UP (1 UNIT)",
			"SERVIS RADIATOR (1 SET)",
			"OLI MESIN (1 LITER)",
			"FILTER OLI (1 PC)",
			"FILTER UDARA (1 PC)",
			"BUSI (4 PC)",
			"COIL (2 PC)",
			"ARB JET (1 LITER)",
			"MOTOR FAN (1 PC)",
			"WATER PUMP (1 PC)",
			"SELANG RADIATOR (2 PC)",
			"OUT LER (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-27-r2-024",
		vehicleId: "r2-024",
		tanggal: "2026-04-27",
		jenis: "Penggantian Ban Belakang",
		biaya: 463e3,
		bengkel: "AHASS / KJM Honda",
		parts: ["PENGGANTIAN BAN BELAKANG (1 UNIT)", "TIRE,FR (IRC) (1 PC)"]
	},
	{
		id: "svc-off-2026-05-06-r2-021",
		vehicleId: "r2-021",
		tanggal: "2026-05-06",
		jenis: "Perbaikan/Perawatan Seting",
		biaya: 2179500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN SETING (1 UNIT)",
			"PERGANTIAN REPARASI BERAT (1 PC)",
			"PERBAIKAN/PERAWATAN KORTER (1 PC)",
			"PUMP, ASSY WATER (1 PC)",
			"OLI SEAL 19.5X31.5X6 (1 PC)",
			"CRANK CASE COMP RIGHT (1 PC)",
			"OLI SEAL 20X32X6 (1 PC)",
			"HONDA M/C GENUINE COOLANT (2 PC)",
			"BEARING RADIAL BALL SPECIAL (1 PC)",
			"PISTON KIT 0,50 (1 PC)",
			"SPX2 10W30 SLMB 0,8L IDE (1 PC)",
			"PERGANTIAN GANTI BAN BELAKANG (1 UNIT)",
			"TIRE,FRONT(SRI)(100/80-14M/C) (1 PC)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-025",
		vehicleId: "r2-025",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 168e3,
		bengkel: "AHASS / KJM Honda",
		parts: ["PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)", "MPX2 10W30 SLMB 0,8L CAS (1 PC)"]
	},
	{
		id: "svc-off-2026-05-30-r2-014",
		vehicleId: "r2-014",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 445e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"CUSHION ASSY RR (1 PC)",
			"GANTI SOK BELAKANG (1 PC)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-020",
		vehicleId: "r2-020",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 335500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"SHOE COMP BRAKE (1 PC)",
			"PAD SET  FR (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"GANTI KAMPAS REM BELAKANG (1 UNIT)",
			"GANTI KAMPAS REM DEPAN (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-023",
		vehicleId: "r2-023",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 168e3,
		bengkel: "AHASS / KJM Honda",
		parts: ["PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)", "MPX2 10W30 SLMB 0,8L CAS (1 PC)"]
	},
	{
		id: "svc-off-2026-05-30-r2-018",
		vehicleId: "r2-018",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 744e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"PAD SET FR (1 UNIT)",
			"PENGGANTIAN KAMPAS DEPAN (1 UNIT)",
			"PENGGANTIAN SUKU CADANG (1 UNIT)",
			"KEY SET ASSY (1 PC)",
			"DRIVE BELT KIT (1 PC)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-027",
		vehicleId: "r2-027",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 501e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX1 10W30 SLMA 1L CAS (1 PC)",
			"TIRE FR 80/100 (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"GANTI BAN DEPAN (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-028",
		vehicleId: "r2-028",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 196e3,
		bengkel: "AHASS / KJM Honda",
		parts: ["PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)", "MPX2 10W30 SLMA 1L CAS (1 PC)"]
	},
	{
		id: "svc-off-2026-05-30-r2-024",
		vehicleId: "r2-024",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 168e3,
		bengkel: "AHASS / KJM Honda",
		parts: ["PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)", "MPX2 10W30 SLMB 0,8L CAS (1 PC)"]
	},
	{
		id: "svc-off-2026-05-30-r2-026",
		vehicleId: "r2-026",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 546e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"DRIVE CHAIN KIT (1 PC)",
			"MPX2 10W30 SLMA 1L CAS (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"PENGGANTIAN PASANG SUKU CADANG (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-016",
		vehicleId: "r2-016",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 249e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"SHOE COMP BRAKE (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"GANTI KAMPAS REM BELAKANG (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-013",
		vehicleId: "r2-013",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 485500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"PENGGANTIAN SUKU CADANG (1 UNIT)",
			"KEY SET ASSY (1 PC)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-022",
		vehicleId: "r2-022",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 481e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERGANTIAN GANTI MASTER REM (1 UNIT)",
			"BREKE FLUID (1 PC)",
			"CYLINDER SET (1 PC)",
			"PENGGANTIAN GANTI BOLHAM (1 UNIT)",
			"PENGGANTIAN GANTI KAMPAS REM BELAKANG (1 UNIT)",
			"GANTI KAMPAS DEPAN (1 UNIT)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"SHOE COMP BRAKE (1 PC)",
			"PAD SET FR (1 PC)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"BULD WEDGE  BASE (1 PC)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-019",
		vehicleId: "r2-019",
		tanggal: "2026-05-30",
		jenis: "Perbaikan Paket Lengkap",
		biaya: 391500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX1 10W30 SLMA 1L CAS (1 UNIT)",
			"SHOE TAIR BRAKE (1 UNIT)",
			"PAD SET FR (1 PC)",
			"PERBAIKAN PAKET LENGKAP (1 PC)",
			"PENGGANTIAN GANTI BOLHAM (1 PC)",
			"GANTI KAMPAS REM BELAKANG (1 PC)",
			"JASA GANTI KAMPAS REM DEPAN (1 PC)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-017",
		vehicleId: "r2-017",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 333500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"PAD SET FR (1 PC)",
			"SHOE COMP BRAKE (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"GANTI KAMPAS REM BELAKANG (1 PC)",
			"GANTI KAMPAS REM BELAKANG (1 PC)"
		]
	},
	{
		id: "svc-off-2026-05-30-r2-030",
		vehicleId: "r2-030",
		tanggal: "2026-05-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 501e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX1 10W30 SLMA 1L CAS (1 PC)",
			"TIRE FR 80/100 (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"GANTI BAN DEPAN (1 PC)"
		]
	},
	{
		id: "svc-off-2026-06-02-r2-032",
		vehicleId: "r2-032",
		tanggal: "2026-06-02",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 724e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"GANTI RANTAI MESIN REVO (1 PC)",
			"PASANG SUKU CADANG CUB 1 (1 PC)",
			"RANTAI RODA KIT (1 PC)",
			"BATTERY GTZ5S (1 UNIT)",
			"MPX1 10W30 SLMA 0,8L CAS (1 PC)"
		]
	},
	{
		id: "svc-off-2026-06-30-r2-015",
		vehicleId: "r2-015",
		tanggal: "2026-06-30",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 489e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"PERGANTIAN GANTI BAN DEPAN (1 UNIT)",
			"TIRE,FR (80/90-14 FT235) (1 PC)"
		]
	},
	{
		id: "svc-off-2026-07-31-r2-023",
		vehicleId: "r2-023",
		tanggal: "2026-07-31",
		jenis: "Pergantian Ganti Ban Depan",
		biaya: 733e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERGANTIAN GANTI BAN DEPAN (1 UNIT)",
			"PERGANTIAN GANTI BAN BELAKANG (1 UNIT)",
			"TIRE,FR(IRC) (1 PC)",
			"TIRE, RR (90/90-14 FT235) (1 PC)"
		]
	},
	{
		id: "svc-off-2026-08-04-r2-029",
		vehicleId: "r2-029",
		tanggal: "2026-08-04",
		jenis: "Perawatan Paket Lengkap Cb150 R",
		biaya: 658500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERAWATAN PAKET LENGKAP CB150 R (1 UNIT)",
			"PENGGANTIAN PASANG SUKU CADANG (1 UNIT)",
			"OLI SPX 10W30 SLMA 1,2L (1 PC)",
			"BATTERY GTZ6V (1 UNIT)",
			"HORN COMP. (HIGH) (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-12-r2-016",
		vehicleId: "r2-016",
		tanggal: "2026-02-12",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 988e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"TIRE RR L (SRI) 90/90-14 (1 PC)",
			"TIRE FR (80/90-14 FT235) (1 PC)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"GANTI BAN DEPAN VARIO (1 PC)",
			"PENGGANTIAN BAN BELAKANG (1 PC)",
			"PENGGANTIAN KAMPAS BELAKNG (1 UNIT)",
			"GANTI KAMPAS DEPAN (1 UNIT)",
			"PAD SET FR BRAKE (1 UNIT)",
			"SHOE TAIR BRAKE (1 UNIT)",
			"SET ILLUST AIR/C ELEMENT (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-02-18-r2-020",
		vehicleId: "r2-020",
		tanggal: "2026-02-18",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 170500,
		bengkel: "AHASS / KJM Honda",
		parts: ["PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)", "SPX2 10W30 SLMB 0,8L REP (1 PC)"]
	},
	{
		id: "svc-off-2026-02-28-r2-021",
		vehicleId: "r2-021",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 576e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"PLATE COMP DRIVE (1 PC)",
			"PAD SET FR BRAKE (1 PC)",
			"SHOE TAIR BRAKE (1 PC)",
			"PENGGANTI SUKU CADANG (1 UNIT)",
			"SET ILLUST AIR/C ELEMENT (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"PERBAIKAN PEKERJAAN LUAR RING (1 UNIT)",
			"PERBAIKAN KAMPAS REM BELAKANG (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-013",
		vehicleId: "r2-013",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 412500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"ROLLER WIGHT SET (1 PC)",
			"PIECE SET SLIDE (1 PC)",
			"SHOE TAIR BRAKE (1 PC)",
			"PERBAIKAN PEKERJAAN LUAR RING (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-017",
		vehicleId: "r2-017",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 178500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-019",
		vehicleId: "r2-019",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 855500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"PENGGANTI BAN DEPAN (1 UNIT)",
			"PENGGANTI BAN BELAKANG (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"TIRE RR L (SRI) 90/90-14 (1 PC)",
			"TIRE FR (80/90-14 FT235) (1 PC)",
			"SCHON CVT CLENER-150 ML (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"SCHON INJECTOR CLEANER 50ML (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-025",
		vehicleId: "r2-025",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 0xf53d4,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"PENGGANTIAN KAMPAS DEPAN (1 UNIT)",
			"PENGGANTIAN KAMPAS BELAKANG (1 UNIT)",
			"PENGANTI BAN DEPAN (1 UNIT)",
			"PENGGANTI SUKU CADANG (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"SEAL SET FR FORK (2 PC)",
			"OIL SHOCK (2 PC)",
			"PAD SET FR BRAKE (1 PC)",
			"PAD SET (NA) (1 PC)",
			"TIRE,FR (IRC) (1 PC)"
		]
	},
	{
		id: "svc-off-2026-03-28-r2-027",
		vehicleId: "r2-027",
		tanggal: "2026-03-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 937500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"PENGGANTI SUKU CADANG (2 UNIT)",
			"SPX2 10W30 SLMA 1,2L REP (1 PC)",
			"PAD SET (NA) (1 PC)",
			"OIL SHOCK (2 PC)",
			"SEAL SET FR FORK (2 PC)",
			"SCHON INJECTOR CLEANER 50ML (1 PC)",
			"AHM CHAIN LUBE 70 ML (1 PC)",
			"DRIVE CHAIN KIT (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-018",
		vehicleId: "r2-018",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 525500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"PENGGANTIAN GANTI KAMPAS BELAKANG (1 UNIT)",
			"PENGGANTI SUKU CADANG (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"SHOE TAIR BRAKE (1 PC)",
			"PAD SET FR (1 PC)",
			"PIECE SET SLIDE (1 PC)",
			"SCHON CVT CLENER-150 ML (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"ELEMENT COMP,AIR/C (1 PC)",
			"SCHON INJECTOR CLEANER 50ML (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-015",
		vehicleId: "r2-015",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 499e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"PENGGANTIAN GANTI KAMPAS BELAKANG (1 UNIT)",
			"PENGGANTIAN GANTI KAMPAS DEPAN (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"SHOE TAIR BRAKE (1 PC)",
			"PAD SET FR (1 PC)",
			"PIECE SET SLIDE (1 PC)",
			"SET ILLUST AIR/C ELEMENT (1 PC)",
			"SCHON CVT CLENER-150 ML (1 PC)",
			"SCHON INJECTOR CLEANER 50ML (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-024",
		vehicleId: "r2-024",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 351500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"PENGGANTIAN KAMPAS BELAKANG (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L CAS (1 PC)",
			"PAD SET RR BRAKE (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"HONDA M/C GENUINE COOLANT (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-030",
		vehicleId: "r2-030",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 9e5,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)",
			"PENGGANTI SUKU CADANG (1 UNIT)",
			"SPX2 10W30 SLMA 1,2L REP (1 PC)",
			"DRIVE CHAIN KIT (1 PC)",
			"SCHON INJECTOR CLEANER 50ML (1 PC)",
			"BATTERY GTZ5S (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-026",
		vehicleId: "r2-026",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap",
		biaya: 2e5,
		bengkel: "AHASS / KJM Honda",
		parts: ["PERBAIKAN/PERAWATAN PAKET LENGKAP (1 UNIT)", "SPX2 10W30 SLMA 1,2L REP (1 PC)"]
	},
	{
		id: "svc-off-2026-02-28-r2-014",
		vehicleId: "r2-014",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 572500,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L REP (1 PC)",
			"TIRE FR (80/90-14 FT235) (1 PC)",
			"ELEMENT COMP,AIR/C (1 PC)",
			"PAD SET FR (1 PC)",
			"HONDA M/C GENUINE COOLANT (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-28-r2-022",
		vehicleId: "r2-022",
		tanggal: "2026-02-28",
		jenis: "Perbaikan/Perawatan Paket Lengkap Vario",
		biaya: 255e3,
		bengkel: "AHASS / KJM Honda",
		parts: [
			"PERBAIKAN/PERAWATAN PAKET LENGKAP VARIO (1 UNIT)",
			"PENGGANTIAN KAMPAS BELAKANG (1 UNIT)",
			"MPX2 10W30 SLMB 0,8L REP (1 PC)",
			"SCOOTER GEAR OIL-SYN120MLREP (1 PC)",
			"SHOE TAIR BRAKE (1 PC)"
		]
	},
	{
		id: "svc-off-2026-02-20-r2-003",
		vehicleId: "r2-003",
		tanggal: "2026-02-20",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 1148e3,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Gear Set klx (1 Set)",
			"Kiprok klx (1 pcs)",
			"Busi (1 pcs)",
			"Jasa Bongkar/pasang Gear (1 pkt)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-02-23-r2-011",
		vehicleId: "r2-011",
		tanggal: "2026-02-23",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 757e3,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Busi (1 pcs)",
			"Kepala Busi (1 pcs)",
			"Bohlam Depan (1 pcs)",
			"Bohlam Sein (2 pcs)",
			"Discpad Rem Depan KLX (1 set)",
			"Minyak Rem 50Ml (1 btl)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-02-26-r2-009",
		vehicleId: "r2-009",
		tanggal: "2026-02-26",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 1978e3,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Gear Set klx (1 Set)",
			"Busi (1 pcs)",
			"Discpad Rem Belakang KLX (1 set)",
			"Carburator Cleaner (1 pcs)",
			"Ban Dalam Belakang 300-3.25 R-17 (1 pcs)",
			"Ban Luar 120/70 R17 (1 Pcs)",
			"Kulit Jok (1 pcs)",
			"Jasa Bongkar/Pasang Jok (1 pkt)",
			"Jasa Bongkar/pasang Gear (1 pkt)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)",
			"Jasa Bongkar/Pasang Ban (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-03-02-r2-004",
		vehicleId: "r2-004",
		tanggal: "2026-03-02",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 1572500,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Busi (1 pcs)",
			"Kiprok klx (1 pcs)",
			"Accu GTZ6V (1 Pcs)",
			"Baut 10 (1 pcs)",
			"Ring 10 (1 pcs)",
			"Discpad Rem Belakang KLX (1 set)",
			"Bohlam Depan (1 pcs)",
			"Bohlam Stop (1 pcs)",
			"Kulit Jok (1 pcs)",
			"Jasa Bongkar/Pasang Jok (1 pkt)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-03-04-r2-002",
		vehicleId: "r2-002",
		tanggal: "2026-03-04",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 1358e3,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Busi (1 pcs)",
			"Kiprok klx (1 pcs)",
			"Gear Set klx (1 Set)",
			"Kulit Jok (1 pcs)",
			"Jasa Bongkar/Pasang Jok (1 pkt)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)",
			"Jasa Bongkar/pasang Gear (1 pkt)"
		]
	},
	{
		id: "svc-off-2026-03-09-r2-001",
		vehicleId: "r2-001",
		tanggal: "2026-03-09",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 1178e3,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Busi (1 pcs)",
			"Vacum Karburator klx (1 Pc )",
			"Gear Set klx (1 Set)",
			"Discpad Rem Belakang KLX (1 set)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)",
			"Jasa Bongkar/pasang Gear (1 pkt)"
		]
	},
	{
		id: "svc-off-2026-03-10-r2-007",
		vehicleId: "r2-007",
		tanggal: "2026-03-10",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 1268e3,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Aki GTZ6V (1 Pc )",
			"Gear Set klx (1 Set)",
			"Busi (1 pcs)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)",
			"Jasa Bongkar/pasang Gear (1 pkt)"
		]
	},
	{
		id: "svc-off-2026-03-30-r2-008",
		vehicleId: "r2-008",
		tanggal: "2026-03-30",
		jenis: "Jasa Service/Tune Up ( Paket Lengkap )",
		biaya: 1093e3,
		bengkel: "Bengkel Kawasaki",
		parts: [
			"Oli Shell AX5 4T 1,2L (1.2 ltr)",
			"Carburator Cleaner 500ml (1 Pcs)",
			"Komstir (1 Pc )",
			"Discpad Rem Depan KLX (1 Pc )",
			"Discpad Rem Belakang KLX (1 Pc )",
			"Busi (1 pcs)",
			"Jasa Service/Tune Up ( PAKET LENGKAP ) (1 Pkt)",
			"Jasa Bongkar/pasang Komstir (1 pkt)"
		]
	},
	{
		id: "svc-off-2026-05-08-mot-001",
		vehicleId: "mot-001",
		tanggal: "2026-05-08",
		jenis: "Tune Up/ Paket Lengkap Kawasaki Versys",
		biaya: 1963e3,
		bengkel: "Bengkel Motoris",
		parts: [
			"Oli Motul 4T 1L (2 btl)",
			"Discpad Belakang Versys 650 (1 set)",
			"Carburator Cleaner 500ml (1 btl)",
			"Filter Udara Versys 650 (1 pcs)",
			"Jasa Bongkar Pasang Discpad (1 Pkt)",
			"Tune Up/ Paket Lengkap Kawasaki Versys (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-05-08-mot-002",
		vehicleId: "mot-002",
		tanggal: "2026-05-08",
		jenis: "Tune Up/ Paket Lengkap Kawasaki Versys",
		biaya: 1993e3,
		bengkel: "Bengkel Motoris",
		parts: [
			"Oli Motul 4T 1L (2 btl)",
			"Discpad Belakang Versys 650 (1 set)",
			"Carburator Cleaner 500ml (1 btl)",
			"Baut 10 (4 pcs)",
			"Filter Udara Versys 650 (1 pcs)",
			"Jasa Bongkar Pasang Discpad (1 Pkt)",
			"Tune Up/ Paket Lengkap Kawasaki Versys (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-05-08-mot-004",
		vehicleId: "mot-004",
		tanggal: "2026-05-08",
		jenis: "Tune Up/ Paket Lengkap Crf 250 Rally",
		biaya: 3014e3,
		bengkel: "Bengkel Motoris",
		parts: [
			"Oli Motul 4T 1L (2 btl)",
			"Ban Luar Depan 300 R21 (1 pcs)",
			"Ban Luar Belakang 460 R18 (1 pcs)",
			"Carburator Cleaner (1 btl)",
			"Jasa Bongkar Pasang Ban (2 Pkt)",
			"Tune Up/ Paket Lengkap CRF 250 Rally (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-05-08-mot-003",
		vehicleId: "mot-003",
		tanggal: "2026-05-08",
		jenis: "Tune Up/ Paket Lengkap Crf 250 Rally",
		biaya: 3019e3,
		bengkel: "Bengkel Motoris",
		parts: [
			"Oli Motul 4T 1L (2 btl)",
			"Ban Luar Depan 300 R21 (1 pcs)",
			"Ban Luar Belakang 460 R18 (1 pcs)",
			"Ring 12 (2 pcs)",
			"Carburator Cleaner (1 btl)",
			"Jasa Bongkar Pasang Ban (2 Pkt)",
			"Tune Up/ Paket Lengkap CRF 250 Rally (1 Pkt)"
		]
	},
	{
		id: "svc-off-2026-07-02-es-004",
		vehicleId: "es-004",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3675396,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"ELEMENT SA AIR FILTER (1 PCS)",
			"MVP WIFER BLADE (1 PCS)",
			"BLADE FR WIPER LH (1 PCS)",
			"BLADE RR WIPER (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"GASOLINE INJ CLR 182 (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"ENGINE DRESSING COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"SUPER LONG LIFE C 1L (1 LITER)"
		]
	},
	{
		id: "svc-off-2026-07-02-es-001",
		vehicleId: "es-001",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL + BATTERY",
		biaya: 6551433,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"BATTERY",
			"ENGINE OIL",
			"BATTERY LN3 (1 UNIT)",
			"ELEMENT SA AIR FILTER (1 PCS)",
			"ELEMENT SA AIR REFINER (1 PCS)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"GASKET (1 PCS)",
			"OIL FILTER 75*85 (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER DIESER (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)",
			"TMO DASHBOARD CLEAN (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-es-003",
		vehicleId: "es-003",
		tanggal: "2026-07-02",
		jenis: "BRAKE ALL C/A + ENGINE OIL + SPOORING",
		biaya: 4498699,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"REMATCHING",
			"AC CARE PLUS",
			"NEW HHO",
			"BALANCE 4 RODA",
			"SPOORING",
			"ENGINE OIL",
			"BRAKE ALL C/A",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"AC CLEANER FOAM (1 PCS)",
			"RUBBER WIPER BLADE 428090 (1 PCS)",
			"RUBBER WIPER BLADE 452110 (1 PCS)",
			"MVP ELEMENT KIT,OIL (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"OIL CLEANER 325 ML (1 ML)",
			"PART DEGREASER 500 ML (1 ML)",
			"SCR GREASE ANTI SEIZE (1 PCS)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"CABIN AIR FILTER (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-03-es-002",
		vehicleId: "es-002",
		tanggal: "2026-07-03",
		jenis: "ENGINE OIL",
		biaya: 3854532,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"ELEMENT SA AIR REFINER (1 PCS)",
			"ELEMENT SA AIR FILTER (1 PCS)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER DIESER (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)",
			"TMO DASHBOARD CLEAN (1 PCS)",
			"TGP ENGINE FLUSH DSL (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-05-05-es-001",
		vehicleId: "es-001",
		tanggal: "2026-05-05",
		jenis: "TIRE 2 PCS + SPOORING + BALANCE 4 RODA",
		biaya: 9581864,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"HHO",
			"NITROGEN 4 RODA",
			"BALANCE 4 RODA",
			"SPOORING",
			"TIRE 2 PCS",
			"BRIDGESTONE D-684 265/60 R18 ALL NEW (2 UNIT)",
			"BELT V-RIBBED (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-05-05-es-003",
		vehicleId: "es-003",
		tanggal: "2026-05-05",
		jenis: "FRONT POWER SEAT MOTOR RH",
		biaya: 248640,
		bengkel: "Auto2000 / Toyota",
		parts: ["FRONT POWER SEAT MOTOR RH"]
	},
	{
		id: "svc-off-2026-05-05-es-002",
		vehicleId: "es-002",
		tanggal: "2026-05-05",
		jenis: "TIMING BELT + FRONT WIPER BLADE",
		biaya: 2940472,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"FRONT WIPER BLADE",
			"TIMING BELT",
			"BELT TIMING (1 PCS)",
			"IDLER SA TIMING BELT (1 PCS)",
			"MVP WIFER BLADE (1 PCS)",
			"BLADE FR WIPER LH (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-04-08-es-004",
		vehicleId: "es-004",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1543880,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"BULB (1 PC )",
			"TMO 5W-30 GFS NEWF 1L (4 BOTOL)",
			"GASKET (1 PC )",
			"ELEMENT SA OIL FILTER (1 PC )",
			"SUPER LONG LIFE C 1L (1 PC )",
			"OIL CLEANER 325 ML (1 PC )",
			"PROTEC LUBRICANT ENHANCEMENT (1 PC )",
			"WIPER FLUID (1 PC )",
			"GASOLINE INJ CLR 182 (1 PC )",
			"PART DEGREASER 500 ML (1 PC )",
			"SCR CATALYTIC & CHAMBER CLEANER (1 PC )",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PC )"
		]
	},
	{
		id: "svc-off-2026-04-08-es-003",
		vehicleId: "es-003",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1392134,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 5W-30 GFS NEWF 1L (4 BOTOL)",
			"GASKET (1 PC )",
			"MVP ELEMENT KIT, OIL (1 PC )",
			"OIL CLEANER 325 ML (1 PC )",
			"PROTEC LUBRICANT ENHANCEMENT (1 PC )",
			"GASOLINE INJ CLR 182 (1 PC )",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC )",
			"WIPER FLUID (1 PC )",
			"SUPER LONG LIFE C 1L (1 PC )"
		]
	},
	{
		id: "svc-off-2026-04-08-es-001",
		vehicleId: "es-001",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 2074600,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CI-4 1LTR (8 BOTOL )",
			"GASKET (1 PC )",
			"OIL FILTER 75*85 (1 PC )",
			"BATTERY, TRANSMITTER (2 PC )",
			"OIL CLEANER 325 ML (1 PC )",
			"PROTEC LUBRICANT ENHANCEMENT (1 PC )",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC )",
			"WIPER FLUID (1 PC )",
			"DIESEL INJECTOR CLNR (1 PC )",
			"SUPER LONG LIFE C 1L (1 PC )",
			"PART DEGREASER 500 ML (1 PC )"
		]
	},
	{
		id: "svc-off-2026-04-08-es-002",
		vehicleId: "es-002",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1878600,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CI-4 1LTR (8 BOTOL )",
			"GASKET (1 PC )",
			"OIL FILTER 75*85 (1 PC )",
			"OIL CLEANER 325 ML (1 PC )",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLNR (1 PC )",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC )",
			"WIPER FLUID (1 PC )",
			"PART DEGREASER 500 ML (1 PC )",
			"SUPER LONG LIFE C 1L (1 PC )",
			"ATF D-III (PSF) (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-005",
		vehicleId: "op4-005",
		tanggal: "2026-04-08",
		jenis: "STEERING RACK END R/L + SPOORING + BALANCE 4 RODA",
		biaya: 0xb769a8,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"TIRE 2 PCS",
			"AC CARE PLUS",
			"REMATCHING 2 RODA",
			"BALANCE 4 RODA",
			"SPOORING",
			"STEERING RACK END R/L",
			"DISC FR (1 PCS)",
			"BOLT WASHER HEAD (1 PC )",
			"CABIN AIR FILTER (1 PC )",
			"END SA STEERING RACK (2 PC)",
			"PAD KIT DISC BRK FR (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"SCR GREASE ANTI SEIZE (1 PC)",
			"BRIDGESTONE D-684 265/65 R17 FORTUNER (2 PC)",
			"PULLEY ALT W/CLUTCH (1 PC)",
			"BATTERY TRANSMITTER (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-006",
		vehicleId: "op4-006",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1764600,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CL-4-1LTR (8 PCS)",
			"GASKET (1 PC )",
			"OIL FILTER 75 85 (1 PC )",
			"OIL CLEANER 325 ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC)",
			"WIPER FLUID (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-005-b",
		vehicleId: "op4-005",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1799134,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"GASKET (1 PC )",
			"OIL FILTER 75 85 (1 PC )",
			"OIL CLEANER 325 ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC)",
			"WIPER FLUID (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)",
			"ATF-D-III (PSF) (1 PCS)",
			"TMO 15W-40 CL-4-1LTR (8 PCS)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-003",
		vehicleId: "op4-003",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1922134,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CL-4-1LTR (8 PCS)",
			"OIL FILTER 75 85 (1 PC )",
			"GASKET (1 PC )",
			"BULB-CCD (2 PC)",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"OIL CLEANER 325 ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"WIPER FLUID (1 PC)",
			"ATF-D-III (PSF) (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-007",
		vehicleId: "op4-007",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1764600,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CL-4-1LTR (8 PCS)",
			"GASKET (1 PC )",
			"OIL FILTER 75 85 (1 PC )",
			"OIL CLEANER 325 ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"WIPER FLUID (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-002",
		vehicleId: "op4-002",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1764600,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CL-4-1LTR (8 PCS)",
			"GASKET (1 PC )",
			"OIL FILTER 75 85 (1 PC )",
			"OIL CLEANER 325 ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"WIPER FLUID (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-001",
		vehicleId: "op4-001",
		tanggal: "2026-08-04",
		jenis: "ENGINE OIL",
		biaya: 3233532,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)",
			"TMO DASHBOARD CLEAN (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-007",
		vehicleId: "op4-007",
		tanggal: "2026-08-04",
		jenis: "V BELT REPLACE + REMATCHING + HHO (HIDROGEN CARBON CLNR)",
		biaya: 5656891,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"BALANCE 4 RODA",
			"SPOORING",
			"AC CARE PLUS",
			"HHO (HIDROGEN CARBON CLNR)",
			"REMATCHING",
			"V BELT REPLACE",
			"AC CLEANER FOAM (1 PCS)",
			"BULB 12V 21W5W (1 PCS)",
			"PAD KIT, DISC BRK FR (1 PCS)",
			"BULB 12V,5W (1 PCS)",
			"BULB 12V 21W5W (1 PCS)",
			"MVP WIPER BLADE (1 PCS)",
			"BLADE FR WIPER LH (1 PCS)",
			"BELT V-RIBBED (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)",
			"SCR GREASE ANTI SEIZE (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"WIPER FLUID CONCENTRATE (2 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-015",
		vehicleId: "op4-015",
		tanggal: "2026-08-04",
		jenis: "SERVIS BERKALA 160.000 KM + SPOORING + BALANCE 4 RODA",
		biaya: 5790041,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"AC CARE PLUS",
			"HHO (HIDROGEN CARBON CLNR)",
			"NITROGEN 4 RODA",
			"BALANCE 4 RODA",
			"SPOORING",
			"SERVIS BERKALA 160.000 KM",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"FILTER AIR (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)",
			"SCR GREASE ANTI SEIZE (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"AC CLEANER FOAM (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"RING 0 (4 PCS)",
			"INSULATOR INJECTOR VIBRATION (4 PCS)",
			"LOCK ASSY FR DOOR RH (1 ML)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-019",
		vehicleId: "op4-019",
		tanggal: "2026-08-04",
		jenis: "SPOORING + BALANCE 4 RODA + NITROGEN 4 RODA",
		biaya: 7931500,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"NITROGEN 4 RODA",
			"BALANCE 4 RODA",
			"SPOORING",
			"BRIDGESTONE DURAVIS R 624 205/70 R17 (4 PCS)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-008",
		vehicleId: "op4-008",
		tanggal: "2026-08-04",
		jenis: "ENGINE OIL",
		biaya: 3230396,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"GAS OLINE INJ CLR 182 (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"SUPER LONG LIFE C 1L (1 LITER)",
			"CONVERTER DECARBONIZE (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-001-b",
		vehicleId: "op4-001",
		tanggal: "2026-08-04",
		jenis: "FUEL FILTER ASSEMBLY + MAGNETIC CLUTCH COMPRESSOR AC + FREON",
		biaya: 6613824,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"FREON",
			"MAGNETIC CLUTCH COMPRESSOR AC",
			"FUEL FILTER ASSEMBLY",
			"ELEMENT ASSY FUEL (1 PCS)",
			"TMO ATF D-II (1 PCS)",
			"CLUTCH ASSY MAGNET (1 PCS)",
			"COMPRESOR ASSY (1 PCS)",
			"SPR LONG LIFE CLN 4L (1 PCS)",
			"CAP TANK (1 PCS)",
			"NUT HEXAGON (2 PCS)",
			"GASKET (1 PCS)",
			"BULB (4 PCS)",
			"BOLT W/WASHER (1 PCS)",
			"SILENCER RR FLOOR (1 PCS)",
			"PLUG HOLE (2 PCS)",
			"SPRING A/S FUEL FILL (1 PCS)",
			"WASHER (1 PCS)",
			"CABLE S/A BACK DOOR (1 PCS)",
			"HOSE WATER BY-PASS 4 (1 PCS)",
			"CUSHION, HOOD BUMPER (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-009",
		vehicleId: "op4-009",
		tanggal: "2026-08-04",
		jenis: "ENGINE OIL",
		biaya: 3720862,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"FILTER AIR (1 PCS)",
			"BLADE FR WIPER LH (2 PCS)",
			"BULB (1 PCS)",
			"BLADE RR WIPER (1 PCS)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"AC CLEANER FOAM (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"GASONLINE INJ CLR 182 (1 PCS)",
			"SUPER LONG LIFE C 1L (1 LITER)",
			"SILICONE SPRAY (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-014",
		vehicleId: "op4-014",
		tanggal: "2026-08-04",
		jenis: "ENGINE OIL",
		biaya: 3708396,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"BLADE FR WIPER RH 220 (1 PCS)",
			"BLADE FR WIPER RH 010 (1 PCS)",
			"BLADE RR WIPER (1 PCS)",
			"ELEMENT SA AIR FILTER (1 PCS)",
			"FILTER AIR (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"GAS OLINE INJ CLR 182 (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SILICONE SPRAY (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-013",
		vehicleId: "op4-013",
		tanggal: "2026-08-04",
		jenis: "ENGINE OIL",
		biaya: 3710862,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"MVP WIPER (1 PCS)",
			"BLADE FR WIPER RH (1 PCS)",
			"BLADE RR WIPER (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"GAS OLINE INJ CLR 182 (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"AC CLEANER FOAM (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"SUPER LONG LIFE C 1L (1 LITER)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-012",
		vehicleId: "op4-012",
		tanggal: "2026-08-04",
		jenis: "ENGINE OIL + BATTERY",
		biaya: 4610297,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"BATTERY",
			"ENGINE OIL",
			"FILTER AIR (1 PCS)",
			"BLADE FR WIPER RH (1 PCS)",
			"BLADE FR WIPER LH (1 PCS)",
			"BULB 12V,5W (2 PCS)",
			"BLADE RR WIPER (1 PCS)",
			"BATTERY MF 34B19R (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"GAS OLINE INJ CLR 182 (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)"
		]
	},
	{
		id: "svc-off-2026-08-04-op4-007-b",
		vehicleId: "op4-007",
		tanggal: "2026-08-04",
		jenis: "LOWER BALL JOINT 1 SIDE LH",
		biaya: 1179505,
		bengkel: "Auto2000 / Toyota",
		parts: ["LOWER BALL JOINT 1 SIDE LH", "JOIN A/S, LWR BALL (1 PCS)"]
	},
	{
		id: "svc-off-2026-08-04-op4-016",
		vehicleId: "op4-016",
		tanggal: "2026-08-04",
		jenis: "MAGNETIC CLUTCH AC + FREON (DOUBLE)",
		biaya: 3062046,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"FREON (DOUBLE)",
			"MAGNETIC CLUTCH AC",
			"MAGNETIC CLUTCH COMPRESSOR (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-010",
		vehicleId: "op4-010",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3230396,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"GAS OLINE INJ CLR 182 (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"SUPER LONG LIFE C 1L (1 LITER)",
			"CONVERTER DECARBONIZE (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-016",
		vehicleId: "op4-016",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3303396,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"FILTER AIR (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (4 LITER)",
			"ELEMENT SA OIL FILTER (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"GAS OLINE INJ CLR 182 (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"SUPER LONG LIFE C 1L (1 LITER)",
			"CONVERTER DECARBONIZE (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-019",
		vehicleId: "op4-019",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL + BATTERY",
		biaya: 4946483,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"BATTERY",
			"ENGINE OIL",
			"MVP WIFER BLADE (1 PCS)",
			"MVP WIPER BLADE ZZE2 (1 PCS)",
			"SUPER LONG LIFE C 1L (1 LITER)",
			"BATTERY MF (1 UNIT)",
			"TMO 5W-30 GF5 NEWF 1L (6 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"GAS OLINE INJ CLR 182 (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEANER 250 ML (1 ML)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"CARBON CLEANER FOAM DEGREASER (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-018",
		vehicleId: "op4-018",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3365532,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"ATF D-III (PSF) (1 PCS)",
			"CLAMP, HOOD SUPP ROD (1 PCS)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)",
			"TMO DASHBOARD CLEAN (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-005",
		vehicleId: "op4-005",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3867532,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"ATF D-III (PSF) (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"TMO DASHBOARD CLEAN (1 PCS)",
			"TMO DEGREASE DRESS (1 PCS)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"MVP WIFER BLADE ZZE7 (1 PCS)",
			"MVP WIPER BLADE ZZE5 (1 PCS)",
			"BATTERY TRANSMITER (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"AC CLEANER FOAM (1 PCS)",
			"SILICONE SPRAY (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-006",
		vehicleId: "op4-006",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3441532,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"ATF D-III (PSF) (1 PCS)",
			"TMO DASHBOARD CLEAN (1 PCS)",
			"TMO DEGREASE DRESS (1 PCS)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-002",
		vehicleId: "op4-002",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3233532,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)",
			"TMO DASHBOARD CLEAN (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-003",
		vehicleId: "op4-003",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 3739532,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"ATF D-III (PSF) (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"TMO DEGREASE DRESS (1 PCS)",
			"TMO DASHBOARD CLEAN (1 PCS)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"MVP WIFER BLADE ZZE7 (1 PCS)",
			"MVP WIPER BLADE ZZE5 (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"PART DEGREASER 500 ML (1 ML)",
			"SILICONE SPRAY (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-017",
		vehicleId: "op4-017",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL + FUEL FILTER",
		biaya: 4287367,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"FUEL FILTER",
			"ENGINE OIL",
			"MVP WIFER BLADE ZZE8 (1 PCS)",
			"MVP WIPER BLADE ZZE2 (1 PCS)",
			"ELEMENT FUEL FILTER (1 PCS)",
			"BULB (1 PCS)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"DIESEL INJECTOR CLNR (1 PCS)",
			"SCR CATALYTIC CHAMBER CLEAN DIESER (1 PCS)",
			"FUEL TANK WATER CLEANER (1 PCS)",
			"ENGINE DRESSING & COATING 500 ML (1 ML)",
			"AC CLEANER FOAM (1 PCS)",
			"SCR AIR INTAKE SYSTEM CLEANER DSL (1 PCS)",
			"SILICONE SPRAY (1 PCS)",
			"WIPER FLUID CONCENTRATE (1 PCS)",
			"PART DEGREASER 500 ML (1 ML)"
		]
	},
	{
		id: "svc-off-2026-07-02-op4-007",
		vehicleId: "op4-007",
		tanggal: "2026-07-02",
		jenis: "ENGINE OIL",
		biaya: 1931134,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"ELEMENT AIR REFINER (1 UNIT)",
			"TMO 15W-40 CI-4 1LTR (8 LITER)",
			"OIL FILTER 75*85 (1 PCS)",
			"GASKET (1 PCS)",
			"OIL CLEANER 325 ML (1 ML)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PCS)",
			"TMO DASHBOARD CLEAN (1 PCS)",
			"TMO GLASS CLEANER (1 PCS)",
			"TGP ENGINE FLUSH DSL (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-05-05-op4-015",
		vehicleId: "op4-015",
		tanggal: "2026-05-05",
		jenis: "SPOORING NEW M + BALANCE RODA + NITROGEN 4 RODA",
		biaya: 2936e3,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"NITROGEN 4 RODA",
			"BALANCE RODA",
			"SPOORING NEW M",
			"BRIDGESTONE ECOPIA EP300 ENLITEN 185/65 (2 UNIT)"
		]
	},
	{
		id: "svc-off-2026-05-05-op4-008",
		vehicleId: "op4-008",
		tanggal: "2026-05-05",
		jenis: "AC SUPER LIGTH + FREON (DOUBLE) + MAGNETIC CLUTCH AC",
		biaya: 3368215,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"MAGNETIC CLUTCH AC",
			"FREON (DOUBLE)",
			"AC SUPER LIGTH",
			"MAGNETIC CLUTCH COMPRESSOR (1 UNIT)",
			"REMOTE (1 UNIT)"
		]
	},
	{
		id: "svc-off-2026-05-05-op4-014",
		vehicleId: "op4-014",
		tanggal: "2026-05-05",
		jenis: "HEAVY SERVICE + COMPRESOR REPLACE + GANTI CONDENSOR",
		biaya: 19395449,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"SPOORING",
			"REAR SHOCK ABSORBER R/L",
			"LINK STABILIZER FRONT L/R",
			"STEERING RACK & PINION REPLACE",
			"GANTI CONDENSOR",
			"COMPRESOR REPLACE",
			"HEAVY SERVICE",
			"INSULATOR ENG MOU RR (1 UNIT)",
			"LINK ASSY, STEERING (1 UNIT)",
			"ABSORBER, SHOCK, RR (2 UNIT)",
			"LINK AS FR STABILIZE (2 PCS)",
			"COMPRESOR ASSY (1 UNIT)",
			"CONDENSOR ASSY (1 UNIT)",
			"HOSE,DISCHARGE (1 PCS)",
			"BUSH (2 PCS)"
		]
	},
	{
		id: "svc-off-2026-05-05-op4-007",
		vehicleId: "op4-007",
		tanggal: "2026-05-05",
		jenis: "TIMING BELT + ALTENATOR BEARING",
		biaya: 4668208,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ALTENATOR BEARING",
			"TIMING BELT",
			"PULLEY ALT W/CLUTCH (1 UNIT)",
			"BELT TIMING (1 UNIT)",
			"IDLER SA TIMING BELT (1 PCS)",
			"BATETERY (46B24LS) MF (1 PCS)"
		]
	},
	{
		id: "svc-off-2026-05-05-op4-011",
		vehicleId: "op4-011",
		tanggal: "2026-05-05",
		jenis: "SERVICE BERKALA 300.000 KM + ENGINE OH OIL LEAKS + TRANSMISSION/TRANSAXLE MTM OH",
		biaya: 24845619,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"TRANSMISSION/TRANSAXLE MTM OH",
			"ENGINE OH OIL LEAKS",
			"SERVICE BERKALA 300.000 KM",
			"ELEMENT, OIL FILTER (1 PCS)",
			"TMO 5W-30 GF5 NEWF 1L (7 PC )",
			"OIL CLEANER 325 ML (1 PC )",
			"PART DEGREASER 500 ML (2 PC)",
			"SCR GREASE ANTI SEIZE (1 PC)",
			"PROTEC LUBRICANT ENHANCEMENT (1 PC)",
			"FUEL TANK WATER CLEANER (1 PC)",
			"WIPER FLUID CONCENTRATE (1 PC)",
			"SEAL TYPE T OIL (1 PC)",
			"SEAL TYPE OIL (1 PC)",
			"RING 0 (1 PC)",
			"RADIATOR ASSY (1 PC)",
			"FAN ASSY, W/MOTOR (1 PC)",
			"SEAL PACKING (1 PC)",
			"GASKET, CYL HEAD CVR (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)",
			"TMO MTF 80W GL4 (2 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-001",
		vehicleId: "op4-001",
		tanggal: "2026-04-08",
		jenis: "TIRE 4 PCS + SPOORING + BALANCE 4 RODA",
		biaya: 0xcaf189,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"AC CARE PLUS",
			"NITROGEN 4 RODA",
			"BALANCE 4 RODA",
			"SPOORING",
			"TIRE 4 PCS",
			"BRIDGESTONE D-684 265/65 R17 FORTUNER (4 PCS)",
			"CABIN AIR FILTER (1 PC )",
			"ELEMENT ASSY FUEL F (1 PC )",
			"RUBBER WIPER BLADE (1 PC)",
			"RUBBER WIPER BLADE (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-016",
		vehicleId: "op4-016",
		tanggal: "2026-04-08",
		jenis: "SERVIS BERKALA 330.000 KM + SPOORING + BALANCE 4 RODA",
		biaya: 7944068,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ALTERNATOR REPLACE",
			"AC CARE PLUS",
			"ENGINE CLEANING",
			"BALANCE 4 RODA",
			"SPOORING",
			"SERVIS BERKALA 330.000 KM",
			"PULLEY ASSY IDLER (1 PCS)",
			"ELEMENT OIL FILTER (1 PC)",
			"BELT V-RIBBED (1 PC)",
			"OIL CLEANER 325ML (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"GASOLINE INJ CLR 182 (1 PC)",
			"SCR GREASE ANTI SEIZE (1 PC)",
			"WIPER FLUID CONCENTRATE (1 PC)",
			"TMO 5W-30 GF5 NEWF 1L (3 PC)",
			"CABIN AIR FILTER (1 PC)",
			"ALTERNATOR A/S W/REG (1 PC)",
			"ELEMENT SA OIL FILTER (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-015",
		vehicleId: "op4-015",
		tanggal: "2026-04-08",
		jenis: "CYLINDER HEAD COVER STREERING + STEERING RACK END 1 SIDE + SPOORING",
		biaya: 3013871,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"FRONT SHOCK ABSORBER ASSEMBLY ( ONE SIDE)",
			"FRONT BUSH/LINK STABILIZER",
			"SPOORING",
			"STEERING RACK END 1 SIDE",
			"CYLINDER HEAD COVER STREERING",
			"BUSH STABILIZER (2 UNIT)",
			"LINK AS FR STABILIZER (2 UNIT)",
			"END SA STEERING RACK (1 PC)",
			"GASKET CYL HEAD CVR (1 PC)",
			"CLAMP HOOD SUPP ROD (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-001-b",
		vehicleId: "op4-001",
		tanggal: "2026-04-08",
		jenis: "ADDITIONAL-SERVICES",
		biaya: 1823600,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ADDITIONAL-SERVICES",
			"TMO 15W-40 CL-4-1LTR (8 PCS)",
			"GASKET (1 PC )",
			"OIL FILTER 75 85 (1 PC )",
			"ATF D-III (PSF) (1 PC)",
			"OIL CLEANER 325 ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"SCR CATALYTIC & CHAMBER CLEAN (1 PC)",
			"WIPER FLUID (1 PC)",
			"PART DEGREASER 500 ML (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-014",
		vehicleId: "op4-014",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1712414,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO SYN 5W-30 GF5 NEWF 1L (4 PCS)",
			"GASKET (1 PC)",
			"ELEMENT SA OIL FILTER (1 PC)",
			"BLADE FR WIPER  RH (1 PC)",
			"MVP WIPER BLADE (1 PC)",
			"FILTER AIR (1 PC)",
			"OIL CLEANER 325ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"GASOLINE INJECTOR CLEANER (1 PC)",
			"SCR CATALITYC & CHAMBER CLEANER (250ML) (1 PC)",
			"ENGINE CONDITIONER (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)",
			"WIPER FLUID (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-017",
		vehicleId: "op4-017",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1845327,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 15W-40 CL-4-1LTR (8 PCS)",
			"GASKET (1 PC)",
			"OIL FILTER 75 85 (1 PC )",
			"OIL CLEANER 325ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"SCR CATALITYC & CHAMBER CLEANER DSL (1 PC)",
			"WIPER FLUID (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-012",
		vehicleId: "op4-012",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 2039880,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"BRAKE FLUID (2 PC)",
			"CYLIN KIT FRBRK (1 PCS)",
			"FILTER AIR (1 PC)",
			"TMO 5W-30 GF5 NEWF 1L (4 PC)",
			"GASKET (1 PCS)",
			"ELEMEN SA OIL FILTER (1 PC)",
			"OIL CLEANER 325ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"SCR CATALITYC & CHAMBER CLEANER (250ML) (1 PC)",
			"GAS OLINE INJ CLR 182 (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)",
			"BELT-V-RIBBERD (1 PC)",
			"WIPER FLUID (1 PC)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-010",
		vehicleId: "op4-010",
		tanggal: "2026-04-08",
		jenis: "SERVIS BERKALA + HHO (HYDROGEN CARBON CLEANER) + AC CARE PLUS",
		biaya: 4121636,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"REAR WHEEL BRAKE CYL R/L",
			"AC CARE PLUS",
			"HHO (HYDROGEN CARBON CLEANER)",
			"SERVIS BERKALA",
			"ELEMENT SA OIL FILTER (1 PC)",
			"TMO 5W-30 GF5 NEWF 1L (3 PCS)",
			"AIR ACCU (1 PC)",
			"OIL CLEANER 325ML (1 PC)",
			"PART DEGREASER 500 ML (1 PC)",
			"SCR GREASE ANTI SEIZE (1 PC)",
			"PROTEC LUBRICANT (1 PC)",
			"CYLINDER A/S WHL BRK (2 PC)",
			"BRAKE FLUID (2 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-013",
		vehicleId: "op4-013",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL + BATTERY",
		biaya: 2372315,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"BATTERY",
			"ENGINE OIL",
			"TMO 5W-30 GF5 NEWF 1L (4 PCS)",
			"GASKET (1 PC)",
			"BATTERY MF (1 UNIT)",
			"OIL CLEANER 325ML (1 PC)",
			"PROTEC LUBRICANT (1 PC)",
			"SCR CATALITYC & CHAMBER CLEANER (1 PC)",
			"GASOLINE INJECTOR CLEANER (1 PC)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PC)",
			"WIPER FLUID (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)",
			"ELEMENT SA OIL FILTER (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-009",
		vehicleId: "op4-009",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1523414,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 5W-30 GF5 NEWF 1L (4 BOTOL )",
			"GASKET (1 PC)",
			"ELEMENT SA OIL FILTER (1 PC)",
			"OIL CLEANER 325ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"GASOLINE INJECTOR CLEANER (1 PC)",
			"SCR CATALITYC & CHAMBER CLEANER (250ML) (1 PC)",
			"WIPER FLUID (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PC)",
			"SCR ANTI RAT (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-008",
		vehicleId: "op4-008",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1617414,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"TMO 5W-30 GF5 NEWF 1L (4 BOTOL )",
			"ELEMENT SA OIL FILTER (1 PC)",
			"GASKET (1 PC)",
			"BLADE FR WIPER  RH (1 PC)",
			"MVP WIPER BLADE (1 PC)",
			"OIL CLEANER 325ML (1 PC)",
			"PROTECT LUBRICANT ENCHANCEMENT (1 PC)",
			"GASOLINE INJECTOR CLEANER (1 PC)",
			"SCR CATALITYC & CHAMBER CLEANER (250ML) (1 PC)",
			"WIPER FLUID (1 PC)",
			"ENGINE CONDITIONER JET FOAM 330 GMS (1 PC)",
			"SUPER LONG LIFE C 1L (1 PC)"
		]
	},
	{
		id: "svc-off-2026-04-08-op4-018",
		vehicleId: "op4-018",
		tanggal: "2026-04-08",
		jenis: "ENGINE OIL",
		biaya: 1849600,
		bengkel: "Auto2000 / Toyota",
		parts: [
			"ENGINE OIL",
			"SCR ANTI RAT (1 PC)",
			"TMO 15W-40 CI-4 1 LTR (8 PCS)",
			"GASKET (1 PC)",
			"OIL FILTER (1 PC)",
			"OIL CLEANER (1 PC)",
			"PROTEC LUBRICANT ENCHANCEMENT (1 PC)",
			"DIESEL INJECTOR CLEANER (1 PC)",
			"SCR CATALITYC & CHAMBER CLEANER (250ML) (1 PC)",
			"WIPER FLUID (1 PC)",
			"PART DEGREASER (1 PC)"
		]
	}
];
function officialServisUsages() {
	return ROWS$1.map((r) => {
		const veh = RUP_BY_ID.get(r.vehicleId);
		const overlay = veh ? overlayFor(normalizePlat(veh.plat), r.tanggal) : [];
		const sparePartLines = overlay.length ? overlay : normalizeSpareLines(void 0, r.parts);
		return {
			id: r.id,
			vehicleId: r.vehicleId,
			tanggal: r.tanggal,
			kategoriPekerjaan: inferServiceKind(r.jenis),
			jenisServis: r.jenis,
			nomorNota: `SRV-${r.tanggal.replaceAll("-", "")}-${r.vehicleId.toUpperCase()}`,
			biaya: r.biaya,
			sparePartLines,
			spareParts: sparePartLines.map(formatPartLine),
			bengkel: r.bengkel,
			keterangan: r.parts.slice(0, 6).join(" · "),
			createdAt: `${r.tanggal}T00:00:00.000Z`,
			workflow: "posted",
			createdBy: "rekap-servis-2026"
		};
	});
}
function mergeOfficialServis(usages) {
	const official = officialServisUsages();
	const byId = new Map(usages.map((u) => [u.id, u]));
	const officialIds = new Set(official.map((u) => u.id));
	const kept = official.map((seed) => preferRevisedUsage(seed, byId.get(seed.id)));
	const rest = usages.filter((u) => !officialIds.has(u.id));
	return [...kept, ...rest];
}
/** Realisasi PKB TA 2026 — dari berkas "Realisasi pajak.xlsx" Dishub Banten. */
var OFFICIAL_PKB_PREFIX = "pkb-off-";
var PKB_REALISASI = [
	{
		plat: "A 1547",
		merk: "TOYOTA New Corolla ALTIS 1.8 V A/T",
		rangka: "MR053REH2G4102489",
		mesin: "2ZRX563366",
		pokok: 2656e3,
		sanksi: 57e3,
		jumlah: 2713e3
	},
	{
		plat: "A 85",
		merk: "HONDA C-RV A/T",
		rangka: "MHRRE1840BJ100462",
		mesin: "R20A15810840",
		pokok: 2125e3,
		sanksi: 68e3,
		jumlah: 2193e3
	},
	{
		plat: "A 5992 Z",
		merk: "KAWASAKI D'Tracker 150",
		rangka: "MH4LX150HFJP03581",
		mesin: "LX150CEPR0368",
		pokok: 318e3,
		sanksi: 21e3,
		jumlah: 339e3
	},
	{
		plat: "A 5977 Z",
		merk: "HONDA Mega Pro",
		rangka: "MH1KC61166K042501",
		mesin: "KC61E-1042488",
		pokok: 305e3,
		sanksi: 21e3,
		jumlah: 326e3
	},
	{
		plat: "A 506",
		merk: "TOYOTA Rush A/T",
		rangka: "MHFE2CK3JCK015487",
		mesin: "DCP3518",
		pokok: 1337e3,
		sanksi: 59e3,
		jumlah: 1396e3
	},
	{
		plat: "A 8114",
		merk: "TOYOTA Hilux Single",
		rangka: "MROAW12G9B0025633",
		mesin: "ITR7058016",
		pokok: 1316e3,
		sanksi: 43e3,
		jumlah: 1359e3
	},
	{
		plat: "A 951",
		merk: "TOYOTA Rush S.M/T",
		rangka: "MHFE2CJ3JBK033106",
		mesin: "DCA4434",
		pokok: 1524e3,
		sanksi: 46e3,
		jumlah: 157e4
	},
	{
		plat: "A 8686",
		merk: "NISSAN Navara",
		rangka: "MNTVCUD40Z06040",
		mesin: "YD25-4895441",
		pokok: 2424e3,
		sanksi: 0,
		jumlah: 2424e3
	},
	{
		plat: "A 8318",
		merk: "TOYOTA All New HILUX Double Cabin G M/T",
		rangka: "MROKS8CD6G1033803",
		mesin: "2KD-U878613",
		pokok: 3011e3,
		sanksi: 0,
		jumlah: 3011e3
	},
	{
		plat: "A 8192",
		merk: "HINO Mobil Crane",
		rangka: "MJEC1JG43C5067475",
		mesin: "W04DTRJ-68717",
		pokok: 2084e3,
		sanksi: 176e3,
		jumlah: 226e4
	},
	{
		plat: "A 8324",
		merk: "TOYOTA All New HILUX Double Cabin V A/T",
		rangka: "MRDHS3CD8G0690072",
		mesin: "2KD-U874944",
		pokok: 32e5,
		sanksi: 67e3,
		jumlah: 3267e3
	},
	{
		plat: "A 6143 Z",
		merk: "HONDA CB150R",
		rangka: "MH1KC8117GK105035",
		mesin: "KC81E-1104530",
		pokok: 32e4,
		sanksi: 11e3,
		jumlah: 331e3
	},
	{
		plat: "A 6144 Z",
		merk: "HONDA CB150R",
		rangka: "MH1KC8119GK103870",
		mesin: "KC81E-1103284",
		pokok: 32e4,
		sanksi: 11e3,
		jumlah: 331e3
	},
	{
		plat: "A 5990 Z",
		merk: "KAWASAKI D'Tracker 150",
		rangka: "MH4LX150HFJP04377",
		mesin: "LX150CEPR3707",
		pokok: 318e3,
		sanksi: 32e3,
		jumlah: 35e4
	},
	{
		plat: "A 5981 Z",
		merk: "KAWASAKI D'Tracker 150",
		rangka: "MH4LX150HFJP04058",
		mesin: "LX150CEPR1865",
		pokok: 318e3,
		sanksi: 32e3,
		jumlah: 35e4
	},
	{
		plat: "A 5982 Z",
		merk: "KAWASAKI D'Tracker 150",
		rangka: "MH4LX150HFJP04069",
		mesin: "LX150CEPR2141",
		pokok: 318e3,
		sanksi: 32e3,
		jumlah: 35e4
	},
	{
		plat: "A 5984 Z",
		merk: "KAWASAKI D'Tracker 150",
		rangka: "MH4LX150HFJP03581",
		mesin: "LX150CEPR0368",
		pokok: 318e3,
		sanksi: 32e3,
		jumlah: 35e4
	},
	{
		plat: "A 1563",
		merk: "TOYOTA All New Fortuner 4X2 2.4 G M/T",
		rangka: "MHFJB8GSXG1500115",
		mesin: "2GD 4070868",
		pokok: 2752e3,
		sanksi: 81e3,
		jumlah: 2833e3
	},
	{
		plat: "A 1565",
		merk: "TOYOTA / Avanza Veloz A/T",
		rangka: "MHKM5FB4JGK006598",
		mesin: "2NRF547453",
		pokok: 1733e3,
		sanksi: 48e3,
		jumlah: 1781e3
	},
	{
		plat: "A 8388",
		merk: "HINO Light Truck Sky Life",
		rangka: "MJEACA4F4S5003719",
		mesin: "N04CWVJ17365",
		pokok: 2138e3,
		sanksi: 6e4,
		jumlah: 2198e3
	},
	{
		plat: "A 8382",
		merk: "HINO LIGHT TRUCK Dalmas",
		rangka: "MJEC1JG43J5-163637",
		mesin: "W04DTRR-54108",
		pokok: 3088e3,
		sanksi: 0,
		jumlah: 3088e3
	}
].map((r) => ({
	...r,
	plat: normalizePlat(r.plat)
}));
var PKB_REALISASI_BY_PLAT = new Map(PKB_REALISASI.map((r) => [r.plat, r]));
function pkbRowForPlat(plat) {
	return PKB_REALISASI_BY_PLAT.get(normalizePlat(plat));
}
function vehicleForPkbPlat(plat, extra) {
	const n = normalizePlat(plat);
	const rup = RUP_BY_PLAT.get(n);
	if (rup) return rup;
	return extra?.find((v) => normalizePlat(v.plat) === n);
}
function officialPkbUsages(year = getAnggaranYear(), extraVehicles) {
	const out = [];
	for (const r of PKB_REALISASI) {
		const veh = vehicleForPkbPlat(r.plat, extraVehicles);
		if (!veh) continue;
		const tanggal = `${year}-03-15`;
		out.push({
			id: `${OFFICIAL_PKB_PREFIX}${year}-${veh.id}`,
			vehicleId: veh.id,
			tanggal,
			kategoriPekerjaan: "pajak",
			jenisServis: "PKB / Pajak tahunan",
			nomorNota: `PKB-${year}-${veh.id.toUpperCase()}`,
			biaya: r.pokok,
			spareParts: [],
			sparePartLines: [{
				name: "PKB pokok (memotong pagu)",
				qty: 1,
				satuan: "thn",
				hargaSatuan: r.pokok,
				jumlah: r.pokok
			}, ...r.sanksi > 0 ? [{
				name: "Denda / sanksi (tidak memotong pagu)",
				qty: 1,
				satuan: "thn",
				hargaSatuan: r.sanksi,
				jumlah: r.sanksi
			}] : []],
			bengkel: "Samsat / Bapenda",
			keterangan: r.sanksi > 0 ? `Sudah bayar PKB ${year} · pokok ${r.pokok} · denda ${r.sanksi} (denda tidak memotong pagu)` : `Sudah bayar PKB ${year} · pokok ${r.pokok} · tanpa denda`,
			createdAt: `${tanggal}T00:00:00.000Z`,
			workflow: "posted",
			createdBy: "realisasi-pajak-2026"
		});
	}
	return out;
}
var PKB_REALISASI_TOTAL = PKB_REALISASI.reduce((s, r) => s + r.jumlah, 0);
var PKB_REALISASI_POKOK = PKB_REALISASI.reduce((s, r) => s + r.pokok, 0);
var PKB_REALISASI_SANKSI = PKB_REALISASI.reduce((s, r) => s + r.sanksi, 0);
function pkbUnmatched(vehicles) {
	const plats = new Set(vehicles.map((v) => normalizePlat(v.plat)));
	return PKB_REALISASI.filter((r) => !plats.has(r.plat));
}
function mergeOfficialPkb(usages, extraVehicles) {
	const official = officialPkbUsages(getAnggaranYear(), extraVehicles);
	const byId = new Map(usages.map((u) => [u.id, u]));
	const officialIds = new Set(official.map((u) => u.id));
	const vehIds = new Set(official.map((u) => u.vehicleId));
	const kept = official.map((seed) => preferRevisedUsage(seed, byId.get(seed.id)));
	const rest = usages.filter((u) => {
		if (officialIds.has(u.id) || String(u.id).startsWith("pkb-off-")) return false;
		const nota = String(u.nomorNota ?? "");
		if (vehIds.has(u.vehicleId) && nota.startsWith("PKB-")) return false;
		return true;
	});
	return [...kept, ...rest];
}
function applyPkbRealisasiToVehicle(v, year = getAnggaranYear()) {
	if (!pkbRowForPlat(v.plat)) return v;
	const lunas = new Set(v.pajakLunasTahun ?? []);
	lunas.add(year);
	return {
		...v,
		pajakLunasTahun: [...lunas]
	};
}
var STORAGE_KEY = "fleet-monitor-dishub-banten-v10";
var LEGACY_KEYS = [
	"fleet-monitor-dishub-banten-2026",
	"fleet-monitor-dishub-banten-v5",
	"fleet-monitor-dishub-banten-v6",
	"fleet-monitor-dishub-banten-v7",
	"fleet-monitor-dishub-banten-v8"
];
var SEED_GROUP_ANGGARAN = groupAnggaranFromVehicles(SEED_VEHICLES);
var SEED_UNIT_ANGGARAN = inferUnitAnggaran(SEED_VEHICLES);
/** Snapshot terakhir yang sudah di-rehydrate — jangan ditimpa seed */
var lastGood = null;
var allowPersistWrite = false;
/** Selalu sisipkan rekap BBM + servis resmi (tidak menimpa input user, hormati hapus). */
function ensureOfficialUsages(usages, deletedUsageIds, deletedVehicleIds, vehicles) {
	const delU = deletedUsageIds instanceof Set ? deletedUsageIds : new Set(deletedUsageIds ?? []);
	const delV = deletedVehicleIds instanceof Set ? deletedVehicleIds : new Set(deletedVehicleIds ?? []);
	return mergeOfficialPkb(mergeOfficialServis(mergeOfficialBbm((usages ?? []).filter((u) => !delU.has(u.id) && !delV.has(u.vehicleId) && !isDummyUsage(u)).map(normalizeUsage))), vehicles).filter((u) => !delU.has(u.id) && !delV.has(u.vehicleId));
}
function uid(prefix) {
	return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
function uniq(ids) {
	return [...new Set(ids.filter((id) => typeof id === "string" && id.length > 0))];
}
function nowIso() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
function recordStamp(row) {
	return row.updatedAt || row.createdAt || "";
}
function pickNewerRecord(a, b) {
	if (recordStamp(b) > recordStamp(a)) return b;
	return a;
}
function normalizeUsage(u) {
	const sparePartLines = normalizeSpareLines(u.sparePartLines, u.spareParts);
	return {
		...u,
		sparePartLines,
		spareParts: sparePartLines.length ? sparePartLines.map(formatPartLine) : Array.isArray(u.spareParts) ? u.spareParts : [],
		bengkel: u.bengkel ?? "",
		kategoriPekerjaan: u.kategoriPekerjaan ?? inferServiceKind(u.jenisServis ?? ""),
		literBbm: typeof u.literBbm === "number" ? u.literBbm : void 0,
		workflow: u.workflow ?? "posted",
		attachments: Array.isArray(u.attachments) ? u.attachments : [],
		createdBy: u.createdBy,
		revisedBy: u.revisedBy,
		revisedAt: u.revisedAt
	};
}
function normalizeFinanceBatch(b) {
	if (!b || typeof b.id !== "string" || !b.id) return null;
	const status = b.status === "diajukan" || b.status === "selesai" || b.status === "draft" ? b.status : "draft";
	return {
		id: b.id,
		nomor: String(b.nomor ?? "").trim() || b.id,
		tanggal: String(b.tanggal ?? "").slice(0, 10),
		perihal: String(b.perihal ?? "").trim(),
		keterangan: String(b.keterangan ?? ""),
		usageIds: uniq(Array.isArray(b.usageIds) ? b.usageIds.map(String) : []),
		diajukanOleh: String(b.diajukanOleh ?? ""),
		status,
		createdAt: b.createdAt || nowIso(),
		updatedAt: b.updatedAt
	};
}
function normalizeVehicle(v) {
	const rek = officialRekening(v.kategori);
	const base = ensureVehicleDueDates({
		...v,
		merk: v.merk ?? "",
		jenis: v.jenis ?? "",
		plat: v.plat ?? "",
		pemegang: v.pemegang?.trim() ? v.pemegang : pemegangForPlat(v.plat) || "",
		kategori: v.kategori,
		kodeRekening: rek.kodeRekening,
		kodeSubKegiatan: rek.kodeSubKegiatan,
		anggaran: typeof v.anggaran === "number" ? v.anggaran : 0,
		paguBbm: typeof v.paguBbm === "number" ? v.paguBbm : 0,
		paguPkb: typeof v.paguPkb === "number" ? v.paguPkb : 0,
		paguPemeliharaan: typeof v.paguPemeliharaan === "number" ? v.paguPemeliharaan : 0,
		bbmHargaPerLiter: typeof v.bbmHargaPerLiter === "number" ? v.bbmHargaPerLiter : 0,
		bbmLiterPerBulan: typeof v.bbmLiterPerBulan === "number" ? v.bbmLiterPerBulan : 0,
		bbmVolumeBulan: typeof v.bbmVolumeBulan === "number" ? v.bbmVolumeBulan : 0
	});
	return syncPaguUnit(!base.paguBbm && !base.paguPkb && !base.paguPemeliharaan ? applyRupPagu(base) : base);
}
function isUserData(state) {
	if (!state) return false;
	if (Array.isArray(state.vehicles) && state.vehicles.length > 0) return true;
	if (Array.isArray(state.deletedVehicleIds) && state.deletedVehicleIds.length > 0) return true;
	if (Array.isArray(state.deletedVehiclePlats) && state.deletedVehiclePlats.length > 0) return true;
	if (Array.isArray(state.deletedUsageIds) && state.deletedUsageIds.length > 0) return true;
	if (typeof state.lastChangedAt === "string" && state.lastChangedAt.length > 0) return true;
	if (Array.isArray(state.usages) && state.usages.length > 0) return true;
	return false;
}
/** Pertahankan SEMUA unit user/excel. Buang hanya tax-*, plat hapus RUP, dan yang di tombstone. */
function keepVehicle(v, deleted) {
	if (!v || typeof v.id !== "string" || !v.id) return false;
	if (v.id.startsWith("tax-")) return false;
	const plat = normalizePlat(v.plat ?? "");
	if (DELETE_PLATS.has(plat)) return false;
	if (deleted) {
		if (deleted.has(v.id) || plat && deleted.has(plat)) return false;
	}
	return true;
}
function deletedVehicleSet(p) {
	const ids = p?.deletedVehicleIds ?? [];
	const plats = p?.deletedVehiclePlats ?? [];
	return /* @__PURE__ */ new Set([...ids, ...plats.map((x) => normalizePlat(x))]);
}
function withMissingSeed(vehicles, deleted) {
	const byPlat = new Map(vehicles.map((veh) => [normalizePlat(veh.plat), veh]));
	const usedIds = new Set(vehicles.map((veh) => veh.id));
	for (const seed of SEED_VEHICLES) {
		const k = normalizePlat(seed.plat);
		if (DELETE_PLATS.has(k)) continue;
		if (deleted.has(seed.id) || deleted.has(k)) continue;
		if (byPlat.has(k)) continue;
		if (usedIds.has(seed.id)) continue;
		byPlat.set(k, seed);
		usedIds.add(seed.id);
	}
	return [...byPlat.values()];
}
/** Satu id = satu unit. Kalau plat diubah, jangan dobel dengan seed yang sama. */
function uniqVehiclesById(list) {
	const map = /* @__PURE__ */ new Map();
	for (const v of list) {
		const prev = map.get(v.id);
		if (!prev) {
			map.set(v.id, v);
			continue;
		}
		const seed = RUP_BY_ID.get(v.id);
		const prevSeed = seed && normalizePlat(prev.plat) === normalizePlat(seed.plat);
		const nextSeed = seed && normalizePlat(v.plat) === normalizePlat(seed.plat);
		if (prevSeed && !nextSeed) {
			map.set(v.id, v);
			continue;
		}
		if (!prevSeed && nextSeed) continue;
		map.set(v.id, pickNewerRecord(prev, v));
	}
	return [...map.values()];
}
function applyRupToFleet(p) {
	const vehicles = p.vehicles.map(applyRupPagu).map(normalizeVehicle);
	const groupAnggaran = groupAnggaranFromVehicles(vehicles);
	return {
		...p,
		vehicles,
		groupAnggaran,
		unitAnggaran: inferUnitAnggaran(vehicles),
		totalAnggaran: sumGroupAnggaran(groupAnggaran)
	};
}
function sanitizePersisted(p) {
	const deletedVehicleIds = uniq(p.deletedVehicleIds ?? []);
	const deletedVehiclePlats = uniq((p.deletedVehiclePlats ?? []).map((x) => normalizePlat(x)));
	const qaUsageIds = (p.usages ?? []).filter((u) => u && /^ND-2026-QA/i.test(u.nomorNota ?? "")).map((u) => u.id);
	const deletedUsageIds = uniq([...p.deletedUsageIds ?? [], ...qaUsageIds]);
	const deleted = deletedVehicleSet({
		deletedVehicleIds,
		deletedVehiclePlats
	});
	const kept = (p.vehicles ?? []).filter((v) => keepVehicle(v, deleted)).map(normalizeVehicle);
	const hadPersist = isUserData(p);
	const rawVehicles = uniqVehiclesById(hadPersist ? withMissingSeed(kept, deleted) : withMissingSeed([], deleted));
	const keep = new Set(rawVehicles.map((veh) => veh.id));
	const usages = (p.usages ?? []).filter((u) => keep.has(u.vehicleId) && !deletedUsageIds.includes(u.id) && !isDummyUsage(u)).map(normalizeUsage);
	const subsidies = (p.subsidies ?? []).map(normalizeSubsidy).filter((s) => Boolean(s)).filter((s) => keep.has(s.fromVehicleId) && keep.has(s.toVehicleId));
	const vehicles = rawVehicles.length > 0 ? applyOfficialPemegang(rawVehicles.map(normalizeVehicle)).map((v) => applyPkbRealisasiToVehicle(v)) : hadPersist ? [] : applyOfficialPemegang(SEED_VEHICLES.map(normalizeVehicle)).map((v) => applyPkbRealisasiToVehicle(v));
	const groupAnggaran = groupAnggaranFromVehicles(vehicles);
	const unitAnggaran = normalizeGroupAnggaran(p.unitAnggaran, inferUnitAnggaran(vehicles));
	const bbmHarga = normalizeBbmHarga(p.bbmHarga);
	const deletedFinanceBatchIds = uniq(p.deletedFinanceBatchIds ?? []);
	const delB = new Set(deletedFinanceBatchIds);
	const financeBatches = (p.financeBatches ?? []).map(normalizeFinanceBatch).filter((b) => b != null && !delB.has(b.id));
	return {
		vehicles,
		usages,
		subsidies,
		groupAnggaran,
		unitAnggaran,
		bbmHarga,
		lastChangedAt: typeof p.lastChangedAt === "string" ? p.lastChangedAt : "",
		deletedVehicleIds,
		deletedVehiclePlats,
		deletedUsageIds,
		financeBatches,
		deletedFinanceBatchIds,
		totalAnggaran: sumGroupAnggaran(groupAnggaran)
	};
}
function createDualStorage() {
	const memory = /* @__PURE__ */ new Map();
	async function read(name) {
		if (typeof window === "undefined") return memory.get(name) ?? null;
		let fromLs = lsGet(name);
		if (!fromLs) for (const legacy of LEGACY_KEYS) {
			const old = lsGet(legacy);
			if (old) {
				fromLs = old;
				break;
			}
		}
		let fromIdb = await idbGet(name);
		if (!fromIdb) for (const legacy of LEGACY_KEYS) {
			const old = await idbGet(legacy);
			if (old) {
				fromIdb = old;
				break;
			}
		}
		const best = pickNewerPersistedRaw(fromLs, fromIdb) ?? memory.get(name) ?? null;
		if (best && best !== fromLs) lsSet(name, best);
		return best;
	}
	return {
		getItem: async (name) => read(name),
		setItem: async (name, value) => {
			memory.set(name, value);
			if (typeof window === "undefined") return;
			await chainPersistWrite(async () => {
				const lsOk = lsSet(name, value);
				let idbOk = false;
				try {
					await idbSet(name, value);
					idbOk = true;
				} catch {}
				const ok = lsOk || idbOk;
				notifyPersistOk(ok);
				if (!ok) console.warn("[fleet-store] gagal menulis localStorage dan IndexedDB");
				return ok;
			});
		},
		removeItem: async (name) => {
			memory.delete(name);
			if (typeof window === "undefined") return;
			lsDel(name);
			await idbDel(name);
		}
	};
}
var useFleetStore = create()(persist((set) => ({
	vehicles: applyOfficialPemegang(SEED_VEHICLES.map(normalizeVehicle)).map(applyPkbRealisasiToVehicle),
	usages: [
		...officialBbmUsages(),
		...officialServisUsages(),
		...officialPkbUsages()
	],
	totalAnggaran: SEED_TOTAL_ANGGARAN,
	groupAnggaran: SEED_GROUP_ANGGARAN,
	unitAnggaran: SEED_UNIT_ANGGARAN,
	bbmHarga: { ...DEFAULT_BBM_HARGA },
	subsidies: [],
	lastChangedAt: "",
	hydrated: false,
	persistOk: true,
	deletedVehicleIds: [],
	deletedVehiclePlats: [],
	deletedUsageIds: [],
	financeBatches: [],
	deletedFinanceBatchIds: [],
	setHydrated: (v) => set({ hydrated: v }),
	setTotalAnggaran: (n) => set((s) => {
		return {
			totalAnggaran: Math.max(0, n),
			groupAnggaran: s.groupAnggaran
		};
	}),
	setGroupAnggaran: (k, n) => set((s) => {
		const groupAnggaran = {
			...s.groupAnggaran,
			[k]: Math.max(0, n)
		};
		return {
			groupAnggaran,
			totalAnggaran: sumGroupAnggaran(groupAnggaran)
		};
	}),
	setAllGroupAnggaran: (g) => {
		const groupAnggaran = normalizeGroupAnggaran(g, SEED_GROUP_ANGGARAN);
		set({
			groupAnggaran,
			totalAnggaran: sumGroupAnggaran(groupAnggaran)
		});
	},
	applyUnitAnggaran: (units) => set((s) => {
		const unitAnggaran = normalizeGroupAnggaran(units, s.unitAnggaran);
		const vehicles = s.vehicles.map((v) => normalizeVehicle({
			...v,
			paguPemeliharaan: unitAnggaran[v.kategori] || v.paguPemeliharaan
		}));
		const groupAnggaran = groupAnggaranFromVehicles(vehicles);
		return {
			vehicles,
			unitAnggaran,
			groupAnggaran,
			totalAnggaran: sumGroupAnggaran(groupAnggaran)
		};
	}),
	setBbmHarga: (harga, applyToUnits = true) => set((s) => {
		const bbmHarga = normalizeBbmHarga(harga);
		if (!applyToUnits) return { bbmHarga };
		const vehicles = s.vehicles.map((v) => normalizeVehicle(applyHargaBbm(v, bbmHarga)));
		const groupAnggaran = groupAnggaranFromVehicles(vehicles);
		return {
			bbmHarga,
			vehicles,
			groupAnggaran,
			totalAnggaran: sumGroupAnggaran(groupAnggaran)
		};
	}),
	addVehicle: (data) => {
		const id = uid("veh");
		const createdAt = nowIso();
		const plat = normalizePlat(data.plat);
		set((s) => {
			const vehicles = [...s.vehicles, normalizeVehicle({
				...data,
				paguPemeliharaan: data.paguPemeliharaan > 0 ? data.paguPemeliharaan : s.unitAnggaran[data.kategori] || 0,
				id,
				createdAt,
				updatedAt: createdAt
			})];
			const groupAnggaran = groupAnggaranFromVehicles(vehicles);
			return {
				vehicles,
				groupAnggaran,
				totalAnggaran: sumGroupAnggaran(groupAnggaran),
				deletedVehicleIds: s.deletedVehicleIds.filter((x) => x !== id),
				deletedVehiclePlats: s.deletedVehiclePlats.filter((x) => x !== plat)
			};
		});
		return id;
	},
	updateVehicle: (id, patch) => set((s) => {
		const vehicles = s.vehicles.map((v) => {
			if (v.id !== id) return v;
			return normalizeVehicle({
				...v,
				...patch,
				updatedAt: nowIso()
			});
		});
		const groupAnggaran = groupAnggaranFromVehicles(vehicles);
		return {
			vehicles,
			groupAnggaran,
			totalAnggaran: sumGroupAnggaran(groupAnggaran)
		};
	}),
	deleteVehicle: (id) => set((s) => {
		const plat = normalizePlat(s.vehicles.find((v) => v.id === id)?.plat ?? "");
		const dropUsages = s.usages.filter((u) => u.vehicleId === id);
		const vehicles = s.vehicles.filter((v) => v.id !== id);
		const groupAnggaran = groupAnggaranFromVehicles(vehicles);
		return {
			vehicles,
			usages: s.usages.filter((u) => u.vehicleId !== id),
			groupAnggaran,
			totalAnggaran: sumGroupAnggaran(groupAnggaran),
			deletedVehicleIds: uniq([...s.deletedVehicleIds, id]),
			deletedVehiclePlats: plat ? uniq([...s.deletedVehiclePlats, plat]) : s.deletedVehiclePlats,
			deletedUsageIds: uniq([...s.deletedUsageIds, ...dropUsages.map((u) => u.id)])
		};
	}),
	addUsage: (data) => {
		const id = uid("use");
		const createdAt = nowIso();
		set((s) => ({
			usages: [normalizeUsage({
				...data,
				spareParts: data.spareParts ?? [],
				bengkel: data.bengkel ?? "",
				kategoriPekerjaan: data.kategoriPekerjaan ?? inferServiceKind(data.jenisServis),
				literBbm: data.literBbm,
				id,
				createdAt,
				updatedAt: createdAt
			}), ...s.usages],
			deletedUsageIds: s.deletedUsageIds.filter((x) => x !== id)
		}));
		return id;
	},
	updateUsage: (id, patch) => set((s) => ({ usages: s.usages.map((u) => u.id === id ? normalizeUsage({
		...u,
		...patch,
		updatedAt: nowIso()
	}) : u) })),
	deleteUsage: (id) => set((s) => ({
		usages: s.usages.filter((u) => u.id !== id),
		deletedUsageIds: uniq([...s.deletedUsageIds, id])
	})),
	setPajakPaid: (id, paid) => set((s) => ({ vehicles: s.vehicles.map((v) => {
		if (v.id !== id) return v;
		const patch = paid ? markPajakPaid(v) : markPajakUnpaid(v);
		return normalizeVehicle({
			...v,
			...patch
		});
	}) })),
	setStnkPaid: (id, paid) => set((s) => ({ vehicles: s.vehicles.map((v) => {
		if (v.id !== id) return v;
		const patch = paid ? markStnkPaid(v) : markStnkUnpaid(v);
		return normalizeVehicle({
			...v,
			...patch
		});
	}) })),
	recordPkbPayment: (id, data) => set((s) => {
		const year = Number(data.tanggal.slice(0, 4)) || getAnggaranYear();
		const nota = pkbNotaKey(data.kind, id, year);
		const existing = s.usages.find((u) => u.nomorNota === nota);
		const row = normalizeUsage({
			id: existing?.id ?? uid("use"),
			vehicleId: id,
			tanggal: data.tanggal,
			kategoriPekerjaan: "pajak",
			jenisServis: pkbJenisServis(data.kind),
			nomorNota: nota,
			biaya: data.biaya,
			spareParts: [],
			bengkel: "Samsat / Bapenda",
			keterangan: data.kind === "pkb" ? `Pembayaran PKB TA ${year}` : `Biaya ganti STNK 5 tahunan TA ${year}`,
			createdAt: existing?.createdAt ?? (/* @__PURE__ */ new Date()).toISOString()
		});
		return {
			usages: existing ? s.usages.map((u) => u.id === existing.id ? row : u) : [row, ...s.usages],
			vehicles: s.vehicles.map((v) => {
				if (v.id !== id) return v;
				const patch = data.kind === "pkb" ? markPajakPaid(v) : markStnkPaid(v);
				return normalizeVehicle({
					...v,
					...patch
				});
			})
		};
	}),
	undoPkbPayment: (id, kind) => set((s) => {
		const nota = pkbNotaKey(kind, id, getAnggaranYear());
		return {
			usages: s.usages.filter((u) => u.nomorNota !== nota),
			vehicles: s.vehicles.map((v) => {
				if (v.id !== id) return v;
				const patch = kind === "pkb" ? markPajakUnpaid(v) : markStnkUnpaid(v);
				return normalizeVehicle({
					...v,
					...patch
				});
			})
		};
	}),
	transferSubsidy: (data) => {
		const nominal = Math.round(Number(data.nominal) || 0);
		if (nominal <= 0) return {
			ok: false,
			error: "Nominal harus lebih dari 0"
		};
		if (!data.fromVehicleId || !data.toVehicleId) return {
			ok: false,
			error: "Pilih unit sumber dan tujuan"
		};
		if (data.fromVehicleId === data.toVehicleId) return {
			ok: false,
			error: "Unit sumber dan tujuan harus berbeda"
		};
		const state = useFleetStore.getState();
		const from = state.vehicles.find((v) => v.id === data.fromVehicleId);
		const to = state.vehicles.find((v) => v.id === data.toVehicleId);
		if (!from || !to) return {
			ok: false,
			error: "Kendaraan tidak ditemukan"
		};
		const fromStats = getVehicleStats(from, state.usages);
		const field = paguField(data.komponen);
		if ((data.komponen === "bbm" ? fromStats.sisaBbm : data.komponen === "pkb" ? fromStats.sisaPkb : fromStats.sisaPemeliharaan) < nominal) return {
			ok: false,
			error: "Sisa pagu unit sumber tidak mencukupi"
		};
		if ((from[field] || 0) < nominal) return {
			ok: false,
			error: "Pagu komponen sumber tidak mencukupi"
		};
		const id = uid("sub");
		const row = {
			id,
			fromVehicleId: data.fromVehicleId,
			toVehicleId: data.toVehicleId,
			komponen: data.komponen,
			nominal,
			tanggal: data.tanggal || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			alasan: (data.alasan ?? "").trim(),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		set((s) => {
			const vehicles = s.vehicles.map((v) => {
				if (v.id === data.fromVehicleId) return syncPaguUnit({
					...v,
					[field]: Math.max(0, (v[field] || 0) - nominal)
				});
				if (v.id === data.toVehicleId) return syncPaguUnit({
					...v,
					[field]: (v[field] || 0) + nominal
				});
				return v;
			});
			const groupAnggaran = groupAnggaranFromVehicles(vehicles);
			return {
				subsidies: [...s.subsidies ?? [], row],
				vehicles,
				groupAnggaran,
				totalAnggaran: sumGroupAnggaran(groupAnggaran)
			};
		});
		return {
			ok: true,
			id
		};
	},
	undoSubsidy: (id) => set((s) => {
		const row = (s.subsidies ?? []).find((x) => x.id === id);
		if (!row) return s;
		const field = paguField(row.komponen);
		const vehicles = s.vehicles.map((v) => {
			if (v.id === row.fromVehicleId) return syncPaguUnit({
				...v,
				[field]: (v[field] || 0) + row.nominal
			});
			if (v.id === row.toVehicleId) return syncPaguUnit({
				...v,
				[field]: Math.max(0, (v[field] || 0) - row.nominal)
			});
			return v;
		});
		const groupAnggaran = groupAnggaranFromVehicles(vehicles);
		return {
			subsidies: (s.subsidies ?? []).filter((x) => x.id !== id),
			vehicles,
			groupAnggaran,
			totalAnggaran: sumGroupAnggaran(groupAnggaran)
		};
	}),
	addFinanceBatch: (data) => {
		const id = uid("inv");
		const createdAt = nowIso();
		const row = normalizeFinanceBatch({
			...data,
			id,
			createdAt,
			updatedAt: createdAt
		});
		if (!row) return id;
		set((s) => ({
			financeBatches: [row, ...s.financeBatches ?? []],
			deletedFinanceBatchIds: (s.deletedFinanceBatchIds ?? []).filter((x) => x !== id)
		}));
		return id;
	},
	updateFinanceBatch: (id, patch) => set((s) => ({ financeBatches: (s.financeBatches ?? []).map((b) => {
		if (b.id !== id) return b;
		return normalizeFinanceBatch({
			...b,
			...patch,
			id: b.id,
			createdAt: b.createdAt,
			updatedAt: nowIso()
		}) ?? b;
	}) })),
	deleteFinanceBatch: (id) => set((s) => ({
		financeBatches: (s.financeBatches ?? []).filter((b) => b.id !== id),
		deletedFinanceBatchIds: uniq([...s.deletedFinanceBatchIds ?? [], id])
	})),
	restoreFromBackup: (data) => {
		const cleaned = sanitizePersisted({
			vehicles: data.vehicles,
			usages: data.usages,
			totalAnggaran: data.totalAnggaran,
			groupAnggaran: data.groupAnggaran,
			unitAnggaran: data.unitAnggaran,
			subsidies: data.subsidies,
			lastChangedAt: data.lastChangedAt,
			deletedVehicleIds: data.deletedVehicleIds,
			deletedVehiclePlats: data.deletedVehiclePlats,
			deletedUsageIds: data.deletedUsageIds,
			financeBatches: data.financeBatches,
			deletedFinanceBatchIds: data.deletedFinanceBatchIds
		});
		set({
			...cleaned,
			usages: ensureOfficialUsages(cleaned.usages, cleaned.deletedUsageIds, cleaned.deletedVehicleIds, cleaned.vehicles),
			persistOk: true,
			lastChangedAt: data.lastChangedAt || cleaned.lastChangedAt || nowIso()
		});
	},
	resetData: () => set({
		vehicles: applyOfficialPemegang(SEED_VEHICLES.map(normalizeVehicle)).map(applyPkbRealisasiToVehicle),
		usages: [
			...officialBbmUsages(),
			...officialServisUsages(),
			...officialPkbUsages()
		],
		totalAnggaran: SEED_TOTAL_ANGGARAN,
		groupAnggaran: SEED_GROUP_ANGGARAN,
		unitAnggaran: SEED_UNIT_ANGGARAN,
		bbmHarga: { ...DEFAULT_BBM_HARGA },
		subsidies: [],
		deletedVehicleIds: [],
		deletedVehiclePlats: [],
		deletedUsageIds: [],
		financeBatches: [],
		deletedFinanceBatchIds: [],
		lastChangedAt: nowIso()
	}),
	clearAllUsages: () => set((s) => ({
		usages: [],
		subsidies: [],
		deletedUsageIds: uniq([...s.deletedUsageIds, ...s.usages.map((u) => u.id)]),
		lastChangedAt: nowIso()
	}))
}), {
	name: STORAGE_KEY,
	version: 25,
	skipHydration: true,
	storage: createJSONStorage(() => createDualStorage()),
	partialize: (s) => {
		const next = {
			vehicles: s.vehicles,
			usages: s.usages,
			totalAnggaran: s.totalAnggaran,
			groupAnggaran: s.groupAnggaran,
			unitAnggaran: s.unitAnggaran,
			bbmHarga: s.bbmHarga,
			subsidies: s.subsidies,
			lastChangedAt: s.lastChangedAt,
			deletedVehicleIds: s.deletedVehicleIds,
			deletedVehiclePlats: s.deletedVehiclePlats,
			deletedUsageIds: s.deletedUsageIds,
			financeBatches: s.financeBatches ?? [],
			deletedFinanceBatchIds: s.deletedFinanceBatchIds ?? []
		};
		if (!allowPersistWrite || !s.hydrated) return lastGood ?? next;
		lastGood = next;
		return next;
	},
	migrate: (persisted, fromVersion) => {
		const p = persisted ?? {};
		if (!isUserData(p)) return {
			vehicles: applyOfficialPemegang(SEED_VEHICLES.map(normalizeVehicle)).map(applyPkbRealisasiToVehicle),
			usages: [
				...officialBbmUsages(),
				...officialServisUsages(),
				...officialPkbUsages()
			],
			totalAnggaran: SEED_TOTAL_ANGGARAN,
			groupAnggaran: SEED_GROUP_ANGGARAN,
			unitAnggaran: SEED_UNIT_ANGGARAN,
			bbmHarga: { ...DEFAULT_BBM_HARGA },
			subsidies: [],
			deletedVehicleIds: [],
			deletedVehiclePlats: [],
			deletedUsageIds: [],
			financeBatches: [],
			deletedFinanceBatchIds: [],
			lastChangedAt: ""
		};
		const cleaned = sanitizePersisted(p);
		if (fromVersion < 10) return {
			...applyRupToFleet(cleaned),
			vehicles: applyOfficialPemegang(applyRupToFleet(cleaned).vehicles),
			usages: [
				...officialBbmUsages(),
				...officialServisUsages(),
				...officialPkbUsages()
			],
			subsidies: [],
			deletedVehicleIds: cleaned.deletedVehicleIds,
			deletedVehiclePlats: cleaned.deletedVehiclePlats,
			deletedUsageIds: cleaned.deletedUsageIds,
			lastChangedAt: ""
		};
		if (fromVersion < 23) {
			const base = cleaned.usages.filter((u) => !isDummyUsage(u));
			return {
				...cleaned,
				vehicles: applyOfficialPemegang(cleaned.vehicles).map((v) => applyPkbRealisasiToVehicle(v)),
				subsidies: cleaned.subsidies ?? [],
				usages: ensureOfficialUsages(base, cleaned.deletedUsageIds, cleaned.deletedVehicleIds, cleaned.vehicles),
				deletedVehicleIds: cleaned.deletedVehicleIds,
				deletedVehiclePlats: cleaned.deletedVehiclePlats,
				deletedUsageIds: cleaned.deletedUsageIds,
				lastChangedAt: cleaned.lastChangedAt || ""
			};
		}
		if (fromVersion < 24) {
			const vehicles = applyOfficialPemegang(cleaned.vehicles).map((v) => applyPkbRealisasiToVehicle(v));
			const groupAnggaran = groupAnggaranFromVehicles(vehicles);
			return {
				...cleaned,
				vehicles,
				groupAnggaran,
				totalAnggaran: sumGroupAnggaran(groupAnggaran)
			};
		}
		return {
			...cleaned,
			vehicles: applyOfficialPemegang(cleaned.vehicles)
		};
	},
	merge: (persisted, current) => {
		const p = persisted ?? {};
		if (!isUserData(p)) return {
			...current,
			hydrated: false
		};
		const cleaned = sanitizePersisted(p);
		lastGood = cleaned;
		return {
			...current,
			...cleaned,
			hydrated: false
		};
	},
	onRehydrateStorage: () => (_state, error) => {
		if (error) console.warn("[fleet-store] rehydrate error", error);
		allowPersistWrite = true;
		Promise.resolve().then(() => {
			const current = useFleetStore.getState();
			const cleaned = sanitizePersisted({
				vehicles: current.vehicles,
				usages: current.usages,
				totalAnggaran: current.totalAnggaran,
				groupAnggaran: current.groupAnggaran,
				unitAnggaran: current.unitAnggaran,
				subsidies: current.subsidies,
				bbmHarga: current.bbmHarga,
				lastChangedAt: current.lastChangedAt,
				deletedVehicleIds: current.deletedVehicleIds,
				deletedVehiclePlats: current.deletedVehiclePlats,
				deletedUsageIds: current.deletedUsageIds,
				financeBatches: current.financeBatches,
				deletedFinanceBatchIds: current.deletedFinanceBatchIds
			});
			useFleetStore.setState({
				...cleaned,
				usages: ensureOfficialUsages(cleaned.usages, cleaned.deletedUsageIds, cleaned.deletedVehicleIds, cleaned.vehicles),
				persistOk: current.persistOk,
				hydrated: true
			});
		});
	}
}));
var skipLastTouch = false;
useFleetStore.subscribe((next, prev) => {
	if (skipLastTouch || !next.hydrated) return;
	if (next.lastChangedAt !== prev.lastChangedAt) return;
	if (next.vehicles === prev.vehicles && next.usages === prev.usages && next.subsidies === prev.subsidies && next.groupAnggaran === prev.groupAnggaran && next.unitAnggaran === prev.unitAnggaran && next.totalAnggaran === prev.totalAnggaran && next.bbmHarga === prev.bbmHarga && next.deletedVehicleIds === prev.deletedVehicleIds && next.deletedVehiclePlats === prev.deletedVehiclePlats && next.deletedUsageIds === prev.deletedUsageIds && next.financeBatches === prev.financeBatches && next.deletedFinanceBatchIds === prev.deletedFinanceBatchIds) return;
	skipLastTouch = true;
	useFleetStore.setState({ lastChangedAt: nowIso() });
	skipLastTouch = false;
});
if (typeof window !== "undefined") onPersistOk((ok) => {
	if (useFleetStore.getState().persistOk === ok) return;
	skipLastTouch = true;
	useFleetStore.setState({ persistOk: ok });
	skipLastTouch = false;
});
function getPersistedFleet() {
	const s = useFleetStore.getState();
	return {
		vehicles: s.vehicles,
		usages: s.usages,
		totalAnggaran: s.totalAnggaran,
		groupAnggaran: s.groupAnggaran,
		unitAnggaran: s.unitAnggaran,
		bbmHarga: s.bbmHarga,
		subsidies: s.subsidies,
		lastChangedAt: s.lastChangedAt,
		deletedVehicleIds: s.deletedVehicleIds ?? [],
		deletedVehiclePlats: s.deletedVehiclePlats ?? [],
		deletedUsageIds: s.deletedUsageIds ?? [],
		financeBatches: s.financeBatches ?? [],
		deletedFinanceBatchIds: s.deletedFinanceBatchIds ?? []
	};
}
function localHasUniqueInput(local, remote) {
	const remoteVeh = new Set(remote.vehicles.map((v) => v.id));
	const remoteUse = new Set(remote.usages.map((u) => u.id));
	const remoteDelV = /* @__PURE__ */ new Set([...remote.deletedVehicleIds ?? [], ...(remote.deletedVehiclePlats ?? []).map((x) => normalizePlat(x))]);
	const remoteDelU = new Set(remote.deletedUsageIds ?? []);
	if (local.vehicles.some((v) => !remoteVeh.has(v.id) && !remoteDelV.has(v.id))) return true;
	if (local.usages.some((u) => !remoteUse.has(u.id) && !remoteDelU.has(u.id))) return true;
	if ((local.deletedVehicleIds ?? []).some((id) => !(remote.deletedVehicleIds ?? []).includes(id))) return true;
	if ((local.deletedUsageIds ?? []).some((id) => !(remote.deletedUsageIds ?? []).includes(id))) return true;
	const remoteBat = new Set((remote.financeBatches ?? []).map((b) => b.id));
	const remoteDelB = new Set(remote.deletedFinanceBatchIds ?? []);
	if ((local.financeBatches ?? []).some((b) => !remoteBat.has(b.id) && !remoteDelB.has(b.id))) return true;
	return false;
}
/** Gabung dua snapshot: union, last-write-wins per id, tombstone dihormati. */
function mergeFleetSnapshots(local, remote) {
	const localNewer = (local.lastChangedAt || "") >= (remote.lastChangedAt || "");
	const primary = localNewer ? local : remote;
	const secondary = localNewer ? remote : local;
	const deletedVehicleIds = uniq([...local.deletedVehicleIds ?? [], ...remote.deletedVehicleIds ?? []]);
	const deletedVehiclePlats = uniq([...local.deletedVehiclePlats ?? [], ...remote.deletedVehiclePlats ?? []].map((x) => normalizePlat(x)));
	const deletedUsageIds = uniq([...local.deletedUsageIds ?? [], ...remote.deletedUsageIds ?? []]);
	const deleted = deletedVehicleSet({
		deletedVehicleIds,
		deletedVehiclePlats
	});
	const vehMap = /* @__PURE__ */ new Map();
	for (const v of primary.vehicles) {
		if (!keepVehicle(v, deleted)) continue;
		vehMap.set(v.id, v);
	}
	for (const v of secondary.vehicles) {
		if (!keepVehicle(v, deleted)) continue;
		const prev = vehMap.get(v.id);
		if (!prev) vehMap.set(v.id, v);
		else vehMap.set(v.id, pickNewerRecord(prev, v));
	}
	const vehicles = [...vehMap.values()];
	const keep = new Set(vehicles.map((v) => v.id));
	const delU = new Set(deletedUsageIds);
	const useMap = /* @__PURE__ */ new Map();
	for (const u of [...primary.usages, ...secondary.usages]) {
		if (delU.has(u.id) || !keep.has(u.vehicleId) || isDummyUsage(u)) continue;
		const prev = useMap.get(u.id);
		if (!prev) useMap.set(u.id, u);
		else useMap.set(u.id, pickNewerRecord(prev, u));
	}
	const subMap = /* @__PURE__ */ new Map();
	for (const row of [...primary.subsidies ?? [], ...secondary.subsidies ?? []]) {
		if (!keep.has(row.fromVehicleId) || !keep.has(row.toVehicleId)) continue;
		const prev = subMap.get(row.id);
		if (!prev) subMap.set(row.id, row);
		else subMap.set(row.id, pickNewerRecord(prev, row));
	}
	const deletedFinanceBatchIds = uniq([...local.deletedFinanceBatchIds ?? [], ...remote.deletedFinanceBatchIds ?? []]);
	const delB = new Set(deletedFinanceBatchIds);
	const batchMap = /* @__PURE__ */ new Map();
	for (const row of [...primary.financeBatches ?? [], ...secondary.financeBatches ?? []]) {
		if (delB.has(row.id)) continue;
		const prev = batchMap.get(row.id);
		if (!prev) batchMap.set(row.id, row);
		else batchMap.set(row.id, pickNewerRecord(prev, row));
	}
	return sanitizePersisted({
		vehicles,
		usages: [...useMap.values()],
		subsidies: [...subMap.values()],
		deletedVehicleIds,
		deletedVehiclePlats,
		deletedUsageIds,
		financeBatches: [...batchMap.values()],
		deletedFinanceBatchIds,
		totalAnggaran: primary.totalAnggaran,
		groupAnggaran: primary.groupAnggaran,
		unitAnggaran: primary.unitAnggaran,
		bbmHarga: primary.bbmHarga ?? local.bbmHarga,
		lastChangedAt: (local.lastChangedAt || "") >= (remote.lastChangedAt || "") ? local.lastChangedAt : remote.lastChangedAt
	});
}
function applyRemoteFleet(data, mode = "merge") {
	if (mode === "replace") {
		skipLastTouch = true;
		useFleetStore.getState().restoreFromBackup(data);
		skipLastTouch = false;
		return { uniqueLocal: false };
	}
	const local = getPersistedFleet();
	const remote = sanitizePersisted(data);
	const uniqueLocal = localHasUniqueInput(local, remote);
	const merged = mergeFleetSnapshots(local, remote);
	skipLastTouch = true;
	useFleetStore.setState({
		...merged,
		usages: ensureOfficialUsages(merged.usages, merged.deletedUsageIds, merged.deletedVehicleIds, merged.vehicles),
		persistOk: true,
		lastChangedAt: uniqueLocal ? nowIso() : merged.lastChangedAt || local.lastChangedAt
	});
	skipLastTouch = false;
	return { uniqueLocal };
}
function quietSetState(partial) {
	skipLastTouch = true;
	useFleetStore.setState(partial);
	skipLastTouch = false;
}
function useFleetHydrated() {
	return useFleetStore((s) => s.hydrated);
}
function getVehicleStats(vehicle, usages) {
	const veh = ensureVehicleDueDates(vehicle);
	const vehicleUsages = usages.filter((u) => u.vehicleId === veh.id && (!u.workflow || u.workflow === "posted"));
	const terpakai = vehicleUsages.reduce((sum, u) => sum + u.biaya, 0);
	let terpakaiBbm = 0;
	let terpakaiPkb = 0;
	let terpakaiPemeliharaan = 0;
	for (const u of vehicleUsages) {
		const k = usageKomponen(u);
		if (k === "bbm") terpakaiBbm += u.biaya;
		else if (k === "pkb") terpakaiPkb += u.biaya;
		else terpakaiPemeliharaan += u.biaya;
	}
	const paguBbm = veh.paguBbm || 0;
	const paguPkb = veh.paguPkb || 0;
	const paguPem = veh.paguPemeliharaan || 0;
	const pagu = paguTotal(veh);
	const sisa = Math.max(0, pagu - terpakai);
	const kelebihan = Math.max(0, terpakai - pagu);
	const kelebihanBbm = Math.max(0, terpakaiBbm - paguBbm);
	const kelebihanPkb = Math.max(0, terpakaiPkb - paguPkb);
	const kelebihanPemeliharaan = Math.max(0, terpakaiPemeliharaan - paguPem);
	const progress = clampProgress(terpakai, pagu);
	const status = kelebihan > 0 ? "over" : statusFromProgress(terpakai, pagu);
	const pajakSudahBayar = isPajakSudahBayar(veh);
	const stnkPaid = isStnkSudahBayar(veh);
	const svc = summarizeServiceHistory(vehicleUsages);
	const odo = vehicleUsages.reduce((m, u) => Math.max(m, u.kilometer || 0), 0);
	return {
		...veh,
		anggaran: pagu,
		terpakai,
		sisa,
		progress,
		status,
		usageCount: vehicleUsages.length,
		terpakaiBbm,
		terpakaiPkb,
		terpakaiPemeliharaan,
		sisaBbm: Math.max(0, paguBbm - terpakaiBbm),
		sisaPkb: Math.max(0, paguPkb - terpakaiPkb),
		sisaPemeliharaan: Math.max(0, paguPem - terpakaiPemeliharaan),
		progressBbm: clampProgress(terpakaiBbm, paguBbm),
		progressPkb: clampProgress(terpakaiPkb, paguPkb),
		progressPemeliharaan: clampProgress(terpakaiPemeliharaan, paguPem),
		kelebihan,
		kelebihanBbm,
		kelebihanPkb,
		kelebihanPemeliharaan,
		pajakStatus: pajakSudahBayar ? "aman" : dueStatus(veh.pajakJatuhTempo),
		stnkStatus: stnkPaid && daysUntil(veh.stnkJatuhTempo) > 0 ? "aman" : dueStatus(veh.stnkJatuhTempo),
		pajakDays: daysUntil(veh.pajakJatuhTempo),
		stnkDays: daysUntil(veh.stnkJatuhTempo),
		pajakSudahBayar,
		stnkSudahBayar: stnkPaid,
		lastServiceDate: svc.lastDate,
		lastServiceJenis: svc.lastJenis,
		lastOdometer: odo || null
	};
}
function useVehiclesWithStats() {
	const vehicles = useFleetStore((s) => s.vehicles);
	const usages = useFleetStore((s) => s.usages);
	return (0, import_react.useMemo)(() => {
		const byVeh = /* @__PURE__ */ new Map();
		for (const u of usages) {
			const list = byVeh.get(u.vehicleId);
			if (list) list.push(u);
			else byVeh.set(u.vehicleId, [u]);
		}
		return vehicles.map((v) => getVehicleStats(v, byVeh.get(v.id) ?? []));
	}, [vehicles, usages]);
}
function computeDashboard(vehicles, usages, _totalAnggaranOverride, _groupAnggaran) {
	const stats = vehicles.map((v) => getVehicleStats(v, usages));
	const totalPaguBbm = stats.reduce((s, v) => s + (v.paguBbm || 0), 0);
	const totalPaguPkb = stats.reduce((s, v) => s + (v.paguPkb || 0), 0);
	const totalPaguPemeliharaan = stats.reduce((s, v) => s + (v.paguPemeliharaan || 0), 0);
	const totalAnggaran = totalPaguBbm + totalPaguPkb + totalPaguPemeliharaan;
	const totalTerpakai = stats.reduce((s, v) => s + v.terpakai, 0);
	const totalSisa = Math.max(0, totalAnggaran - totalTerpakai);
	const progress = totalAnggaran > 0 ? Math.round(totalTerpakai / totalAnggaran * 100) : 0;
	const byCategory = [
		"r2_dinas",
		"r4_eselon",
		"r4_operasional",
		"motoris",
		"r6_operasional"
	].map((kategori) => {
		const list = stats.filter((v) => v.kategori === kategori);
		const terpakai = list.reduce((s, v) => s + v.terpakai, 0);
		const anggaran = list.reduce((s, v) => s + v.anggaran, 0);
		return {
			kategori,
			count: list.length,
			anggaran,
			terpakai,
			sisa: Math.max(0, anggaran - terpakai),
			progress: anggaran > 0 ? Math.round(terpakai / anggaran * 100) : 0
		};
	});
	const monthMap = /* @__PURE__ */ new Map();
	for (const u of usages) {
		if (u.workflow && u.workflow !== "posted") continue;
		const k = monthKey(u.tanggal);
		monthMap.set(k, (monthMap.get(k) ?? 0) + u.biaya);
	}
	const byMonth = Array.from(monthMap.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([key, total]) => {
		const [, m] = key.split("-");
		return {
			key,
			label: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"Mei",
				"Jun",
				"Jul",
				"Agu",
				"Sep",
				"Okt",
				"Nov",
				"Des"
			][Number(m) - 1] ?? key,
			total
		};
	});
	return {
		totalKendaraan: stats.length,
		totalAnggaran,
		totalTerpakai,
		totalSisa,
		progress,
		aktif: stats.filter((v) => v.status !== "belum").length,
		belum: stats.filter((v) => v.status === "belum").length,
		habis: stats.filter((v) => v.status === "habis").length,
		sebagian: stats.filter((v) => v.status === "sebagian").length,
		over: stats.filter((v) => v.status === "over").length,
		totalKelebihan: stats.reduce((s, v) => s + v.kelebihan, 0),
		pajakTerlambat: stats.filter((v) => !v.pajakSudahBayar && v.pajakStatus === "terlambat").length,
		pajakSegera: stats.filter((v) => !v.pajakSudahBayar && v.pajakStatus === "segera").length,
		stnkTerlambat: stats.filter((v) => !v.stnkSudahBayar && v.stnkStatus === "terlambat").length,
		stnkSegera: stats.filter((v) => !v.stnkSudahBayar && v.stnkStatus === "segera").length,
		totalPaguBbm,
		totalTerpakaiBbm: stats.reduce((s, v) => s + v.terpakaiBbm, 0),
		totalSisaBbm: Math.max(0, totalPaguBbm - stats.reduce((s, v) => s + v.terpakaiBbm, 0)),
		progressBbm: totalPaguBbm > 0 ? Math.round(stats.reduce((s, v) => s + v.terpakaiBbm, 0) / totalPaguBbm * 100) : 0,
		totalPaguPkb,
		totalTerpakaiPkb: stats.reduce((s, v) => s + v.terpakaiPkb, 0),
		totalPaguPemeliharaan,
		totalTerpakaiPemeliharaan: stats.reduce((s, v) => s + v.terpakaiPemeliharaan, 0),
		byCategory,
		byMonth
	};
}
function filterVehicles(list, opts) {
	const q = (opts.q ?? "").trim().toLowerCase();
	return list.filter((v) => {
		if (opts.status && opts.status !== "semua" && v.status !== opts.status) return false;
		if (opts.kategori && opts.kategori !== "semua" && v.kategori !== opts.kategori) return false;
		if (!q) return true;
		return `${v.plat} ${v.merk} ${v.jenis} ${v.pemegang} ${v.tahun}`.toLowerCase().includes(q);
	});
}
if (typeof window !== "undefined") useFleetStore.persist.rehydrate();
// node_modules/.nitro/vite/services/ssr/assets/_batchId.bukti-C36IPsym.js
var $$splitComponentImporter$20 = () => import("../_batchId.bukti-Bg5aJVNh.mjs");
var Route$22 = createFileRoute("/keuangan/$batchId/bukti")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
// node_modules/.nitro/vite/services/ssr/assets/access-context-z48rEgt6.js
var DEFAULT = {
	access: null,
	isAdmin: false,
	role: "viewer",
	roleLabel: ROLE_LABELS.viewer,
	canEdit: false,
	canManageMaster: false,
	canDelete: false,
	canSync: false,
	canVerify: false,
	canReset: false,
	canViewAudit: false,
	readOnly: true
};
var AccessContext = (0, import_react.createContext)(DEFAULT);
function AccessProvider({ value, children }) {
	const ctx = (0, import_react.useMemo)(() => {
		const seed = isAdminEmail(value.access?.email);
		let role = seed ? "super_admin" : capsFor(value.access?.role, seed).role;
		if (!seed && value.isAdmin && role !== "admin" && role !== "super_admin") role = "admin";
		const final = capsFor(role, seed);
		return {
			access: value.access,
			isAdmin: final.isAdmin,
			role,
			roleLabel: ROLE_LABELS[role],
			canEdit: final.canEdit,
			canManageMaster: final.canManageMaster,
			canDelete: final.canDelete,
			canSync: final.canSync,
			canVerify: final.canVerify,
			canReset: final.canReset,
			canViewAudit: final.canViewAudit,
			readOnly: final.readOnly
		};
	}, [value.access, value.isAdmin]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessContext.Provider, {
		value: ctx,
		children
	});
}
function useAccess() {
	return (0, import_react.useContext)(AccessContext);
}
function useIsAdmin() {
	return (0, import_react.useContext)(AccessContext).isAdmin;
}
function useCanEdit() {
	return (0, import_react.useContext)(AccessContext).canEdit;
}
function adminFromSnapshot(snap, email) {
	return Boolean(snap?.isAdmin || isAdminEmail(snap?.email) || isAdminEmail(email));
}
// node_modules/.nitro/vite/services/ssr/assets/_batchId.index-tT9GXh7h.js
var $$splitComponentImporter$19 = () => import("../_batchId.index-CsdmmrZR.mjs");
var Route$21 = createFileRoute("/keuangan/$batchId/")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
// node_modules/.nitro/vite/services/ssr/assets/_id-DrQOoqqQ.js
var $$splitComponentImporter$18 = () => import("../_id-QiQIra4p.mjs");
var Route$20 = createFileRoute("/kartu/$id")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
// node_modules/.nitro/vite/services/ssr/assets/card-D68fThpT.js
function Card({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("rounded-[var(--radius-xl)] border border-border bg-bg-elevated shadow-sm", className),
		...props
	});
}
function CardHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col gap-1 p-5 pb-3", className),
		...props
	});
}
function CardTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: cn("text-base font-semibold tracking-tight text-fg", className),
		...props
	});
}
function CardDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: cn("text-sm text-fg-muted", className),
		...props
	});
}
function CardContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("p-5 pt-2", className),
		...props
	});
}
// node_modules/.nitro/vite/services/ssr/assets/usages.fns-gprDnXs5.js
var listServerUsages = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("e2f63d3809a133124d6135175ef4bc24b0419d0326ccda20d1399610dee32ea7"));
var upsertServerUsage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("83b69d8eb1bbcd03eeef6a46fc38b5ad0c1f06a74b108bc2e7240c7386e48eeb"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("6f09f02e34d90084eb9f67b1d19c4a676461dbd0a6073f03e4feb79b4a863c7c"));
// node_modules/.nitro/vite/services/ssr/assets/_id-DUCrbqm9.js
var $$splitComponentImporter$17 = () => import("../_id-qtffZZcc.mjs");
var Route$19 = createFileRoute("/kendaraan/$id")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
// node_modules/.nitro/vite/services/ssr/assets/use-current-user-DaU2kiui.js
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled (default) -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	const { data, isPending } = authClient.useSession();
	const raw = data?.user;
	return (0, import_react.useMemo)(() => {
		return {
			user: raw ? {
				id: raw.id,
				displayName: raw.name ?? null,
				primaryEmail: raw.email ?? null,
				profileImageUrl: raw.image ?? null,
				isDevFallback: false
			} : null,
			isPending
		};
	}, [raw, isPending]);
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
// node_modules/.nitro/vite/services/ssr/assets/input-DZ3QWSz8.js
var $$splitComponentImporter$16 = () => import("./input-BVDwzcwr.mjs");
var searchSchema = object({
	vehicleId: string().optional(),
	usageId: string().optional()
});
var Route$18 = createFileRoute("/input")({
	validateSearch: searchSchema,
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
// node_modules/.nitro/vite/services/ssr/assets/theme-toggle-A46rBD6q.js
function applyThemeClass(theme) {
	if (typeof document === "undefined") return;
	document.documentElement.classList.toggle("dark", theme === "dark");
}
var useThemeStore = create()(persist((set, get) => ({
	theme: "light",
	setTheme: (theme) => {
		applyThemeClass(theme);
		set({ theme });
	},
	toggleTheme: () => {
		const next = get().theme === "dark" ? "light" : "dark";
		applyThemeClass(next);
		set({ theme: next });
	}
}), {
	name: "dishub-theme",
	onRehydrateStorage: () => (state) => {
		if (state) applyThemeClass(state.theme);
	}
}));
function ThemeToggle({ className }) {
	const theme = useThemeStore((s) => s.theme);
	const toggleTheme = useThemeStore((s) => s.toggleTheme);
	const isDark = theme === "dark";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "button",
		variant: "outline",
		size: "icon-sm",
		className,
		onClick: toggleTheme,
		"aria-label": isDark ? "Aktifkan mode siang" : "Aktifkan mode malam",
		title: isDark ? "Mode siang" : "Mode malam",
		children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
	});
}
// node_modules/.nitro/vite/services/ssr/assets/access.fns-a6T_gliX.js
/**
* Client-safe createServerFn wrappers.
* Jangan import @/lib/auth/server, db, atau access.server secara statis.
*/
var syncMyAccess = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("787af0b40cd4ec360f62923e1f920a7e5cedc9df7468ca5671d1cf52cbec9013"));
var listMyNotifications = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("6e930b9ce8e8df4c3a2abba3e7864fe452555e7f55d8db718a06ad0ac5e28ce6"));
var markNotificationRead = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("b2647ea772916171e346dd1207b17f73d909eb1b6a35ebb364fda792cdd75b02"));
var markAllNotificationsRead = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("3152b3fc4f05e4fb1bd1777cabade983c86ae0dc9edbdb6632c291b512285564"));
var listPendingUsers = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("fdf3fa7ec790b711b9eb78ee1c1572a210991e80af0eee64a638ee0cc2ccad3b"));
var listAllAppUsers = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("5f6209c697d909d9903cc94e123d72c92a18ee0bb1669537281f1d34c33b2bb0"));
var decideUserAccess = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("9b3a45c87e5d624e210eea08c1daeb3e48bc0b814ff0bf0364a0d09b3ea43888"));
var setAppointedAdmin = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => ({
	email: String(data.email ?? "").trim().toLowerCase(),
	makeAdmin: Boolean(data.makeAdmin)
})).handler(createSsrRpc("71e31ede4ed65402269b2dcff3d9f3ef49a9c8a90d56394fe94507340d97c635"));
var setUserRole = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => ({
	email: String(data.email ?? "").trim().toLowerCase(),
	role: String(data.role ?? "operator")
})).handler(createSsrRpc("4e77edbbb9210f344d39d16685fa9f409f4f4417dbf072bcef8dae4efd63bfea"));
// node_modules/.nitro/vite/services/ssr/assets/pajak-stnk-Brizkahc.js
var $$splitComponentImporter$15 = () => import("./pajak-stnk-B2Q1vXR1.mjs");
var TABS = [
	"semua",
	"pajak",
	"stnk"
];
var URGENCIES = [
	"semua",
	"terlambat",
	"segera",
	"mendatang",
	"aman",
	"belum_lunas",
	"sudah_lunas"
];
var Route$17 = createFileRoute("/pajak-stnk")({
	validateSearch: (s) => ({
		tab: TABS.includes(s.tab) ? s.tab : void 0,
		urgency: URGENCIES.includes(s.urgency) ? s.urgency : void 0
	}),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
// node_modules/.nitro/vite/services/ssr/assets/drive-sync-BIX-ztD-.js
var BACKUP_FORMAT = "pk-dishub-banten-backup";
var LAST_KEY = "pk-dishub-last-backup";
function buildBackup(input) {
	return {
		format: BACKUP_FORMAT,
		version: 4,
		app: APP_NAME,
		exportedAt: input.lastChangedAt || (/* @__PURE__ */ new Date()).toISOString(),
		tahunAnggaran: getAnggaranYear(),
		totalAnggaran: input.totalAnggaran,
		groupAnggaran: input.groupAnggaran,
		unitAnggaran: input.unitAnggaran,
		vehicles: input.vehicles,
		usages: input.usages,
		subsidies: input.subsidies ?? [],
		deletedVehicleIds: input.deletedVehicleIds ?? [],
		deletedVehiclePlats: input.deletedVehiclePlats ?? [],
		deletedUsageIds: input.deletedUsageIds ?? [],
		financeBatches: input.financeBatches ?? [],
		deletedFinanceBatchIds: input.deletedFinanceBatchIds ?? [],
		meta: {
			vehicleCount: input.vehicles.length,
			usageCount: input.usages.length
		}
	};
}
function parseJsonPayload(text, label = "Data") {
	const t = (text ?? "").trim();
	if (!t || t.startsWith("<!") || t.startsWith("<html") || t.startsWith("<HTML")) throw new Error(`${label} bukan JSON (halaman HTML). Google Drive/Sheets belum terhubung atau URL Web app salah.`);
	try {
		return JSON.parse(t);
	} catch {
		throw new Error(`${label} rusak / bukan JSON yang valid`);
	}
}
function parseBackup(raw) {
	if (!raw || typeof raw !== "object") throw new Error("Cadangan kosong atau bukan objek JSON");
	const o = raw;
	if (!Array.isArray(o.vehicles) || !Array.isArray(o.usages)) throw new Error("Cadangan tidak berisi daftar kendaraan / riwayat");
	const totalAnggaran = typeof o.totalAnggaran === "number" ? o.totalAnggaran : o.vehicles.reduce((s, v) => s + (v.anggaran || 0), 0);
	const groupAnggaran = o.groupAnggaran;
	return {
		format: BACKUP_FORMAT,
		version: 4,
		app: typeof o.app === "string" ? o.app : APP_NAME,
		exportedAt: typeof o.exportedAt === "string" ? o.exportedAt : (/* @__PURE__ */ new Date()).toISOString(),
		tahunAnggaran: typeof o.tahunAnggaran === "number" ? o.tahunAnggaran : getAnggaranYear(),
		totalAnggaran,
		groupAnggaran: groupAnggaran ?? groupAnggaranFromVehicles(o.vehicles ?? []),
		unitAnggaran: o.unitAnggaran ?? void 0,
		vehicles: o.vehicles,
		usages: o.usages,
		subsidies: Array.isArray(o.subsidies) ? o.subsidies : [],
		deletedVehicleIds: Array.isArray(o.deletedVehicleIds) ? o.deletedVehicleIds : [],
		deletedVehiclePlats: Array.isArray(o.deletedVehiclePlats) ? o.deletedVehiclePlats : [],
		deletedUsageIds: Array.isArray(o.deletedUsageIds) ? o.deletedUsageIds : [],
		financeBatches: Array.isArray(o.financeBatches) ? o.financeBatches : [],
		deletedFinanceBatchIds: Array.isArray(o.deletedFinanceBatchIds) ? o.deletedFinanceBatchIds : [],
		meta: {
			vehicleCount: o.vehicles.length,
			usageCount: o.usages.length
		}
	};
}
async function readBackupFromFile(file) {
	return parseBackup(parseJsonPayload(await file.text(), "File cadangan"));
}
function backupFilename() {
	return `cadangan-pk-dishub-banten-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
}
function backupToBlob(backup) {
	return new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
}
function downloadBackupFile(backup) {
	const filename = backupFilename();
	const url = URL.createObjectURL(backupToBlob(backup));
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 2e3);
	return filename;
}
async function shareOrDownloadBackup(backup) {
	const filename = backupFilename();
	const blob = backupToBlob(backup);
	const file = new File([blob], filename, { type: "application/json" });
	if (typeof navigator !== "undefined" && typeof navigator.share === "function" && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) try {
		await navigator.share({
			files: [file],
			title: "Cadangan PK Dishub Banten",
			text: "Cadangan aplikasi Monitoring Pemeliharaan Kendaraan"
		});
		return {
			method: "share",
			filename
		};
	} catch (e) {
		if (e instanceof DOMException && e.name === "AbortError") throw e;
	}
	downloadBackupFile(backup);
	return {
		method: "download",
		filename
	};
}
function rememberLastBackup(meta) {
	try {
		localStorage.setItem(LAST_KEY, JSON.stringify(meta));
	} catch {}
}
function readLastBackup() {
	try {
		const raw = localStorage.getItem(LAST_KEY);
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
/** Spreadsheet resmi Dishub Banten — terhubung otomatis di semua akun. */
var PINNED_SHEETS_URL = "https://script.google.com/macros/s/AKfycbyz_6Dg7j2gEC1vlEgu8iWZ7hsyDj4-zKHnoe35WRdFdStssK4ayk6hDcIijvV1zRiJVg/exec";
var PINNED_SHEETS_LABEL = "Sheets resmi Dishub Banten";
/** Koneksi Google Drive (GIS + Drive API) + folder lokal + Apps Script. */
var DRIVE_FOLDER_NAME = "PK Dishub Banten";
var DRIVE_LIVE_FILE = "cadangan-otomatis.json";
var DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email";
var STATE_KEY = "pk-dishub-drive-state";
var TOKEN_KEY = "pk-dishub-drive-token";
var EMPTY = {
	clientId: "",
	email: "",
	folderId: "",
	fileId: "",
	autoSync: true,
	lastSyncAt: null,
	lastError: null,
	backend: null,
	folderLabel: "",
	scriptUrl: ""
};
function readJson(key, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return fallback;
		return {
			...fallback,
			...JSON.parse(raw)
		};
	} catch {
		return fallback;
	}
}
function readDriveState() {
	return readJson(STATE_KEY, EMPTY);
}
function writeDriveState(partial) {
	const next = {
		...readDriveState(),
		...partial
	};
	try {
		localStorage.setItem(STATE_KEY, JSON.stringify(next));
	} catch {}
	notifyDrive();
	return next;
}
function isDriveConnected(s = readDriveState()) {
	if (s.backend === "google") return Boolean(s.clientId && s.folderId);
	if (s.backend === "folder") return Boolean(s.folderLabel);
	if (s.backend === "script") return Boolean(s.scriptUrl);
	return false;
}
function readToken() {
	if (typeof window === "undefined") return null;
	try {
		const raw = sessionStorage.getItem(TOKEN_KEY);
		if (!raw) return null;
		const t = JSON.parse(raw);
		if (!t.accessToken || t.expiresAt < Date.now() + 15e3) return null;
		return t;
	} catch {
		return null;
	}
}
function writeToken(t) {
	if (typeof window === "undefined") return;
	try {
		if (t) sessionStorage.setItem(TOKEN_KEY, JSON.stringify(t));
		else sessionStorage.removeItem(TOKEN_KEY);
	} catch {}
}
var gisPromise = null;
function loadGis() {
	if (typeof window === "undefined") return Promise.reject(/* @__PURE__ */ new Error("Browser only"));
	if (window.google?.accounts?.oauth2) return Promise.resolve();
	if (gisPromise) return gisPromise;
	gisPromise = new Promise((resolve, reject) => {
		const existing = document.querySelector("script[data-pk-gis=\"1\"]");
		if (existing) {
			existing.addEventListener("load", () => resolve());
			existing.addEventListener("error", () => reject(/* @__PURE__ */ new Error("Gagal memuat Google")));
			return;
		}
		const s = document.createElement("script");
		s.src = "https://accounts.google.com/gsi/client";
		s.async = true;
		s.defer = true;
		s.dataset.pkGis = "1";
		s.onload = () => resolve();
		s.onerror = () => {
			gisPromise = null;
			reject(/* @__PURE__ */ new Error("Gagal memuat Google Identity"));
		};
		document.head.appendChild(s);
	});
	return gisPromise;
}
function requestToken(clientId, prompt) {
	return loadGis().then(() => new Promise((resolve, reject) => {
		const init = window.google?.accounts?.oauth2?.initTokenClient;
		if (!init) {
			reject(/* @__PURE__ */ new Error("Google Identity tidak tersedia"));
			return;
		}
		init({
			client_id: clientId.trim(),
			scope: DRIVE_SCOPE,
			callback: (resp) => {
				if (resp.error || !resp.access_token) {
					reject(new Error(resp.error || "Izin Google Drive ditolak"));
					return;
				}
				const token = {
					accessToken: resp.access_token,
					expiresAt: Date.now() + Math.max(60, resp.expires_in ?? 3600) * 1e3
				};
				writeToken(token);
				resolve(token);
			},
			error_callback: (err) => {
				reject(new Error(err.message || err.type || "Login Google dibatalkan"));
			}
		}).requestAccessToken({ prompt });
	}));
}
async function ensureAccessToken(opts) {
	const cached = readToken();
	if (cached) return cached.accessToken;
	const state = readDriveState();
	if (!state.clientId) throw new Error("Client ID Google belum diisi");
	return (await requestToken(state.clientId, opts?.interactive ? "consent" : "")).accessToken;
}
async function driveFetch(path, init = {}) {
	const token = await ensureAccessToken();
	const headers = new Headers(init.headers);
	headers.set("Authorization", `Bearer ${token}`);
	const res = await fetch(`https://www.googleapis.com${path}`, {
		...init,
		headers
	});
	if (res.status === 401) {
		writeToken(null);
		const retry = await ensureAccessToken({ interactive: true });
		headers.set("Authorization", `Bearer ${retry}`);
		return fetch(`https://www.googleapis.com${path}`, {
			...init,
			headers
		});
	}
	return res;
}
async function driveJson(path, init = {}) {
	const res = await driveFetch(path, init);
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(text.slice(0, 180) || `Drive error ${res.status}`);
	}
	if (res.status === 204) return {};
	return await res.json();
}
async function findOrCreateFolder() {
	const list = await driveJson(`/drive/v3/files?q=${encodeURIComponent(`name='${DRIVE_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`)}&fields=files(id,name)&pageSize=1&spaces=drive`);
	if (list.files?.[0]?.id) return list.files[0].id;
	return (await driveJson("/drive/v3/files", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			name: DRIVE_FOLDER_NAME,
			mimeType: "application/vnd.google-apps.folder"
		})
	})).id;
}
async function findOrCreateFile(folderId) {
	const list = await driveJson(`/drive/v3/files?q=${encodeURIComponent(`name='${DRIVE_LIVE_FILE}' and '${folderId}' in parents and trashed=false`)}&fields=files(id,name)&pageSize=1&spaces=drive`);
	if (list.files?.[0]?.id) return list.files[0].id;
	const meta = {
		name: DRIVE_LIVE_FILE,
		parents: [folderId],
		mimeType: "application/json"
	};
	const boundary = "pkdishub" + Date.now().toString(36);
	const body = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n{}\r\n--${boundary}--`;
	return (await driveJson("/upload/drive/v3/files?uploadType=multipart&fields=id", {
		method: "POST",
		headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
		body
	})).id;
}
async function uploadBackupToDrive(json) {
	const state = readDriveState();
	if (state.backend !== "google") throw new Error("Google Drive belum terhubung");
	let fileId = state.fileId;
	if (!fileId || !state.folderId) {
		const folderId = await findOrCreateFolder();
		fileId = await findOrCreateFile(folderId);
		writeDriveState({
			folderId,
			fileId
		});
	}
	const res = await driveFetch(`/upload/drive/v3/files/${fileId}?uploadType=media`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json; charset=UTF-8" },
		body: json
	});
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(text.slice(0, 180) || `Gagal unggah (${res.status})`);
	}
}
async function downloadBackupFromDrive() {
	const state = readDriveState();
	if (state.backend !== "google" || !state.fileId) throw new Error("Belum ada file cadangan di Drive");
	const res = await driveFetch(`/drive/v3/files/${state.fileId}?alt=media`);
	if (!res.ok) throw new Error("Gagal membaca file dari Drive");
	return res.text();
}
var IDB_NAME = "pk-dishub-drive-folder";
var IDB_STORE = "handles";
function idb() {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(IDB_NAME, 1);
		req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}
async function loadFolderHandle() {
	try {
		const db = await idb();
		const handle = await new Promise((resolve, reject) => {
			const req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get("dir");
			req.onsuccess = () => resolve(req.result ?? null);
			req.onerror = () => reject(req.error);
		});
		db.close();
		return handle;
	} catch {
		return null;
	}
}
async function ensureFolderPermission(handle) {
	try {
		if (await handle.queryPermission?.({ mode: "readwrite" }) === "granted") return true;
		return await handle.requestPermission?.({ mode: "readwrite" }) === "granted";
	} catch {
		return false;
	}
}
async function writeBackupToLocalFolder(json) {
	const handle = await loadFolderHandle();
	if (!handle) throw new Error("Folder Drive belum dipilih");
	if (!await ensureFolderPermission(handle)) throw new Error("Izin folder Drive dicabut — pilih ulang foldernya");
	const writable = await (await handle.getFileHandle(DRIVE_LIVE_FILE, { create: true })).createWritable();
	await writable.write(json);
	await writable.close();
}
async function readBackupFromLocalFolder() {
	const handle = await loadFolderHandle();
	if (!handle) throw new Error("Folder Drive belum dipilih");
	if (!await ensureFolderPermission(handle)) throw new Error("Izin folder Drive dicabut — pilih ulang foldernya");
	return (await (await handle.getFileHandle(DRIVE_LIVE_FILE)).getFile()).text();
}
function ensurePinnedSheets() {
	return writeDriveState({
		backend: "script",
		scriptUrl: PINNED_SHEETS_URL,
		folderLabel: PINNED_SHEETS_LABEL,
		autoSync: true,
		lastError: null
	});
}
async function pushBackup(json) {
	const state = readDriveState();
	try {
		if (state.backend === "google") await uploadBackupToDrive(json);
		else if (state.backend === "folder") await writeBackupToLocalFolder(json);
		else if (state.backend === "script") {
			const { pushAppsScript } = await import("./apps-script.fns-C2oZv9_t.mjs");
			await pushAppsScript({ data: {
				url: state.scriptUrl,
				payload: json
			} });
		} else throw new Error("Google Drive / Sheets belum terhubung");
		return writeDriveState({
			lastSyncAt: (/* @__PURE__ */ new Date()).toISOString(),
			lastError: null
		});
	} catch (e) {
		writeDriveState({ lastError: e instanceof Error ? e.message : "Gagal sinkron" });
		throw e;
	}
}
async function pullBackup() {
	const state = readDriveState();
	if (state.backend === "google") return downloadBackupFromDrive();
	if (state.backend === "folder") return readBackupFromLocalFolder();
	if (state.backend === "script") {
		const { pullAppsScript } = await import("./apps-script.fns-C2oZv9_t.mjs");
		return (await pullAppsScript({ data: { url: state.scriptUrl } })).payload;
	}
	throw new Error("Google Drive / Sheets belum terhubung");
}
var listeners = /* @__PURE__ */ new Set();
function notifyDrive() {
	listeners.forEach((fn) => fn());
}
function subscribeDrive(fn) {
	listeners.add(fn);
	return () => listeners.delete(fn);
}
var pullFleetCloud = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("83ef1ac1598515823b67808f3f9d21a270f59effff545fdcdc04bd07082b0833"));
var pushFleetCloud = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => ({
	payload: String(data.payload ?? ""),
	exportedAt: String(data.exportedAt ?? ""),
	basedOnRevision: typeof data.basedOnRevision === "number" ? data.basedOnRevision : void 0
})).handler(createSsrRpc("144a480eff850da584952e89a640e35a5c308e260402ad5d67dbd6e94309f060"));
function rpcError(e) {
	const msg = e instanceof Error ? e.message : String(e);
	if (msg.includes("<!DOCTYPE") || msg.includes("Unexpected token") || msg.includes("not valid JSON")) return "Server mengembalikan halaman, bukan data. Muat ulang aplikasi, atau periksa URL Web app (/exec).";
	return msg;
}
var info = {
	phase: "idle",
	message: "",
	source: null,
	lastPulledAt: null,
	lastInputAt: null,
	inputCount: 0,
	savedBy: null,
	revision: null
};
var infoListeners = /* @__PURE__ */ new Set();
function setInfo(partial) {
	info = {
		...info,
		...partial
	};
	infoListeners.forEach((fn) => fn());
}
function subscribeCloudSync(fn) {
	infoListeners.add(fn);
	return () => {
		infoListeners.delete(fn);
	};
}
function useCloudSyncInfo() {
	const [s, set] = (0, import_react.useState)(info);
	(0, import_react.useEffect)(() => subscribeCloudSync(() => set({ ...info })), []);
	return s;
}
function snapshotJson() {
	const s = useFleetStore.getState();
	return JSON.stringify(buildBackup({
		vehicles: s.vehicles,
		usages: s.usages,
		totalAnggaran: s.totalAnggaran,
		groupAnggaran: s.groupAnggaran,
		unitAnggaran: s.unitAnggaran,
		subsidies: s.subsidies,
		lastChangedAt: s.lastChangedAt,
		deletedVehicleIds: s.deletedVehicleIds,
		deletedVehiclePlats: s.deletedVehiclePlats,
		deletedUsageIds: s.deletedUsageIds,
		financeBatches: s.financeBatches,
		deletedFinanceBatchIds: s.deletedFinanceBatchIds
	}));
}
function backupStamp(b) {
	return b.exportedAt || "";
}
function localStamp() {
	return useFleetStore.getState().lastChangedAt || "";
}
function applyBackup(b, mode = "merge") {
	return applyRemoteFleet({
		vehicles: b.vehicles,
		usages: b.usages,
		totalAnggaran: b.totalAnggaran,
		groupAnggaran: b.groupAnggaran,
		unitAnggaran: b.unitAnggaran,
		subsidies: b.subsidies,
		lastChangedAt: b.exportedAt,
		deletedVehicleIds: b.deletedVehicleIds,
		deletedVehiclePlats: b.deletedVehiclePlats,
		deletedUsageIds: b.deletedUsageIds,
		financeBatches: b.financeBatches,
		deletedFinanceBatchIds: b.deletedFinanceBatchIds
	}, mode);
}
function lastInputIso(usages) {
	let max = "";
	for (const u of usages) {
		const t = u.createdAt || u.tanggal || "";
		if (t > max) max = t;
	}
	return max || null;
}
var syncTimer = null;
var syncing = false;
var startupDone = false;
var adminCanPush = false;
function setSheetsAdminPush(on) {
	adminCanPush = on;
}
function scheduleDriveSync(delay = 5e3) {
	if (syncTimer) clearTimeout(syncTimer);
	syncTimer = setTimeout(() => {
		pushAllRemotes();
	}, delay);
}
async function pushAllRemotes() {
	if (syncing) return false;
	syncing = true;
	try {
		const json = snapshotJson();
		const stamp = localStamp() || (/* @__PURE__ */ new Date()).toISOString();
		const jobs = [];
		if (adminCanPush) jobs.push(pushFleetCloud({ data: {
			payload: json,
			exportedAt: stamp,
			basedOnRevision: info.revision ?? void 0
		} }).then((r) => {
			if (r && "revision" in r) setInfo({ revision: r.revision });
		}).catch(() => null));
		if (isDriveConnected() && readDriveState().autoSync && adminCanPush) jobs.push(pushBackup(json));
		if (jobs.length === 0) {
			setInfo({
				phase: "ok",
				message: "Mode lihat — tidak menulis cloud"
			});
			return true;
		}
		await Promise.all(jobs);
		setInfo({
			phase: "ok",
			message: "Data terbaru tersimpan",
			lastPulledAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		return true;
	} catch (e) {
		setInfo({
			phase: "error",
			message: rpcError(e)
		});
		return false;
	} finally {
		syncing = false;
	}
}
async function pullDriveBackup() {
	if (!isDriveConnected()) return null;
	try {
		return parseBackup(parseJsonPayload(await pullBackup(), "Cadangan Drive"));
	} catch {
		return null;
	}
}
async function pullServerBackup() {
	try {
		const row = await pullFleetCloud();
		if (!row?.payload) return null;
		return {
			backup: parseBackup(parseJsonPayload(row.payload, "Cloud dinas")),
			savedBy: row.updatedByEmail,
			revision: row.revision
		};
	} catch {
		return null;
	}
}
function pickNewest(candidates) {
	let best = null;
	for (const c of candidates) {
		const stamp = backupStamp(c.backup);
		const score = c.backup.usages?.length ?? 0;
		if (!best || stamp > best.stamp || stamp === best.stamp && score > (best.backup.usages?.length ?? 0)) best = {
			...c,
			stamp
		};
	}
	return best;
}
async function syncOnLaunch(opts) {
	if (!opts?.silent) setInfo({
		phase: "pulling",
		message: "Mengambil data terakhir…"
	});
	try {
		const local = useFleetStore.getState();
		const hereStamp = localStamp();
		const hereEmpty = (local.usages?.length ?? 0) === 0 && !(local.subsidies?.length ?? 0);
		const [drive, cloudWrap, serverUsages] = await Promise.all([
			pullDriveBackup(),
			pullServerBackup(),
			listServerUsages().catch(() => [])
		]);
		const remote = [];
		if (drive) remote.push({
			backup: drive,
			source: "drive"
		});
		if (cloudWrap) remote.push({
			backup: cloudWrap.backup,
			source: "cloud"
		});
		const newest = pickNewest(remote);
		let uniqueLocal = false;
		if (newest) uniqueLocal = applyBackup(newest.backup, "merge").uniqueLocal;
		const deletedUsageIds = useFleetStore.getState().deletedUsageIds ?? [];
		const deletedVehicleIds = useFleetStore.getState().deletedVehicleIds ?? [];
		if (serverUsages.length) {
			const cur = useFleetStore.getState().usages;
			const map = new Map(cur.map((u) => [u.id, u]));
			const delU = new Set(deletedUsageIds);
			const delV = new Set(deletedVehicleIds);
			for (const u of serverUsages) {
				if (delU.has(u.id) || delV.has(u.vehicleId)) continue;
				const prev = map.get(u.id);
				if (!prev) map.set(u.id, u);
				else {
					const ta = prev.updatedAt || prev.createdAt || "";
					const tb = u.updatedAt || u.createdAt || "";
					map.set(u.id, tb > ta ? u : prev);
				}
			}
			quietSetState({ usages: ensureOfficialUsages([...map.values()], deletedUsageIds, deletedVehicleIds, useFleetStore.getState().vehicles) });
		} else {
			const cur = useFleetStore.getState();
			quietSetState({ usages: ensureOfficialUsages(cur.usages, cur.deletedUsageIds, cur.deletedVehicleIds, cur.vehicles) });
		}
		const afterStamp = localStamp();
		const shouldPush = adminCanPush && (uniqueLocal || hereStamp && newest && hereStamp >= backupStamp(newest.backup) || !newest && !!hereStamp);
		if (newest && (backupStamp(newest.backup) > hereStamp || uniqueLocal || hereEmpty)) {
			const after = useFleetStore.getState();
			setInfo({
				phase: "ok",
				message: uniqueLocal ? "Input perangkat ini digabung dengan cloud" : afterStamp >= backupStamp(newest.backup) ? "Data perangkat ini yang terbaru" : "Data terakhir dimuat",
				source: uniqueLocal || afterStamp >= backupStamp(newest.backup) ? "local" : newest.source,
				lastPulledAt: (/* @__PURE__ */ new Date()).toISOString(),
				lastInputAt: lastInputIso(after.usages),
				inputCount: after.usages.length,
				savedBy: cloudWrap?.savedBy ?? null,
				revision: cloudWrap?.revision ?? null
			});
			if (shouldPush) pushAllRemotes();
			return info;
		}
		const after = useFleetStore.getState();
		setInfo({
			phase: "ok",
			message: remote.length ? "Data perangkat ini yang terbaru" : "Siap dipakai",
			source: "local",
			lastPulledAt: (/* @__PURE__ */ new Date()).toISOString(),
			lastInputAt: lastInputIso(after.usages),
			inputCount: after.usages.length,
			savedBy: cloudWrap?.savedBy ?? null,
			revision: cloudWrap?.revision ?? null
		});
		if (hereStamp) pushAllRemotes();
		return info;
	} catch (e) {
		setInfo({
			phase: "error",
			message: rpcError(e),
			source: "local"
		});
		return info;
	}
}
function DriveAutoSync() {
	const hydrated = useFleetStore((s) => s.hydrated);
	const usages = useFleetStore((s) => s.usages);
	const sync = useCloudSyncInfo();
	const isAdmin = useIsAdmin();
	(0, import_react.useEffect)(() => {
		setSheetsAdminPush(isAdmin);
	}, [isAdmin]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		if (startupDone) return;
		startupDone = true;
		ensurePinnedSheets();
		syncOnLaunch().then((res) => {
			if (res.inputCount > 0) toast.success(res.message || "Data terakhir dimuat", { description: `${res.inputCount} catatan penginputan${res.lastInputAt ? ` · terakhir ${new Date(res.lastInputAt).toLocaleString("id-ID")}` : ""}` });
		}).catch((e) => {
			toast.error(rpcError(e));
		});
	}, [hydrated]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		const unsub = useFleetStore.subscribe((next, prev) => {
			if (next.vehicles === prev.vehicles && next.usages === prev.usages && next.subsidies === prev.subsidies && next.groupAnggaran === prev.groupAnggaran && next.unitAnggaran === prev.unitAnggaran && next.totalAnggaran === prev.totalAnggaran && next.deletedVehicleIds === prev.deletedVehicleIds && next.deletedUsageIds === prev.deletedUsageIds && next.financeBatches === prev.financeBatches) return;
			setInfo({
				inputCount: next.usages.length,
				lastInputAt: lastInputIso(next.usages)
			});
			scheduleDriveSync();
		});
		const onVis = () => {
			if (document.visibilityState === "visible") syncOnLaunch({ silent: true }).catch(() => null);
			else scheduleDriveSync(200);
		};
		document.addEventListener("visibilitychange", onVis);
		return () => {
			unsub();
			document.removeEventListener("visibilitychange", onVis);
		};
	}, [hydrated]);
	if (!hydrated || sync.phase !== "pulling") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 mx-auto w-[min(92vw,28rem)] md:bottom-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-2.5 shadow-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-accent shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-fg",
					children: "Menyinkronkan data terakhir"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-fg-muted truncate",
					children: [
						"Google Drive & cloud dinas · ",
						usages.length,
						" catatan di perangkat ini"
					]
				})]
			})]
		})
	});
}
function useDriveState() {
	const [state, setState] = (0, import_react.useState)(() => readDriveState());
	(0, import_react.useEffect)(() => subscribeDrive(() => setState(readDriveState())), []);
	return state;
}
function DriveStatusChip() {
	const state = useDriveState();
	const sync = useCloudSyncInfo();
	const persistOk = useFleetStore((s) => s.persistOk);
	const connected = isDriveConnected(state);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: "/rekap#drive",
		className: "hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg",
		title: sync.message || "Status sinkron",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-1.5 rounded-full", !persistOk ? "bg-danger" : sync.phase === "pulling" ? "bg-accent animate-pulse" : sync.phase === "error" || state.lastError ? "bg-danger" : connected ? "bg-success" : "bg-fg-subtle") }), !persistOk ? "Gagal menyimpan" : sync.phase === "pulling" ? "Sinkron…" : connected ? "Tersimpan" : "Tersimpan lokal"]
	});
}
function DriveStatusBanner() {
	const state = useDriveState();
	const sync = useCloudSyncInfo();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-success/30 bg-success/10 px-3 py-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-fg",
			children: [
				"Terhubung otomatis ke ",
				PINNED_SHEETS_LABEL,
				sync.savedBy ? ` · terakhir oleh ${sync.savedBy}` : "",
				state.lastSyncAt || sync.lastPulledAt ? ` · ${new Date(state.lastSyncAt || sync.lastPulledAt || "").toLocaleString("id-ID")}` : "",
				sync.revision != null ? ` · rev ${sync.revision}` : ""
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: "/rekap#drive",
			className: "text-xs font-medium text-accent hover:underline",
			children: "Detail"
		})]
	});
}
function DriveBackupCard() {
	const state = useDriveState();
	const restoreFromBackup = useFleetStore((s) => s.restoreFromBackup);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const isAdmin = useIsAdmin();
	(0, import_react.useEffect)(() => {
		ensurePinnedSheets();
	}, []);
	async function handleSyncNow() {
		if (!isAdmin) {
			toast.error("Hanya admin yang boleh sinkron ke Sheets");
			return;
		}
		setBusy("sync");
		try {
			setSheetsAdminPush(true);
			ensurePinnedSheets();
			await syncOnLaunch();
			await pushAllRemotes();
			toast.success("Sudah tersinkron ke Sheets resmi");
		} catch (e) {
			toast.error(rpcError(e));
		} finally {
			setBusy(null);
		}
	}
	async function handleRestore() {
		if (!isAdmin) {
			toast.error("Hanya admin yang boleh memulihkan data");
			return;
		}
		setBusy("restore");
		try {
			ensurePinnedSheets();
			const backup = parseBackup(parseJsonPayload(await pullBackup(), "Sheets resmi"));
			if (!window.confirm(`Pulihkan dari Sheets resmi?\n\n• ${backup.vehicles.length} kendaraan\n• ${backup.usages.length} riwayat\n\nData di perangkat ini akan diganti.`)) return;
			restoreFromBackup({
				vehicles: backup.vehicles,
				usages: backup.usages,
				totalAnggaran: backup.totalAnggaran,
				groupAnggaran: backup.groupAnggaran,
				unitAnggaran: backup.unitAnggaran,
				subsidies: backup.subsidies,
				lastChangedAt: backup.exportedAt,
				deletedVehicleIds: backup.deletedVehicleIds,
				deletedVehiclePlats: backup.deletedVehiclePlats,
				deletedUsageIds: backup.deletedUsageIds,
				financeBatches: backup.financeBatches,
				deletedFinanceBatchIds: backup.deletedFinanceBatchIds
			});
			toast.success("Data dipulihkan dari Sheets resmi");
		} catch (e) {
			toast.error(rpcError(e));
		} finally {
			setBusy(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		id: "drive",
		className: "border-accent/30 bg-accent-soft/40 dark:bg-accent-soft/20 scroll-mt-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			className: "pb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-accent text-accent-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base sm:text-lg",
						children: "Google Sheets resmi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						className: "mt-1",
						children: "Semua akun otomatis terhubung ke spreadsheet dinas. Hanya admin yang boleh mengirim/ubah data di Sheets."
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2.5",
				children: [state.lastError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "size-4 text-danger shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-success shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-fg",
							children: PINNED_SHEETS_LABEL
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg-muted break-all",
							children: PINNED_SHEETS_URL
						}),
						state.lastSyncAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-fg-muted",
							children: ["terakhir ", new Date(state.lastSyncAt).toLocaleString("id-ID")]
						}),
						state.lastError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-danger mt-0.5",
							children: state.lastError
						})
					]
				})]
			}), isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "accent",
					className: "h-11",
					disabled: busy !== null,
					onClick: () => void handleSyncNow(),
					children: [busy === "sync" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-4" }), "Kirim ke Sheets"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "h-11",
					disabled: busy !== null,
					onClick: () => void handleRestore(),
					children: [busy === "restore" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), "Pulihkan dari Sheets"]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg-muted",
				children: "Anda hanya bisa melihat. Perubahan ke Sheets dilakukan oleh admin."
			})]
		})]
	});
}
// node_modules/.nitro/vite/services/ssr/assets/router-Cld6oefr.js
var router_Cld6oefr_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function AppErrorComponent({ error, reset }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "md" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold text-fg",
				children: "Halaman gagal dibuka"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-fg-muted",
				children: (error instanceof Error ? error.message : String(error ?? "")) || "Terjadi gangguan sementara. Muat ulang halaman."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					try {
						reset?.();
					} catch {}
					window.location.reload();
				},
				className: "rounded-full bg-accent px-4 py-2 text-sm font-medium text-white",
				children: "Muat ulang"
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
/**
* Top branding bar for deployed apps. Visibility is deploy-controlled via
* VITE_* env (inlined by Vite at build time). Defaults off.
*/
var BANNER_HEIGHT = "2.25rem";
var BANNER_HEIGHT_VAR = "--grok-banner-h";
function readEnv(key) {
	const fromVite = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/"
	}[key];
	if (fromVite !== void 0 && fromVite !== "") return fromVite;
}
function envFlag(key, defaultValue) {
	const raw = readEnv(key);
	if (raw === void 0) return defaultValue;
	const v = raw.trim().toLowerCase();
	if (v === "true" || v === "1" || v === "yes") return true;
	if (v === "false" || v === "0" || v === "no") return false;
	return defaultValue;
}
function RemixIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		className: "block size-3.5 shrink-0",
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M2.85059 3.5C3.42171 3.49757 3.9879 3.74949 4.36816 4.17562C5.82851 5.79822 7.28852 7.42134 8.74886 9.04394C8.91014 9.22468 9.14982 9.3323 9.39201 9.33333C9.39445 9.33335 9.39697 9.33333 9.39941 9.33333C9.69335 9.33354 9.98729 9.34136 10.2812 9.35612L9.50423 8.5791L10.3291 7.75423L12.4915 9.91667L10.3291 12.0791L9.50423 11.2542L10.2812 10.4766C9.98728 10.4914 9.69336 10.4998 9.39941 10.5C9.39371 10.5 9.38802 10.5 9.38232 10.5C8.81697 10.4976 8.25832 10.2462 7.88184 9.82438C6.42149 8.20178 4.96148 6.57866 3.50114 4.95605C3.33823 4.77345 3.09529 4.66561 2.85059 4.66667H1.75V3.5H2.85059Z",
				fill: "#417CFF"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M5.53597 8.52612C5.14663 8.95882 4.75754 9.39174 4.36816 9.82438C3.9879 10.2505 3.42171 10.5024 2.85059 10.5H1.75V9.33333H2.85059C3.09529 9.33439 3.33823 9.22655 3.50114 9.04394C3.91804 8.58073 4.33469 8.11725 4.75155 7.65397L5.53597 8.52612Z",
				fill: "#417CFF"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12.4915 4.08333L10.3291 6.24577L9.50423 5.4209L10.2801 4.64445C9.99185 4.65884 9.70361 4.66667 9.41536 4.66667H9.39941C9.15471 4.66561 8.91177 4.77346 8.74886 4.95605C8.33197 5.41926 7.91473 5.88219 7.49788 6.34546L6.71346 5.47331C7.10279 5.04063 7.49247 4.60825 7.88184 4.17562C8.2621 3.74949 8.8283 3.49757 9.39941 3.5H9.41536C9.7036 3.5 9.99186 3.50726 10.2801 3.52165L9.50423 2.74577L10.3291 1.9209L12.4915 4.08333Z",
				fill: "#417CFF"
			})
		]
	});
}
function CreatedWithGrokBanner() {
	const showBanner = envFlag("VITE_SHOW_BUILT_WITH_GROK", false);
	(0, import_react.useLayoutEffect)(() => {
		if (!showBanner || typeof document === "undefined") return;
		const root = document.documentElement;
		root.style.setProperty(BANNER_HEIGHT_VAR, BANNER_HEIGHT);
		return () => {
			root.style.removeProperty(BANNER_HEIGHT_VAR);
		};
	}, [showBanner]);
	if (!showBanner) return null;
	const projectId = (readEnv("VITE_PROJECT_ID") ?? "").trim();
	const showRemix = envFlag("VITE_ALLOW_FORKING", false) && projectId.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-9 w-full shrink-0",
		"aria-hidden": true
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed top-0 left-0 right-0 z-[100] flex h-9 w-full items-center justify-center gap-4 bg-black px-3 text-[13px] leading-none text-white/90",
		"data-created-with-grok-banner": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "https://grok.com?m=build",
				target: "_blank",
				rel: "noopener noreferrer",
				className: "absolute inset-0",
				"aria-label": "Created with Grok"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "relative z-10 pointer-events-none select-none font-medium tracking-tight text-white/80",
				children: "Created with Grok"
			}),
			showRemix ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: `https://grok.com/remix?app_id=${encodeURIComponent(projectId)}`,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "relative z-10 inline-flex h-6 items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-2.5 text-[12px] font-medium text-white transition-colors hover:bg-white/15",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RemixIcon, {}), "Remix"]
			}) : null
		]
	})] });
}
/**
* After sign-in: non-admin needs approval.
* Admin emails (diqwae@gmail.com, tbrifki001@gmail.com) ALWAYS pass — no request.
*/
function AccessGate({ children, onAccess }) {
	const { user, isPending } = useCurrentUserState();
	const [access, setAccess] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const clientIsAdmin = (0, import_react.useMemo)(() => isAdminEmail(user?.primaryEmail), [user?.primaryEmail]);
	const refresh = (0, import_react.useCallback)(async () => {
		if (!user) {
			setAccess(null);
			setLoading(false);
			onAccess?.(null);
			return;
		}
		if (isAdminEmail(user.primaryEmail)) {
			const adminSnap = {
				userId: user.id,
				email: user.primaryEmail ?? null,
				name: user.displayName ?? null,
				image: user.profileImageUrl ?? null,
				status: "approved",
				isAdmin: true,
				unreadCount: 0
			};
			setAccess(adminSnap);
			onAccess?.(adminSnap);
			setLoading(false);
			setError(null);
			return;
		}
		setLoading((prev) => access ? false : prev);
		setError(null);
		try {
			const snap = await syncMyAccess();
			if (isAdminEmail(snap.email)) {
				const adminSnap = {
					...snap,
					status: "approved",
					isAdmin: true
				};
				setAccess(adminSnap);
				onAccess?.(adminSnap);
			} else {
				setAccess(snap);
				onAccess?.(snap);
			}
		} catch (e) {
			if (!access) setError(e instanceof Error ? e.message : "Gagal memuat status akses");
		} finally {
			setLoading(false);
		}
	}, [user?.id, user?.primaryEmail]);
	(0, import_react.useEffect)(() => {
		refresh();
	}, [user?.id]);
	(0, import_react.useEffect)(() => {
		if (access?.status !== "pending") return;
		const t = window.setInterval(() => {
			refresh();
		}, 12e3);
		return () => window.clearInterval(t);
	}, [access?.status, refresh]);
	const isAdminNow = adminFromSnapshot(access, user?.primaryEmail) || clientIsAdmin;
	const wrap = (node) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessProvider, {
		value: {
			access,
			isAdmin: isAdminNow
		},
		children: node
	});
	if (user && clientIsAdmin) return wrap(children);
	if (isPending || loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-fg-muted",
			children: "Memeriksa akses…"
		})
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "max-w-md w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Login diperlukan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Masuk dengan email/password atau Google untuk menggunakan aplikasi." })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "accent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						children: "Ke halaman login"
					})
				})
			})]
		})
	});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "max-w-md w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Gagal memuat akses" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: error })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "accent",
					onClick: () => void refresh(),
					children: "Coba lagi"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => void signOut(),
					children: "Keluar"
				})]
			})]
		})
	});
	if (access?.isAdmin || access?.status === "approved" || isAdminEmail(access?.email)) return wrap(children);
	if (access?.status === "pending") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "max-w-md w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-warning-soft text-warning",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Menunggu persetujuan admin" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
						"Akun ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-fg",
							children: access.email || user?.primaryEmail
						}),
						" sudah terdaftar. Akses akan aktif setelah disetujui oleh admin (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: ADMIN_EMAILS_LABEL
						}),
						")."
					] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-center text-fg-muted",
					children: "Status dicek otomatis setiap beberapa detik. Anda juga bisa memuat ulang."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 sm:flex-row sm:justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "accent",
						onClick: () => void refresh(),
						children: "Periksa status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => {
							signOut();
							toast.message("Anda telah keluar");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), "Keluar"]
					})]
				})]
			})]
		})
	});
	if (access?.status === "rejected") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "max-w-md w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-danger-soft text-danger",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Akses ditolak" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
						"Permintaan akses Anda ditolak oleh admin. Hubungi",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-fg",
							children: ADMIN_EMAILS_LABEL
						}),
						" jika ini kesalahan."
					] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: () => void signOut(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), "Keluar"]
				})
			})]
		})
	});
	return wrap(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "max-w-md w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-warning-soft text-warning",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Menunggu persetujuan admin" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
						"Akun baru harus disetujui admin (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: ADMIN_EMAILS_LABEL
						}),
						") sebelum bisa memakai aplikasi."
					] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "accent",
					onClick: () => void refresh(),
					children: "Periksa status"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: () => void signOut(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), "Keluar"]
				})]
			})]
		})
	}));
}
var ITEMS = [
	{
		to: "/",
		label: "Beranda",
		icon: LayoutDashboard,
		match: (p) => p === "/"
	},
	{
		to: "/kendaraan",
		label: "Armada",
		icon: Car,
		match: (p) => p.startsWith("/kendaraan")
	},
	{
		to: "/input",
		label: "Input",
		icon: CirclePlus,
		match: (p) => p.startsWith("/input"),
		accent: true
	},
	{
		to: "/bbm",
		label: "BBM",
		icon: Fuel,
		match: (p) => p.startsWith("/bbm")
	}
];
/**
* Bottom tab bar for phones — primary destinations within thumb reach.
* “Lainnya” opens the full side drawer (handled by parent via onMore).
*/
function MobileBottomNav({ onMore }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "no-print md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg-elevated/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]",
		"aria-label": "Navigasi utama",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-lg items-stretch justify-around px-1 pt-1",
			children: [ITEMS.map(({ to, label, icon: Icon, match, ...rest }) => {
				const accent = "accent" in rest && rest.accent;
				const active = match(pathname);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to,
					className: cn("flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-medium transition-colors", active ? "text-accent" : "text-fg-muted"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("flex size-9 items-center justify-center rounded-full transition-colors", accent && "bg-accent text-accent-fg shadow-sm", !accent && active && "bg-accent-soft", !accent && !active && "bg-transparent"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-5", accent && "size-5") })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate max-w-full",
						children: label
					})]
				}, to);
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onMore,
				className: "flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-medium text-fg-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-9 items-center justify-center rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lainnya" })]
			})]
		})
	});
}
function NotificationsBell({ unreadHint, onUnread }) {
	const [unread, setUnread] = (0, import_react.useState)(unreadHint ?? 0);
	const load = (0, import_react.useCallback)(async () => {
		try {
			const n = (await listMyNotifications()).filter((x) => !x.isRead).length;
			setUnread(n);
			onUnread?.(n);
		} catch {}
	}, [onUnread]);
	(0, import_react.useEffect)(() => {
		load();
		const t = setInterval(() => void load(), 9e4);
		return () => clearInterval(t);
	}, [load]);
	(0, import_react.useEffect)(() => {
		if (typeof unreadHint === "number") setUnread(unreadHint);
	}, [unreadHint]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		variant: "ghost",
		size: "icon-sm",
		className: "relative",
		"aria-label": "Notifikasi",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/notifikasi",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white", unread > 0 ? "bg-danger" : "hidden"),
				children: unread > 9 ? "9+" : unread
			})]
		})
	});
}
/** Register service worker for installable PWA (all devices). */
function registerServiceWorker() {
	if (typeof window === "undefined") return;
	if (!("serviceWorker" in navigator)) return;
	window.addEventListener("load", () => {
		navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((err) => {
			console.warn("[pwa] service worker registration failed", err);
		});
	});
}
function isStandaloneDisplay() {
	if (typeof window === "undefined") return false;
	const mql = window.matchMedia("(display-mode: standalone)");
	const iosStandalone = "standalone" in navigator && Boolean(navigator.standalone);
	return mql.matches || iosStandalone;
}
var DISMISS_KEY = "pwa-install-dismissed-v1";
function isIos() {
	if (typeof navigator === "undefined") return false;
	return /iphone|ipad|ipod/i.test(navigator.userAgent);
}
/**
* Banner ajakan instal PWA — disembunyikan di halaman login agar tidak menghalangi tombol.
*/
function PwaInstallPrompt() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [deferred, setDeferred] = (0, import_react.useState)(null);
	const [visible, setVisible] = (0, import_react.useState)(false);
	const [iosHint, setIosHint] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (isStandaloneDisplay()) return;
		try {
			if (localStorage.getItem(DISMISS_KEY) === "1") return;
		} catch {}
		const onBip = (e) => {
			e.preventDefault();
			setDeferred(e);
			setVisible(true);
		};
		window.addEventListener("beforeinstallprompt", onBip);
		if (isIos()) {
			const t = window.setTimeout(() => {
				setIosHint(true);
				setVisible(true);
			}, 2500);
			return () => {
				window.removeEventListener("beforeinstallprompt", onBip);
				window.clearTimeout(t);
			};
		}
		return () => window.removeEventListener("beforeinstallprompt", onBip);
	}, []);
	if (pathname === "/login") return null;
	if (!visible) return null;
	async function install() {
		if (!deferred) return;
		await deferred.prompt();
		try {
			await deferred.userChoice;
		} catch {}
		setDeferred(null);
		setVisible(false);
	}
	function dismiss() {
		setVisible(false);
		try {
			localStorage.setItem(DISMISS_KEY, "1");
		} catch {}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "no-print pointer-events-none fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 px-3 md:bottom-4 md:left-auto md:right-4 md:max-w-sm md:px-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-auto rounded-[var(--radius-lg)] border border-border bg-bg-elevated shadow-md p-3 sm:p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/icons/icon-192.png",
						alt: "",
						className: "size-11 rounded-[var(--radius-md)] shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-fg leading-snug",
								children: "Instal aplikasi di perangkat"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs text-fg-muted leading-snug",
								children: iosHint ? "Ketuk Bagikan, lalu “Tambah ke Layar Utama” agar bisa dibuka seperti aplikasi." : "Pasang di HP, tablet, atau komputer — buka cepat tanpa browser."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2.5 flex flex-wrap gap-2",
								children: [
									deferred && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "accent",
										onClick: () => void install(),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), "Instal"]
									}),
									iosHint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[11px] text-fg-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share, { className: "size-3.5" }), "Safari → Bagikan → Tambah ke Layar Utama"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: dismiss,
										children: "Nanti"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-fg-subtle hover:text-fg p-1 -mt-1 -mr-1",
						"aria-label": "Tutup",
						onClick: dismiss,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})
				]
			})
		})
	});
}
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. */
var SIGN_IN_PATH = "/login";
/** Render children only when a user is present. */
function SignedIn({ children }) {
	const { user } = useCurrentUserState();
	return user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children }) : null;
}
/**
* Render children only once we KNOW the visitor is signed out.
*/
function SignedOut({ children }) {
	const { user, isPending } = useCurrentUserState();
	if (isPending || user) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
/**
* Chip identitas + tombol keluar (Bahasa Indonesia).
*/
function UserButton() {
	const user = useCurrentUser();
	const { roleLabel } = useAccess();
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Akun";
	const niceLabel = /^admin$/i.test(label.trim()) ? user.primaryEmail ?? label : label;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 min-w-0",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-border",
				onError: (e) => {
					e.currentTarget.style.display = "none";
				}
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-semibold text-accent",
				children: niceLabel.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-medium truncate max-w-[9rem]",
					children: niceLabel
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-[10px] text-fg-muted truncate max-w-[9rem]",
					children: roleLabel
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void signOut(),
				className: "cursor-pointer text-xs shrink-0 underline-offset-4 opacity-70 hover:underline hover:opacity-100",
				children: "Keluar"
			})
		]
	});
}
var NAV = [
	{
		to: "/",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/kendaraan",
		label: "Daftar Kendaraan",
		icon: Car
	},
	{
		to: "/analisis",
		label: "Tren Kerusakan",
		icon: Activity
	},
	{
		to: "/pajak-stnk",
		label: "Pajak & STNK",
		icon: ShieldCheck
	},
	{
		to: "/bbm",
		label: "BBM",
		icon: Fuel
	},
	{
		to: "/pemeliharaan",
		label: "Pemeliharaan",
		icon: Wrench
	},
	{
		to: "/pimpinan",
		label: "Dashboard Pimpinan",
		icon: TrendingUp
	},
	{
		to: "/verifikasi",
		label: "Verifikasi",
		icon: ClipboardCheck
	},
	{
		to: "/keuangan",
		label: "Pengajuan Keuangan",
		icon: Receipt
	},
	{
		to: "/subsidi",
		label: "Redistribusi Pagu",
		icon: ArrowLeftRight
	},
	{
		to: "/input",
		label: "Input Servis",
		icon: CirclePlus
	},
	{
		to: "/notifikasi",
		label: "Notifikasi",
		icon: Bell
	},
	{
		to: "/manajemen",
		label: "Manajemen",
		icon: Settings2
	},
	{
		to: "/rekap",
		label: "Rekap & Export",
		icon: FileChartColumn
	}
];
function PersistFailBanner() {
	if (useFleetStore((s) => s.persistOk)) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3 rounded-[var(--radius-sm)] border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger",
		children: "Gagal menyimpan di perangkat ini. Input terakhir masih tampil, tetapi bisa hilang jika halaman ditutup. Kurangi data browser atau coba lagi."
	});
}
function AuthSlot() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 sm:w-24 animate-pulse rounded-full bg-bg-subtle" });
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex items-center max-w-[40vw] sm:max-w-none overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		variant: "outline",
		size: "sm",
		className: "hidden sm:inline-flex",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/login",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline",
				children: "Masuk"
			})]
		})
	});
}
function NavLinks({ pathname, onNavigate, dark, collapsed }) {
	const { canEdit, canManageMaster, canVerify, isAdmin } = useAccess();
	const items = NAV.filter((item) => {
		if (item.to === "/input") return canEdit;
		if (item.to === "/manajemen") return canManageMaster;
		if (item.to === "/verifikasi") return canVerify || canEdit || isAdmin;
		if (item.to === "/subsidi") return canManageMaster;
		return true;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "flex flex-col gap-0.5 px-2",
		children: items.map((item) => {
			const active = item.to === "/" ? pathname === "/" : pathname === item.to || pathname.startsWith(`${item.to}/`);
			const Icon = item.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				onClick: onNavigate,
				title: item.label,
				className: cn("flex items-center rounded-[var(--radius-sm)] text-sm font-medium transition-colors", collapsed ? "justify-center px-0 py-2.5" : "gap-2.5 px-3 py-1.5", dark ? active ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10 hover:text-white" : active ? "bg-accent-soft text-accent" : "text-fg-muted hover:bg-bg-subtle hover:text-fg"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: item.label
				})]
			}, item.to);
		})
	});
}
function ShellChrome({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const [collapsed, setCollapsed] = (0, import_react.useState)(false);
	const yearLabel = anggaranYearLabel();
	(0, import_react.useEffect)(() => {
		try {
			setCollapsed(localStorage.getItem("dishub-nav-collapsed") === "1");
		} catch {}
	}, []);
	function toggleCollapsed() {
		setCollapsed((c) => {
			const next = !c;
			try {
				localStorage.setItem("dishub-nav-collapsed", next ? "1" : "0");
			} catch {}
			return next;
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-var(--grok-banner-h,0px))] bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("no-print hidden shrink-0 flex-col bg-[var(--color-sidebar,#12363a)] text-white transition-[width] duration-200 md:flex", collapsed ? "w-[4.25rem]" : "w-60"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("flex items-center border-b border-white/10 py-3", collapsed ? "justify-center px-2" : "gap-2 px-3"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "sm" })
					}),
					!collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-medium uppercase tracking-wider text-white/55",
							children: "Dinas Perhubungan Provinsi Banten"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-sm font-semibold leading-snug",
							children: "Monitoring Pemeliharaan Kendaraan"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 overflow-y-auto py-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, {
							pathname,
							dark: true,
							collapsed
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("border-t border-white/10 p-2", collapsed && "flex justify-center"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: toggleCollapsed,
							className: "flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] px-2 py-2 text-xs text-white/70 hover:bg-white/10 hover:text-white",
							title: collapsed ? "Tampilkan menu" : "Sembunyikan menu",
							children: [collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftOpen, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftClose, { className: "size-4" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sembunyikan menu" })]
						}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 px-1 text-center text-[10px] tracking-wide text-white/45",
							children: "© dwirabuana 2026"
						})]
					})
				]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-black/40",
					"aria-label": "Tutup menu",
					onClick: () => setOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "absolute inset-y-0 left-0 flex w-[min(18rem,86vw)] flex-col bg-[var(--color-sidebar,#12363a)] text-white shadow-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-white/10 px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOpen(false),
								className: "rounded-full p-1.5 text-white/80 hover:bg-white/10",
								"aria-label": "Tutup",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, {
								pathname,
								onNavigate: () => setOpen(false),
								dark: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 border-t border-white/10 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedIn, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-white [&_button]:text-white/80 [&_span]:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedOut, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									className: "w-full text-fg-on-dark border-white/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/login",
										onClick: () => setOpen(false),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-4" }), "Masuk"]
									})
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "pt-1 text-center text-[10px] tracking-wide text-white/45",
									children: "© dwirabuana 2026"
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col max-w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "no-print sticky top-[var(--grok-banner-h,0px)] z-30 flex h-12 items-center gap-1.5 border-b border-border bg-bg-elevated/95 px-2 backdrop-blur-sm sm:gap-2 sm:px-3 md:gap-3 md:px-4 pt-[env(safe-area-inset-top)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon-sm",
							className: "md:hidden shrink-0",
							onClick: () => setOpen(true),
							"aria-label": "Buka menu",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon-sm",
							className: "hidden md:inline-flex shrink-0",
							onClick: toggleCollapsed,
							"aria-label": collapsed ? "Tampilkan menu" : "Sembunyikan menu",
							title: collapsed ? "Tampilkan menu" : "Sembunyikan menu",
							children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftOpen, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftClose, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "md:hidden shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "xs" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0 flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "text-xs font-semibold text-fg truncate sm:text-sm md:text-base",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden",
									children: "PK Dishub Banten"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Pemeliharaan Kendaraan Dinas Perhubungan Provinsi Banten"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden lg:flex items-center gap-2 text-xs text-fg-muted shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex size-2 rounded-full bg-success" }), yearLabel]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriveStatusChip, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationsBell, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthSlot, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "flex-1 w-full max-w-full p-3 sm:p-4 md:p-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-6 overflow-x-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersistFailBanner, {}), children]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileBottomNav, { onMore: () => setOpen(true) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PwaInstallPrompt, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriveAutoSync, {})
		]
	});
}
function AppShell({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { user, isPending } = useCurrentUserState();
	const fleetReady = useFleetHydrated();
	if (pathname === "/login") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PwaInstallPrompt, {})] });
	if (!fleetReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center rounded-[var(--radius-md)] bg-white px-4 py-3 dark:bg-bg-elevated",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "md" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-40 animate-pulse rounded-full bg-bg-subtle" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-fg-muted",
					children: "Memuat data tersimpan…"
				})
			]
		})
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex items-center justify-center bg-bg px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center rounded-[var(--radius-md)] bg-white px-4 py-3 dark:bg-bg-elevated",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "md" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-40 animate-pulse rounded-full bg-bg-subtle" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-fg-muted",
					children: "Memeriksa sesi…"
				})
			]
		})
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShellChrome, { children }) });
}
/** Sync class `dark` on <html> from persisted theme */
function ThemeProvider({ children }) {
	const theme = useThemeStore((s) => s.theme);
	(0, import_react.useEffect)(() => {
		applyThemeClass(theme);
	}, [theme]);
	(0, import_react.useEffect)(() => {
		const unsub = useThemeStore.persist.onFinishHydration((state) => {
			applyThemeClass(state.theme);
		});
		if (useThemeStore.persist.hasHydrated()) applyThemeClass(useThemeStore.getState().theme);
		return unsub;
	}, []);
	return children;
}
var styles_default = "/assets/styles-BvQrmaGu.css";
var Route$16 = createRootRoute({
	errorComponent: AppErrorComponent,
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=5"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Monitoring pemeliharaan, anggaran, spare part, pajak tahunan, STNK 5 tahunan kendaraan dinas Dishub Provinsi Banten. Bisa diinstal di HP, tablet, dan komputer."
			},
			{
				name: "theme-color",
				content: "#0d7377"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "default"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "PK Dishub Banten"
			},
			{
				name: "application-name",
				content: "PK Dishub Banten"
			},
			{
				name: "author",
				content: "dwirabuana"
			},
			{
				name: "copyright",
				content: APP_COPYRIGHT
			},
			{
				name: "format-detection",
				content: "telephone=no"
			},
			...[]
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "icon",
				href: "/icons/favicon-32.png",
				sizes: "32x32",
				type: "image/png"
			},
			{
				rel: "icon",
				href: "/icons/favicon-16.png",
				sizes: "16x16",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/icons/apple-touch-icon.png",
				sizes: "180x180"
			},
			{
				rel: "mask-icon",
				href: "/icons/icon.svg",
				color: "#0d7377"
			}
		]
	}),
	component: RootComponent
});
function RootComponent() {
	(0, import_react.useEffect)(() => {
		registerServiceWorker();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "id",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "antialiased",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreatedWithGrokBanner, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ThemeProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
					richColors: true,
					position: "top-center",
					closeButton: true,
					className: "!top-[calc(var(--grok-banner-h,0px)+0.75rem)] sm:!top-4 sm:!right-4 sm:!left-auto sm:!translate-x-0"
				})] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$14 = () => import("./routes-DGn-BSi-.mjs");
var Route$15 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./analisis-BA0rDdLq.mjs");
var Route$14 = createFileRoute("/analisis")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./bbm-BTrOjSdS.mjs");
var Route$13 = createFileRoute("/bbm")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./login-BDQpQNEP.mjs");
var Route$12 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./manajemen-BezWMEms.mjs");
var Route$11 = createFileRoute("/manajemen")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./notifikasi-DHX0atam.mjs");
var Route$10 = createFileRoute("/notifikasi")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./pemeliharaan-DF82Yn1r.mjs");
var Route$9 = createFileRoute("/pemeliharaan")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./pimpinan-CwuKHJ_S.mjs");
var Route$8 = createFileRoute("/pimpinan")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./rekap-B25eBzfE.mjs");
var Route$7 = createFileRoute("/rekap")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./subsidi-lSuMIt6h.mjs");
var Route$6 = createFileRoute("/subsidi")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./verifikasi-_AU7AVPX.mjs");
var Route$5 = createFileRoute("/verifikasi")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./kartu-DznPlEmM.mjs");
var Route$4 = createFileRoute("/kartu/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./kendaraan-j3f7DqbF.mjs");
var Route$3 = createFileRoute("/kendaraan/")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./keuangan-jzC3eWQj.mjs");
var Route$2 = createFileRoute("/keuangan/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("../_batchId-CibpmQVx.mjs");
var Route$1 = createFileRoute("/keuangan/$batchId")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var IndexRoute = Route$15.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$16
});
var AnalisisRoute = Route$14.update({
	id: "/analisis",
	path: "/analisis",
	getParentRoute: () => Route$16
});
var BbmRoute = Route$13.update({
	id: "/bbm",
	path: "/bbm",
	getParentRoute: () => Route$16
});
var InputRoute = Route$18.update({
	id: "/input",
	path: "/input",
	getParentRoute: () => Route$16
});
var LoginRoute = Route$12.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$16
});
var ManajemenRoute = Route$11.update({
	id: "/manajemen",
	path: "/manajemen",
	getParentRoute: () => Route$16
});
var NotifikasiRoute = Route$10.update({
	id: "/notifikasi",
	path: "/notifikasi",
	getParentRoute: () => Route$16
});
var PajakStnkRoute = Route$17.update({
	id: "/pajak-stnk",
	path: "/pajak-stnk",
	getParentRoute: () => Route$16
});
var PemeliharaanRoute = Route$9.update({
	id: "/pemeliharaan",
	path: "/pemeliharaan",
	getParentRoute: () => Route$16
});
var PimpinanRoute = Route$8.update({
	id: "/pimpinan",
	path: "/pimpinan",
	getParentRoute: () => Route$16
});
var RekapRoute = Route$7.update({
	id: "/rekap",
	path: "/rekap",
	getParentRoute: () => Route$16
});
var SubsidiRoute = Route$6.update({
	id: "/subsidi",
	path: "/subsidi",
	getParentRoute: () => Route$16
});
var VerifikasiRoute = Route$5.update({
	id: "/verifikasi",
	path: "/verifikasi",
	getParentRoute: () => Route$16
});
var KartuIndexRoute = Route$4.update({
	id: "/kartu/",
	path: "/kartu/",
	getParentRoute: () => Route$16
});
var KartuIdRoute = Route$20.update({
	id: "/kartu/$id",
	path: "/kartu/$id",
	getParentRoute: () => Route$16
});
var KendaraanIndexRoute = Route$3.update({
	id: "/kendaraan/",
	path: "/kendaraan/",
	getParentRoute: () => Route$16
});
var KendaraanIdRoute = Route$19.update({
	id: "/kendaraan/$id",
	path: "/kendaraan/$id",
	getParentRoute: () => Route$16
});
var KeuanganIndexRoute = Route$2.update({
	id: "/keuangan/",
	path: "/keuangan/",
	getParentRoute: () => Route$16
});
var KeuanganBatchIdRoute = Route$1.update({
	id: "/keuangan/$batchId",
	path: "/keuangan/$batchId",
	getParentRoute: () => Route$16
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$16
});
var KeuanganBatchIdIndexRoute = Route$21.update({
	id: "/",
	path: "/",
	getParentRoute: () => KeuanganBatchIdRoute
});
var KeuanganBatchIdRouteChildren = {
	KeuanganBatchIdBuktiRoute: Route$22.update({
		id: "/bukti",
		path: "/bukti",
		getParentRoute: () => KeuanganBatchIdRoute
	}),
	KeuanganBatchIdIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AnalisisRoute,
	BbmRoute,
	InputRoute,
	LoginRoute,
	ManajemenRoute,
	NotifikasiRoute,
	PajakStnkRoute,
	PemeliharaanRoute,
	PimpinanRoute,
	RekapRoute,
	SubsidiRoute,
	VerifikasiRoute,
	KartuIdRoute,
	KendaraanIdRoute,
	KeuanganBatchIdRoute: KeuanganBatchIdRoute._addFileChildren(KeuanganBatchIdRouteChildren),
	KartuIndexRoute,
	KendaraanIndexRoute,
	KeuanganIndexRoute,
	ApiAuthSplatRoute
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent,
		defaultPreload: "intent"
	});
}
export { buildBbmRow as $, CardHeader as A, useFleetHydrated as At, BBM_ALERT_LABELS as B, STATUS_LABELS as Bt, useCurrentUser as C, pkbRowForPlat as Ct, Card as D, sumGroupAnggaran as Dt, upsertServerUsage as E, spareLinesTotal as Et, useCanEdit as F, APP_COPYRIGHT as Ft, OFFICIAL_SVC_PREFIX as G, BBM_JENIS_LIST as H, useIsAdmin as I, APP_NAME as It, PKB_REALISASI_POKOK as J, PAGU_KOMPONEN_LABEL as K, Route$22 as L, APP_ORG as Lt, Route$20 as M, useVehiclesWithStats as Mt, Route$21 as N, waitForPersistWrite as Nt, CardContent as O, summarizeServiceHistory as Ot, useAccess as P, Button as Pt, SERVICE_TYPE_BY_KIND as Q, ALL_SERVICE_TYPES as R, CATEGORY_LABELS as Rt, Route$18 as S, pkbNotaKey as St, Route$19 as T, serviceKindBadgeVariant as Tt, BBM_JENIS_SERVICE as U, BBM_JENIS_LABELS as V, BrandLogos as Vt, OFFICIAL_BBM_PREFIX as W, PKB_REALISASI_TOTAL as X, PKB_REALISASI_SANKSI as Y, SERVICE_KIND_LABELS as Z, markNotificationRead as _, komponenKelebihan as _t, downloadBackupFile as a, emptySpareLine as at, syncMyAccess as b, normalizeSpareLines as bt, rememberLastBackup as c, formatPartLine as ct, Route$17 as d, groupPaguFromUnit as dt, collectTaxAlerts as et, decideUserAccess as f, hitungPaguBbm as ft, markAllNotificationsRead as g, getRouter, isRevisedUsage as gt, listPendingUsers as h, isBbmUsage as ht, buildBackup as i, dueStatusLabel as it, CardTitle as j, useFleetStore as jt, CardDescription as k, usageKomponen as kt, shareOrDownloadBackup as l, getServiceKind as lt, listMyNotifications as m, inferBbmJenisFromUsage as mt, DriveBackupCard as n, computeDefaultDueDates as nt, readBackupFromFile as o, filterVehicles as ot, listAllAppUsers as p, inferBbmJenis as pt, PKB_REALISASI as q, DriveStatusBanner as r, dueCountdownText as rt, readLastBackup as s, findPkbUsage as st, router_Cld6oefr_exports as t, computeDashboard as tt, useCloudSyncInfo as u, getVehicleStats as ut, setAppointedAdmin as v, komponenSisa as vt, useCurrentUserState as w, pkbUnmatched as wt, ThemeToggle as x, officialRekening as xt, setUserRole as y, lineJumlah as yt, ASSET_GROUPS as z, SPARE_PART_OPTIONS as zt };
