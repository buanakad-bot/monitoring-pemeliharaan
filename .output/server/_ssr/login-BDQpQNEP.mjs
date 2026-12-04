import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Navigate, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as Mail, R as KeyRound } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as signIn, r as isGrokOAuthAvailable, t as authClient } from "./client-Ccby4deE.mjs";
import { i as GROK_PROVIDERS } from "./server-BwJaQz24.mjs";
import { A as CardHeader, D as Card, Ft as APP_COPYRIGHT, It as APP_NAME, Lt as APP_ORG, O as CardContent, Pt as Button, Vt as BrandLogos, j as CardTitle, k as CardDescription, w as useCurrentUserState, x as ThemeToggle } from "./router-Cld6oefr.mjs";
import { r as prepareEmailPasswordLogin } from "./email-login.fns-CtkcMlFS.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { t as Label } from "./label-5tlPGta7.mjs";
import { t as anggaranYearLabel } from "./anggaran-year-Bh9zDz2w.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-BDQpQNEP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lobby_dishub_default = "/assets/lobby-dishub-7Law6kqk.jpg";
function LoginPage() {
	const navigate = useNavigate();
	const { user, isPending } = useCurrentUserState();
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [emailBusy, setEmailBusy] = (0, import_react.useState)(false);
	const showGoogleOAuth = isGrokOAuthAvailable();
	if (!isPending && user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	async function handleSignIn(providerId, label) {
		if (busyId || emailBusy) return;
		setBusyId(providerId);
		try {
			await signIn(providerId, {
				callbackURL: "/",
				errorCallbackURL: "/login"
			});
		} catch (e) {
			const msg = e instanceof Error ? e.message : "Gagal masuk";
			toast.error(`Login ${label} gagal`, { description: /pop-up|popup/i.test(msg) ? "Izinkan pop-up di browser, lalu coba lagi." : msg });
		} finally {
			setBusyId(null);
		}
	}
	async function handleEmailLogin(e) {
		e.preventDefault();
		if (emailBusy || busyId) return;
		const em = email.trim();
		if (!em) {
			toast.error("Isi email terlebih dahulu");
			return;
		}
		if (!password) {
			toast.error("Isi password");
			return;
		}
		setEmailBusy(true);
		try {
			await prepareEmailPasswordLogin({ data: {
				email: em,
				password
			} });
			const { error } = await authClient.signIn.email({
				email: em.trim().toLowerCase(),
				password,
				callbackURL: "/"
			});
			if (error) throw new Error(error.message ?? "Gagal masuk dengan email");
			toast.success("Berhasil masuk");
			try {
				await authClient.getSession();
			} catch {}
			await navigate({ to: "/" });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Login email gagal");
		} finally {
			setEmailBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative z-0 min-h-[calc(100dvh-var(--grok-banner-h,0px))] flex flex-col items-center justify-center bg-[#0b2a2e] px-4 py-8 sm:py-10 pb-[max(2rem,env(safe-area-inset-bottom))] overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: lobby_dishub_default,
				alt: "Lobby Dinas Perhubungan Provinsi Banten",
				className: "pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_70%]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-[#041c22]/50 via-[#041c22]/25 to-[#041c22]/82" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-3 right-3 sm:top-4 sm:right-4 z-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 sm:mb-8 flex flex-col items-center text-center w-full max-w-md relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 sm:gap-3 rounded-[var(--radius-lg)] border border-white/25 bg-white/85 px-4 sm:px-5 py-3 shadow-lg backdrop-blur-md",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogos, { size: "lg" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-xs font-medium uppercase tracking-wider text-[#b7f0e4] drop-shadow",
						children: APP_ORG
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 text-lg font-semibold tracking-tight text-white sm:text-2xl leading-snug px-1 drop-shadow-md",
						children: "Pemeliharaan Kendaraan Dinas Perhubungan Provinsi Banten"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-sm text-sm text-white/85 px-2 drop-shadow",
						children: showGoogleOAuth ? "Masuk dengan email yang didaftarkan admin, atau Google. Akun Google baru menunggu persetujuan admin." : "Masuk dengan email dan password yang diberikan admin."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "w-full max-w-sm shadow-xl relative z-20 isolate bg-white/93 dark:bg-zinc-950/80 backdrop-blur-md border-white/30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "text-center space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-lg",
						children: "Masuk ke Aplikasi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: showGoogleOAuth ? "Email yang didaftarkan admin, atau Google (akun baru menunggu persetujuan)" : "Gunakan email terdaftar atau email admin untuk masuk" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "space-y-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (ev) => void handleEmailLogin(ev),
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "login-email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "login-email",
										type: "email",
										autoComplete: "username",
										placeholder: "nama@email.com",
										className: "pl-9",
										value: email,
										onChange: (ev) => setEmail(ev.target.value),
										disabled: emailBusy
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "login-password",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "login-password",
										type: "password",
										autoComplete: "current-password",
										placeholder: "Masukkan password",
										className: "pl-9",
										value: password,
										onChange: (ev) => setPassword(ev.target.value),
										disabled: emailBusy
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "accent",
								className: "w-full h-11",
								disabled: emailBusy || busyId !== null,
								children: emailBusy ? "Memverifikasi…" : "Masuk dengan Email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-center text-fg-subtle leading-snug",
								children: "Email harus sudah didaftarkan admin. Password diberikan oleh admin."
							})
						]
					}), showGoogleOAuth ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative py-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 flex items-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-full border-t border-border" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative flex justify-center text-[11px] uppercase tracking-wide",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-bg-elevated px-2 text-fg-subtle",
								children: "atau"
							})
						})]
					}), GROK_PROVIDERS.filter((p) => p.idp === "google" || p.providerId === "grok-google").map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						className: "w-full h-11 text-sm relative z-20 pointer-events-auto cursor-pointer select-none",
						disabled: busyId !== null || emailBusy,
						onClick: (ev) => {
							ev.preventDefault();
							ev.stopPropagation();
							handleSignIn(p.providerId, p.label);
						},
						onPointerDown: (ev) => {
							ev.stopPropagation();
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, {}), busyId === p.providerId ? "Membuka login…" : `Lanjutkan dengan ${p.label}`]
					}, p.providerId))] }) : null] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 sm:mt-8 text-center text-[11px] text-white/75 max-w-xs px-2 relative z-10 drop-shadow",
				children: [anggaranYearLabel(), " · Dinas Perhubungan Provinsi Banten"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-[10px] text-white/60 max-w-xs relative z-10",
				children: APP_NAME
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-center text-[10px] tracking-wide text-white/55 relative z-10",
				children: APP_COPYRIGHT
			})
		]
	});
}
function GoogleIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "size-4 shrink-0",
		viewBox: "0 0 24 24",
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "currentColor",
				d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "currentColor",
				d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "currentColor",
				d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "currentColor",
				d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
			})
		]
	});
}
export { LoginPage as component };
