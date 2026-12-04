import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { N as MailPlus, a as UserCheck, i as UserX, it as CheckCheck, m as Shield, ot as Bell, u as Trash2 } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { o as isAdminEmail, r as ADMIN_EMAILS_LABEL } from "./access-BXlxiK3s.mjs";
import { A as CardHeader, C as useCurrentUser, D as Card, F as useCanEdit, O as CardContent, Pt as Button, Z as SERVICE_KIND_LABELS, _ as markNotificationRead, b as syncMyAccess, f as decideUserAccess, g as markAllNotificationsRead, h as listPendingUsers, j as CardTitle, jt as useFleetStore, k as CardDescription, lt as getServiceKind, m as listMyNotifications, p as listAllAppUsers, v as setAppointedAdmin, y as setUserRole } from "./router-Cld6oefr.mjs";
import { i as formatDateShort, o as formatRp, r as formatDate } from "./format-CiD2fVjb.mjs";
import { i as ROLE_LABELS, n as ASSIGNABLE_ROLES, o as parseRole, r as ROLE_HINTS, t as ACCESS_STATUS_LABELS } from "./roles-54jjZvxM.mjs";
import { a as removeRegisteredEmail, i as registerEmailByAdmin, n as listRegisteredEmails } from "./email-login.fns-CtkcMlFS.mjs";
import { t as Badge } from "./badge-3Q_xYORV.mjs";
import { t as Input } from "./input-BmiNQN5T.mjs";
import { t as Label } from "./label-5tlPGta7.mjs";
import { t as RevisiLink } from "./revisi-link-CUJScslN.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as listAuditLogs } from "./audit.fns-D7vtqpQt.mjs";
import { n as cn } from "./anggaran-year-Bh9zDz2w.mjs";
// node_modules/.nitro/vite/services/ssr/assets/notifikasi-DHX0atam.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RecentInputsCard({ limit = 20 }) {
	const usages = useFleetStore((s) => s.usages);
	const vehicles = useFleetStore((s) => s.vehicles);
	const canEdit = useCanEdit();
	const map = new Map(vehicles.map((v) => [v.id, v]));
	const recent = [...usages].sort((a, b) => (b.updatedAt || b.createdAt || b.tanggal).localeCompare(a.updatedAt || a.createdAt || a.tanggal)).slice(0, limit);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
		className: "pb-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Penginputan terakhir"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
				usages.length,
				" catatan di perangkat · ",
				recent.length,
				" terbaru"
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/input",
				className: "text-xs font-medium text-accent hover:underline",
				children: "Input baru →"
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
		className: "divide-y divide-border",
		children: [recent.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-6 text-center text-sm text-fg-muted",
			children: "Belum ada penginputan."
		}), recent.map((u) => {
			const v = map.get(u.vehicleId);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "-mx-1 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-xs)] px-1 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/kendaraan/$id",
					params: { id: u.vehicleId },
					className: "min-w-0 flex-1 hover:underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-sm font-medium",
						children: [
							v?.plat ?? "Unit",
							" · ",
							u.jenisServis
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-fg-muted",
						children: [
							formatDateShort(u.tanggal),
							u.nomorNota ? ` · ${u.nomorNota}` : "",
							` · ${SERVICE_KIND_LABELS[getServiceKind(u)]}`,
							u.revisedAt ? " · direvisi" : ""
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold tabular",
						children: formatRp(u.biaya)
					}), canEdit && getServiceKind(u) !== "pajak" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevisiLink, { usageId: u.id })]
				})]
			}, u.id);
		})]
	})] });
}
function NotifikasiPage() {
	const user = useCurrentUser();
	const [access, setAccess] = (0, import_react.useState)(null);
	const [notifs, setNotifs] = (0, import_react.useState)([]);
	const [pending, setPending] = (0, import_react.useState)([]);
	const [allUsers, setAllUsers] = (0, import_react.useState)([]);
	const [registered, setRegistered] = (0, import_react.useState)([]);
	const [audits, setAudits] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [regEmail, setRegEmail] = (0, import_react.useState)("");
	const [regName, setRegName] = (0, import_react.useState)("");
	const [regBusy, setRegBusy] = (0, import_react.useState)(false);
	const isAdmin = Boolean(access?.isAdmin) || isAdminEmail(user?.primaryEmail) || isAdminEmail(access?.email);
	const reload = (0, import_react.useCallback)(async () => {
		setLoading(true);
		try {
			const snap = await syncMyAccess();
			setAccess(snap);
			const admin = snap.isAdmin || isAdminEmail(snap.email) || isAdminEmail(user?.primaryEmail);
			const [n, p, a, r, auditsList] = await Promise.all([
				listMyNotifications(),
				admin ? listPendingUsers() : Promise.resolve([]),
				admin ? listAllAppUsers() : Promise.resolve([]),
				admin ? listRegisteredEmails() : Promise.resolve([]),
				admin ? listAuditLogs() : Promise.resolve([])
			]);
			setNotifs(n);
			setPending(p);
			setAllUsers(a);
			setRegistered(r);
			setAudits(auditsList);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Gagal memuat notifikasi");
		} finally {
			setLoading(false);
		}
	}, [user?.primaryEmail]);
	(0, import_react.useEffect)(() => {
		reload();
	}, [reload]);
	async function handleDecide(userId, decision) {
		try {
			await decideUserAccess({ data: {
				userId,
				decision
			} });
			toast.success(decision === "approved" ? "User disetujui" : "User ditolak");
			await reload();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Gagal memutuskan akses");
		}
	}
	async function handleAppointAdmin(email, makeAdmin) {
		try {
			await setAppointedAdmin({ data: {
				email,
				makeAdmin
			} });
			await setUserRole({ data: {
				email,
				role: makeAdmin ? "admin" : "viewer"
			} });
			toast.success(makeAdmin ? `${email} dijadikan admin` : `Admin dicabut dari ${email}`);
			await reload();
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Gagal mengubah admin");
		}
	}
	async function handleRead(id) {
		try {
			await markNotificationRead({ data: { id } });
			setNotifs((prev) => prev.map((n) => n.id === id ? {
				...n,
				isRead: true
			} : n));
		} catch {}
	}
	async function handleReadAll() {
		try {
			await markAllNotificationsRead();
			setNotifs((prev) => prev.map((n) => ({
				...n,
				isRead: true
			})));
			toast.success("Semua ditandai dibaca");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Gagal");
		}
	}
	async function handleRegisterEmail(e) {
		e.preventDefault();
		if (!regEmail.trim()) {
			toast.error("Isi email");
			return;
		}
		setRegBusy(true);
		try {
			await registerEmailByAdmin({ data: {
				email: regEmail.trim(),
				name: regName.trim() || void 0
			} });
			toast.success("Email didaftarkan", { description: `${regEmail.trim().toLowerCase()} sudah bisa login (password dari admin)` });
			setRegEmail("");
			setRegName("");
			await reload();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Gagal mendaftarkan email");
		} finally {
			setRegBusy(false);
		}
	}
	async function handleRemoveEmail(email) {
		if (!window.confirm(`Hapus ${email} dari daftar login?`)) return;
		try {
			await removeRegisteredEmail({ data: { email } });
			toast.success("Email dihapus dari daftar");
			await reload();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Gagal menghapus");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-wider text-accent",
						children: "Akses"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-1 text-2xl font-semibold tracking-tight flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-6 text-accent" }), "Notifikasi"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-fg-muted",
						children: ["Penginputan terakhir, ", isAdmin ? "akses user, dan notifikasi sistem" : "status akses, dan notifikasi sistem"]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => void reload(),
						disabled: loading,
						children: "Muat ulang"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => void handleReadAll(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "size-4" }), "Tandai semua dibaca"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecentInputsCard, { limit: 20 }),
			isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-accent/30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailPlus, { className: "size-4 text-accent" }), "Daftarkan email login"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
					"Hanya email yang terdaftar di sini (atau admin",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ADMIN_EMAILS_LABEL }),
					") yang boleh masuk dengan email + password. Password aplikasi tidak ditampilkan di layar — sampaikan langsung ke pegawai."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (ev) => void handleRegisterEmail(ev),
						className: "grid gap-3 sm:grid-cols-[1fr_1fr_auto]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "reg-email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "reg-email",
									type: "email",
									placeholder: "pegawai@email.com",
									value: regEmail,
									onChange: (ev) => setRegEmail(ev.target.value),
									disabled: regBusy
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "reg-name",
									children: "Nama (opsional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "reg-name",
									placeholder: "Nama pegawai",
									value: regName,
									onChange: (ev) => setRegName(ev.target.value),
									disabled: regBusy
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									variant: "accent",
									className: "w-full sm:w-auto",
									disabled: regBusy,
									children: regBusy ? "Menyimpan…" : "Daftarkan"
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-[var(--radius-md)] border border-border divide-y divide-border",
						children: registered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-3 py-4 text-sm text-fg-muted",
							children: "Belum ada email terdaftar. Tambahkan email pegawai di atas."
						}) : registered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 px-3 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5 text-sm font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: r.name && !/^admin$/i.test(r.name.trim()) ? r.name : r.email.split("@")[0]
										}), isAdminEmail(r.email) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "info",
											children: "Super Admin"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-fg-muted truncate",
										children: r.email
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-fg-subtle",
										children: ["Didaftar ", formatDate(r.createdAt)]
									})
								]
							}), !isAdminEmail(r.email) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => void handleRemoveEmail(r.email),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" }), "Hapus"]
							})]
						}, r.email))
					})]
				})]
			}),
			isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-accent/30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-4 text-accent" }), "Persetujuan user Google baru"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Login Google baru tidak langsung masuk. Setujui atau tolak di sini. Setelah disetujui, email itu juga bisa dipakai login dengan password aplikasi." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "space-y-3",
					children: pending.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg-muted py-2",
						children: "Tidak ada permintaan tertunda."
					}) : pending.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 rounded-[var(--radius-md)] border border-border bg-bg p-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [u.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: u.image,
								alt: "",
								className: "size-10 rounded-full object-cover border border-border"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-10 rounded-full bg-bg-subtle flex items-center justify-center text-xs font-semibold text-fg-muted",
								children: (u.name || u.email || "?").slice(0, 2).toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold truncate",
										children: u.name || "Tanpa nama"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-fg-muted truncate",
										children: u.email
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-fg-subtle",
										children: ["Daftar ", formatDate(u.createdAt)]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "accent",
								onClick: () => void handleDecide(u.userId, "approved"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "size-4" }), "Setujui"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => void handleDecide(u.userId, "rejected"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "size-4" }), "Tolak"]
							})]
						})]
					}, u.userId))
				})]
			}),
			isAdmin && allUsers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Semua pengguna & peran"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [allUsers.length, " akun. Admin utama terkunci Super Admin. User lain bisa diubah perannya dari menu di kanan."] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 rounded-[var(--radius-md)] border border-border bg-bg-subtle/50 p-3 text-[11px] text-fg-muted sm:grid-cols-2",
					children: [ASSIGNABLE_ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-medium text-fg",
							children: [ROLE_LABELS[r], ":"]
						}),
						" ",
						ROLE_HINTS[r]
					] }, r)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "sm:col-span-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-medium text-fg",
								children: [ROLE_LABELS.super_admin, ":"]
							}),
							" ",
							ROLE_HINTS.super_admin,
							" · hanya ",
							ADMIN_EMAILS_LABEL
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: allUsers.map((u) => {
						const seed = isAdminEmail(u.email);
						const role = seed ? "super_admin" : parseRole(u.role);
						const displayName = u.name && !/^admin$/i.test(u.name.trim()) ? u.name : u.email.split("@")[0];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 py-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium truncate",
										children: displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-fg-muted truncate",
										children: u.email
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: role === "super_admin" || role === "admin" ? "info" : role === "viewer" || role === "pimpinan" || role === "auditor" ? "default" : "accent",
										children: ROLE_LABELS[role]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: u.status === "approved" ? "success" : u.status === "pending" ? "warning" : "danger",
										children: ACCESS_STATUS_LABELS[u.status] ?? u.status
									})]
								}),
								!seed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => void handleAppointAdmin(u.email, false),
										children: "Cabut admin"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "accent",
										onClick: () => void handleAppointAdmin(u.email, true),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-3.5" }), "Jadikan admin"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: "h-9 rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-2 text-xs",
										value: role,
										"aria-label": `Peran ${u.email}`,
										onChange: (e) => {
											const next = e.target.value;
											(async () => {
												try {
													await setUserRole({ data: {
														email: u.email,
														role: next
													} });
													toast.success(`${u.email} → ${ROLE_LABELS[next]}`);
													await reload();
												} catch (err) {
													toast.error(err instanceof Error ? err.message : "Gagal");
												}
											})();
										},
										children: ASSIGNABLE_ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: r,
											children: ROLE_LABELS[r]
										}, r))
									})]
								})
							]
						}, u.userId);
					})
				})]
			})] }),
			isAdmin && audits.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Jejak audit"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Perubahan penting terakhir" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "space-y-0 divide-y divide-border",
				children: audits.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-medium",
						children: [row.action, row.entityId ? ` · ${row.entityId}` : ""]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-fg-muted",
						children: [
							row.userEmail || row.userId || "—",
							" · ",
							formatDate(row.createdAt)
						]
					})]
				}, row.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-base",
				children: "Kotak masuk"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [notifs.filter((n) => !n.isRead).length, " belum dibaca"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "space-y-0 divide-y divide-border",
				children: [
					loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-sm text-fg-muted",
						children: "Memuat…"
					}),
					!loading && notifs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-sm text-fg-muted",
						children: "Belum ada notifikasi."
					}),
					notifs.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void handleRead(n.id),
						className: cn("w-full text-left py-3 px-1 transition-colors hover:bg-bg-subtle/50 rounded-sm", !n.isRead && "bg-accent-soft/30"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-fg",
										children: n.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-fg-muted mt-0.5",
										children: n.body
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-fg-subtle mt-1",
										children: formatDate(n.createdAt)
									})
								]
							}), !n.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 size-2 shrink-0 rounded-full bg-accent" })]
						})
					}, n.id))
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-fg-subtle text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-accent hover:underline",
					children: "Kembali ke dashboard"
				})
			})
		]
	});
}
export { NotifikasiPage as component };
