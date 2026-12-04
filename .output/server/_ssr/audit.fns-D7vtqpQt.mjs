import { t as createSsrRpc } from "./createSsrRpc-DvuSeVIQ.mjs";
import { n as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-BKpgoAFu.mjs";
// node_modules/.nitro/vite/services/ssr/assets/audit.fns-D7vtqpQt.js
var logAudit = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("c39f2675c4d567c7393027fcc971d70d8bb9febb789271abc6d8694d30548bf5"));
var listAuditLogs = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("96397504d040cac811b40fcee05c08c488acfc12f7f4e0592d89e7064f8a871f"));
export { logAudit as n, listAuditLogs as t };
