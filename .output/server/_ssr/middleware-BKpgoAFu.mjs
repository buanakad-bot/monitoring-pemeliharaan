import { t as createMiddleware } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/middleware-BKpgoAFu.js
/**
* Auth middleware for server functions — verified user id (+ optional preview bearer).
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-Ccby4deE.mjs").then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-BFX991kX.mjs");
	const { requireUserId } = await import("./verify.server-Dxe0nN4P.mjs");
	assertSameSiteRequest();
	const bearerToken = context.bearerToken;
	return next({ context: {
		userId: await requireUserId(bearerToken),
		bearerToken
	} });
});
export { authMiddleware as t };
