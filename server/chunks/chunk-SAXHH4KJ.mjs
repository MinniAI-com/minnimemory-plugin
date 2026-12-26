/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  $brand,
  config
} from "./chunk-SLXWV4XS.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// node_modules/zod/v4/classic/compat.js
var compat_exports = {};
__export(compat_exports, {
  $brand: () => $brand,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodIssueCode: () => ZodIssueCode,
  config: () => config,
  getErrorMap: () => getErrorMap,
  setErrorMap: () => setErrorMap
});
var ZodIssueCode = {
  invalid_type: "invalid_type",
  too_big: "too_big",
  too_small: "too_small",
  invalid_format: "invalid_format",
  not_multiple_of: "not_multiple_of",
  unrecognized_keys: "unrecognized_keys",
  invalid_union: "invalid_union",
  invalid_key: "invalid_key",
  invalid_element: "invalid_element",
  invalid_value: "invalid_value",
  custom: "custom"
};
function setErrorMap(map) {
  config({
    customError: map
  });
}
function getErrorMap() {
  return config().customError;
}
var ZodFirstPartyTypeKind;
/* @__PURE__ */ (function(ZodFirstPartyTypeKind2) {
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));

export {
  ZodIssueCode,
  setErrorMap,
  getErrorMap,
  ZodFirstPartyTypeKind,
  compat_exports
};
