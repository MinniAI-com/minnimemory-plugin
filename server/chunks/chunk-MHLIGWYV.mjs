/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  getLiteralValue,
  getObjectShape,
  getRefs,
  isZ4Schema,
  safeParse
} from "./chunk-2QHEKMD6.mjs";
import {
  addErrorMessage,
  defaultOptions,
  getDefaultOptions,
  getRelativePath,
  ignoreOverride,
  jsonDescription,
  parseAnyDef,
  parseArrayDef,
  parseBigintDef,
  parseBooleanDef,
  parseBrandedDef,
  parseCatchDef,
  parseDateDef,
  parseDef,
  parseDefaultDef,
  parseEffectsDef,
  parseEnumDef,
  parseIntersectionDef,
  parseLiteralDef,
  parseMapDef,
  parseNativeEnumDef,
  parseNeverDef,
  parseNullDef,
  parseNullableDef,
  parseNumberDef,
  parseObjectDef,
  parseOptionalDef,
  parsePipelineDef,
  parsePromiseDef,
  parseReadonlyDef,
  parseRecordDef,
  parseSetDef,
  parseStringDef,
  parseTupleDef,
  parseUndefinedDef,
  parseUnionDef,
  parseUnknownDef,
  primitiveMappings,
  selectParser,
  setResponseValueAndErrors,
  zodPatterns
} from "./chunk-MDDJL5TJ.mjs";
import {
  toJSONSchema
} from "./chunk-R5JKIXWY.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// node_modules/zod-to-json-schema/dist/esm/parseTypes.js
var parseTypes_exports = {};

