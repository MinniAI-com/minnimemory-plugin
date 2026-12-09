/* MinniMemoryMCP (c) 2026 MinniAI. Licensed under the Apache License, Version 2.0, see LICENSE. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-MBIO7GT5.mjs";

// node_modules/@modelcontextprotocol/sdk/dist/esm/experimental/tasks/interfaces.js
var interfaces_exports = {};
__export(interfaces_exports, {
  isTerminal: () => isTerminal
});
function isTerminal(status) {
  return status === "completed" || status === "failed" || status === "cancelled";
}

export {
  isTerminal,
  interfaces_exports
};
