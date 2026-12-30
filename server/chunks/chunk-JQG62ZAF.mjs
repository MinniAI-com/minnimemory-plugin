/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/audit/policy.ts
var policy_exports = {};
__export(policy_exports, {
  MAX_PATTERN_CHARS: () => MAX_PATTERN_CHARS,
  PolicyError: () => PolicyError,
  collapse: () => collapse,
  loadPolicy: () => loadPolicy,
  parsePolicy: () => parsePolicy
});
import fs from "node:fs";
var PolicyError = class extends Error {
};
var MAX_FILE_BYTES = 256 * 1024;
var MAX_ENTRIES = 200;
var MAX_PATTERN_CHARS = 200;
var MAX_TEXT_CHARS = 1e3;
var MAX_TOKENS = 1e6;
var MAX_ACCEPT = 10;
var ID = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
function isObj(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function onlyKeys(o, allowed, where) {
  for (const key of Object.keys(o)) {
    if (key === "regex") {
      throw new PolicyError(
        `${where}: "regex" is not supported; a banned pattern is plain text, matched ignoring case and spacing. List each variant as its own entry`
      );
    }
    if (!allowed.includes(key)) throw new PolicyError(`${where}: unknown key "${key}"`);
  }
}
function text(o, key, where, max, optional = false) {
  const v = o[key];
  if (v === void 0 && optional) return void 0;
  if (typeof v !== "string" || collapse(v) === "") throw new PolicyError(`${where}.${key} must be non-empty text`);
  if (v.length > max) throw new PolicyError(`${where}.${key} is over ${max} characters`);
  return v;
}
function tokens(o, key) {
  const v = o[key];
  if (v === void 0) return void 0;
  if (typeof v !== "number" || !Number.isInteger(v) || v <= 0 || v > MAX_TOKENS) {
    throw new PolicyError(`budgets.${key} must be a whole number of tokens from 1 to ${MAX_TOKENS.toLocaleString("en-US")}`);
  }
  return v;
}
function entries(o, key) {
  const v = o[key];
  if (v === void 0) return [];
  if (!Array.isArray(v)) throw new PolicyError(`${key} must be a list`);
  if (v.length > MAX_ENTRIES) throw new PolicyError(`${key} has more than ${MAX_ENTRIES} entries`);
  const ids = /* @__PURE__ */ new Set();
  return v.map((e, i) => {
    const where = `${key}[${i}]`;
    if (!isObj(e)) throw new PolicyError(`${where} must be an object`);
    const id = e["id"];
    if (typeof id !== "string" || !ID.test(id)) throw new PolicyError(`${where}.id must be a short name of letters, digits, "-", "_" or "."`);
    if (ids.has(id)) throw new PolicyError(`${where}.id "${id}" is used twice`);
    ids.add(id);
    return e;
  });
}
function parsePolicy(raw) {
  if (!isObj(raw)) throw new PolicyError("the policy must be a JSON object");
  onlyKeys(raw, ["budgets", "required", "banned", "fleet_duplicates"], "policy");
  const b = raw["budgets"] ?? {};
  if (!isObj(b)) throw new PolicyError("budgets must be an object");
  onlyKeys(b, ["always_on_tokens", "on_demand_file_tokens"], "budgets");
  const required = entries(raw, "required").map((e, i) => {
    const where = `required[${i}]`;
    onlyKeys(e, ["id", "text", "section", "accept"], where);
    const rule = {
      id: e["id"],
      text: text(e, "text", where, MAX_TEXT_CHARS),
      section: text(e, "section", where, MAX_PATTERN_CHARS)
    };
    const accept = e["accept"];
    if (accept !== void 0) {
      const ok = Array.isArray(accept) && accept.length <= MAX_ACCEPT && accept.every((a) => typeof a === "string" && collapse(a) !== "" && a.length <= MAX_PATTERN_CHARS);
      if (!ok) throw new PolicyError(`${where}.accept must be a list of at most ${MAX_ACCEPT} phrases, each non-empty text of at most ${MAX_PATTERN_CHARS} characters`);
      rule.accept = accept;
    }
    return rule;
  });
  const banned = entries(raw, "banned").map((e, i) => {
    const where = `banned[${i}]`;
    onlyKeys(e, ["id", "pattern", "reason", "replace_with", "strict"], where);
    const rule = { id: e["id"], pattern: text(e, "pattern", where, MAX_PATTERN_CHARS) };
    const reason = text(e, "reason", where, MAX_PATTERN_CHARS, true);
    if (reason !== void 0) rule.reason = reason;
    if (e["replace_with"] !== void 0) {
      const r = e["replace_with"];
      if (typeof r !== "string" || r.length > MAX_PATTERN_CHARS) throw new PolicyError(`${where}.replace_with must be text of at most ${MAX_PATTERN_CHARS} characters`);
      rule.replace_with = r;
    }
    if (e["strict"] !== void 0) {
      if (typeof e["strict"] !== "boolean") throw new PolicyError(`${where}.strict must be true or false`);
      rule.strict = e["strict"];
    }
    return rule;
  });
  const fleet = raw["fleet_duplicates"] ?? false;
  if (typeof fleet !== "boolean") throw new PolicyError("fleet_duplicates must be true or false");
  const budgets = {};
  const always = tokens(b, "always_on_tokens");
  const onDemand = tokens(b, "on_demand_file_tokens");
  if (always !== void 0) budgets.always_on_tokens = always;
  if (onDemand !== void 0) budgets.on_demand_file_tokens = onDemand;
  return { budgets, required, banned, fleet_duplicates: fleet };
}
function loadPolicy(file) {
  let size;
  try {
    size = fs.statSync(file).size;
  } catch {
    throw new PolicyError(`no policy file at ${file}`);
  }
  if (size > MAX_FILE_BYTES) throw new PolicyError(`the policy file is over ${MAX_FILE_BYTES / 1024} KB`);
  let raw;
  try {
    raw = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    throw new PolicyError("the policy file is not valid JSON");
  }
  return parsePolicy(raw);
}
function collapse(s) {
  return s.replace(/\s+/g, " ").trim();
}

export {
  PolicyError,
  loadPolicy,
  collapse,
  policy_exports
};