// node_modules/zod-to-json-schema/dist/esm/zodToJsonSchema.js
var zodToJsonSchema_exports = {};
__export(zodToJsonSchema_exports, {
  zodToJsonSchema: () => zodToJsonSchema
});
var zodToJsonSchema = (schema, options) => {
  const refs = getRefs(options);
  let definitions = typeof options === "object" && options.definitions ? Object.entries(options.definitions).reduce((acc, [name2, schema2]) => ({
    ...acc,
    [name2]: parseDef(schema2._def, {
      ...refs,
      currentPath: [...refs.basePath, refs.definitionPath, name2]
    }, true) ?? parseAnyDef(refs)
  }), {}) : void 0;
  const name = typeof options === "string" ? options : options?.nameStrategy === "title" ? void 0 : options?.name;
  const main = parseDef(schema._def, name === void 0 ? refs : {
    ...refs,
    currentPath: [...refs.basePath, refs.definitionPath, name]
  }, false) ?? parseAnyDef(refs);
  const title = typeof options === "object" && options.name !== void 0 && options.nameStrategy === "title" ? options.name : void 0;
  if (title !== void 0) {
    main.title = title;
  }
  if (refs.flags.hasReferencedOpenAiAnyType) {
    if (!definitions) {
      definitions = {};
    }
    if (!definitions[refs.openAiAnyTypeName]) {
      definitions[refs.openAiAnyTypeName] = {
        // Skipping "object" as no properties can be defined and additionalProperties must be "false"
        type: ["string", "number", "integer", "boolean", "array", "null"],
        items: {
          $ref: refs.$refStrategy === "relative" ? "1" : [
            ...refs.basePath,
            refs.definitionPath,
            refs.openAiAnyTypeName
          ].join("/")
        }
      };
    }
  }
  const combined = name === void 0 ? definitions ? {
    ...main,
    [refs.definitionPath]: definitions
  } : main : {
    $ref: [
      ...refs.$refStrategy === "relative" ? [] : refs.basePath,
      refs.definitionPath,
      name
    ].join("/"),
    [refs.definitionPath]: {
      ...definitions,
      [name]: main
    }
  };
  if (refs.target === "jsonSchema7") {
    combined.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (refs.target === "jsonSchema2019-09" || refs.target === "openAi") {
    combined.$schema = "https://json-schema.org/draft/2019-09/schema#";
  }
  if (refs.target === "openAi" && ("anyOf" in combined || "oneOf" in combined || "allOf" in combined || "type" in combined && Array.isArray(combined.type))) {
    console.warn("Warning: OpenAI may not support schemas with unions as roots! Try wrapping it in an object property.");
  }
  return combined;
};

// node_modules/zod-to-json-schema/dist/esm/index.js
var esm_exports = {};
__export(esm_exports, {
  addErrorMessage: () => addErrorMessage,
  default: () => esm_default,
  defaultOptions: () => defaultOptions,
  getDefaultOptions: () => getDefaultOptions,
  getRefs: () => getRefs,
  getRelativePath: () => getRelativePath,
  ignoreOverride: () => ignoreOverride,
  jsonDescription: () => jsonDescription,
  parseAnyDef: () => parseAnyDef,
  parseArrayDef: () => parseArrayDef,
  parseBigintDef: () => parseBigintDef,
  parseBooleanDef: () => parseBooleanDef,
  parseBrandedDef: () => parseBrandedDef,
  parseCatchDef: () => parseCatchDef,
  parseDateDef: () => parseDateDef,
  parseDef: () => parseDef,
  parseDefaultDef: () => parseDefaultDef,
  parseEffectsDef: () => parseEffectsDef,
  parseEnumDef: () => parseEnumDef,
  parseIntersectionDef: () => parseIntersectionDef,
  parseLiteralDef: () => parseLiteralDef,
  parseMapDef: () => parseMapDef,
  parseNativeEnumDef: () => parseNativeEnumDef,
  parseNeverDef: () => parseNeverDef,
  parseNullDef: () => parseNullDef,
  parseNullableDef: () => parseNullableDef,
  parseNumberDef: () => parseNumberDef,
  parseObjectDef: () => parseObjectDef,
  parseOptionalDef: () => parseOptionalDef,
  parsePipelineDef: () => parsePipelineDef,
  parsePromiseDef: () => parsePromiseDef,
  parseReadonlyDef: () => parseReadonlyDef,
  parseRecordDef: () => parseRecordDef,
  parseSetDef: () => parseSetDef,
  parseStringDef: () => parseStringDef,
  parseTupleDef: () => parseTupleDef,
  parseUndefinedDef: () => parseUndefinedDef,
  parseUnionDef: () => parseUnionDef,
  parseUnknownDef: () => parseUnknownDef,
  primitiveMappings: () => primitiveMappings,
  selectParser: () => selectParser,
  setResponseValueAndErrors: () => setResponseValueAndErrors,
  zodPatterns: () => zodPatterns,
  zodToJsonSchema: () => zodToJsonSchema
});
var esm_default = zodToJsonSchema;

// node_modules/@modelcontextprotocol/sdk/dist/esm/server/zod-json-schema-compat.js
var zod_json_schema_compat_exports = {};
__export(zod_json_schema_compat_exports, {
  getMethodLiteral: () => getMethodLiteral,
  parseWithCompat: () => parseWithCompat,
  toJsonSchemaCompat: () => toJsonSchemaCompat
});
function mapMiniTarget(t) {
  if (!t)
    return "draft-7";
  if (t === "jsonSchema7" || t === "draft-7")
    return "draft-7";
  if (t === "jsonSchema2019-09" || t === "draft-2020-12")
    return "draft-2020-12";
  return "draft-7";
}
function toJsonSchemaCompat(schema, opts) {
  if (isZ4Schema(schema)) {
    return toJSONSchema(schema, {
      target: mapMiniTarget(opts?.target),
      io: opts?.pipeStrategy ?? "input"
    });
  }
  return zodToJsonSchema(schema, {
    strictUnions: opts?.strictUnions ?? true,
    pipeStrategy: opts?.pipeStrategy ?? "input"
  });
}
function getMethodLiteral(schema) {
  const shape = getObjectShape(schema);
  const methodSchema = shape?.method;
  if (!methodSchema) {
    throw new Error("Schema is missing a method literal");
  }
  const value = getLiteralValue(methodSchema);
  if (typeof value !== "string") {
    throw new Error("Schema method literal must be a string");
  }
  return value;
}
function parseWithCompat(schema, data) {
  const result = safeParse(schema, data);
  if (!result.success) {
    throw result.error;
  }
  return result.data;
}

export {
  parseTypes_exports,
  zodToJsonSchema_exports,
  esm_exports,
  toJsonSchemaCompat,
  getMethodLiteral,
  parseWithCompat,
  zod_json_schema_compat_exports
};
