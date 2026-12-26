/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/compile/tokenizer.ts
var tokenizer_exports = {};
__export(tokenizer_exports, {
  TOKENIZER_ID: () => TOKENIZER_ID,
  estimateTokens: () => estimateTokens,
  formatTokens: () => formatTokens
});
var TOKENIZER_ID = "approx-v2";
var RE_PIECES = /\s+|[A-Za-z]+|[0-9]+|[^\sA-Za-z0-9]/g;
var CALIBRATION = 1.05;
function estimateTokens(text) {
  if (!text) return 0;
  const pieces = text.match(RE_PIECES);
  if (!pieces) return 0;
  let tokens = 0;
  let previousSymbol = null;
  for (const piece of pieces) {
    const first = piece.charCodeAt(0);
    if (piece.trimStart() === "") {
      for (let i = 0; i < piece.length; i++) {
        if (piece.charCodeAt(i) === 10) tokens++;
      }
      previousSymbol = null;
      continue;
    }
    if (first >= 65 && first <= 90 || first >= 97 && first <= 122) {
      tokens += 1 + Math.floor(Math.max(0, piece.length - 7) / 5);
      previousSymbol = null;
      continue;
    }
    if (first >= 48 && first <= 57) {
      tokens += Math.ceil(piece.length / 3);
      previousSymbol = null;
      continue;
    }
    tokens += previousSymbol === piece ? 0.35 : 0.7;
    previousSymbol = piece;
  }
  return Math.round(tokens * CALIBRATION);
}
function formatTokens(n) {
  return n.toLocaleString("en-US");
}

export {
  TOKENIZER_ID,
  estimateTokens,
  formatTokens,
  tokenizer_exports
};
