import { describe, expect, test } from "vitest";
import { decodeEntities, decodeResponse } from "./entities";

describe("decodeEntities", () => {
  test("named entities become characters", () => {
    expect(decodeEntities("enintään 40&nbsp;000 miestä")).toBe("enintään 40\u00a0000 miestä");
    expect(decodeEntities("1&nbsp;400&ndash;1&nbsp;650")).toBe("1\u00a0400\u20131\u00a0650");
    expect(decodeEntities("A &amp; B &lt;ref&gt;")).toBe("A & B <ref>");
  });

  test("numeric entities become characters", () => {
    expect(decodeEntities("&#8211; &#x2014;")).toBe("\u2013 \u2014");
  });

  test("unknown entities and plain ampersands stay as written", () => {
    expect(decodeEntities("&notanentity; AT&T & co")).toBe("&notanentity; AT&T & co");
  });

  test("text is decoded once", () => {
    expect(decodeEntities("&amp;nbsp;")).toBe("&nbsp;");
  });
});

describe("decodeResponse", () => {
  test("decodes nested strings but keeps SQL statements as written", () => {
    const body = {
      blocks: [{ paragraph: { text: "40&nbsp;000" } }],
      sql: [{ label: "article", statement: "SELECT '&nbsp;'" }],
      count: 3,
      empty: null,
    };
    expect(decodeResponse(body)).toEqual({
      blocks: [{ paragraph: { text: "40\u00a0000" } }],
      sql: [{ label: "article", statement: "SELECT '&nbsp;'" }],
      count: 3,
      empty: null,
    });
  });
});
