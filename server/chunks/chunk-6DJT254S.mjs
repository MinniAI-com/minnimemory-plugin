/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/surface/modernTransport.ts
var modernTransport_exports = {};
__export(modernTransport_exports, {
  MODERN_REVISION: () => MODERN_REVISION,
  speakModern: () => speakModern
});
var MODERN_REVISION = "2026-07-28";
var KEY = "io.modelcontextprotocol/";
var UNSUPPORTED_VERSION = -32022;
var INVALID_PARAMS = -32602;
var LISTS = /* @__PURE__ */ new Set(["tools/list", "prompts/list"]);
function speakModern(inner, facts) {
  const open = /* @__PURE__ */ new Map();
  const meta = { [`${KEY}serverInfo`]: facts.serverInfo };
  const send = (message) => inner.send({ jsonrpc: "2.0", ...message });
  const refuse = (id, code, message, data) => send({ id, error: { code, message, ...data ? { data } : {} } });
  const outer = {
    start: () => inner.start(),
    close: () => inner.close(),
    send(message, options) {
      const answer = message;
      const method = answer.id === void 0 ? void 0 : open.get(answer.id);
      if (method === void 0 || !("result" in message || "error" in message)) return inner.send(message, options);
      open.delete(answer.id);
      if (!answer.result) return inner.send(message, options);
      const kept = answer.result["_meta"];
      const result = { ...answer.result, resultType: "complete", ...LISTS.has(method) ? { ttlMs: 0, cacheScope: "private" } : {}, _meta: { ...kept, ...meta } };
      return inner.send({ ...message, result }, options);
    }
  };
  inner.onclose = () => outer.onclose?.();
  inner.onerror = (error) => outer.onerror?.(error);
  inner.onmessage = (message, extra) => {
    const pass = () => outer.onmessage?.(message, extra);
    const { id, method, params } = message;
    if (id === void 0 || method === void 0) return pass();
    const version = params?._meta?.[`${KEY}protocolVersion`];
    if (version === void 0 && method !== "server/discover") return pass();
    const capabilities = params?._meta?.[`${KEY}clientCapabilities`];
    if (typeof version !== "string" || typeof capabilities !== "object" || capabilities === null) {
      return void refuse(id, INVALID_PARAMS, `the request's _meta must hold ${KEY}protocolVersion and ${KEY}clientCapabilities (protocol revision ${MODERN_REVISION})`);
    }
    if (version !== MODERN_REVISION) {
      return void refuse(id, UNSUPPORTED_VERSION, `Unsupported protocol version: ${version}`, { supported: [MODERN_REVISION], requested: version });
    }
    if (method === "server/discover") {
      const { capabilities: offered, instructions } = facts;
      return void send({ id, result: { supportedVersions: [MODERN_REVISION], capabilities: offered, instructions, resultType: "complete", ttlMs: 0, cacheScope: "private", _meta: meta } });
    }
    open.set(id, method);
    return pass();
  };
  return outer;
}

export {
  MODERN_REVISION,
  speakModern,
  modernTransport_exports
};
