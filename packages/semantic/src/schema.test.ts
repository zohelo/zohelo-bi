import { describe, expect, it } from "vitest";
import { checkSchema, type JsonSchema } from "./schema";

const schema: JsonSchema = {
  type: "object",
  required: ["id"],
  additionalProperties: false,
  properties: {
    id: { type: "string", pattern: "^[a-z]+$" },
    n: { type: "number" },
    kind: { enum: ["a", "b"] },
    tags: { type: "array", minItems: 1, items: { type: "string" } },
  },
};

const check = (x: unknown) => checkSchema("f.json", x, schema);

describe("checkSchema", () => {
  it("accepts a valid object, with an integer as a number", () => {
    expect(() => check({ id: "x", n: 1, kind: "a", tags: ["t"] })).not.toThrow();
  });

  it.each([
    [{}, "$.id: required property missing"],
    [{ id: 1 }, "$.id: expected string, got integer"],
    [{ id: "X" }, "does not match"],
    [{ id: "x", kind: "c" }, "expected one of a, b"],
    [{ id: "x", tags: [] }, "at least 1 items"],
    [{ id: "x", tags: [2] }, "$.tags[0]"],
    [{ id: "x", extra: 1 }, "property not allowed"],
  ])("rejects %j", (value, message) => {
    expect(() => check(value)).toThrow(message);
  });

  it("fails loudly on a keyword it does not know", () => {
    expect(() => checkSchema("f.json", 1, { maximum: 0 })).toThrow("unsupported keyword maximum");
  });
});
