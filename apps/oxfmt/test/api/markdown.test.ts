// JHPATCH: Tests of the fork's markdown options
import { expect, it } from "vitest";
import { format } from "../../dist/index.js";

it("applies markdown.lazyCodeSpanContinuation", async () => {
  const source = "- a `b\n  c` d\n";
  expect((await format("a.md", source)).code).toBe(source);
  const result = await format("a.md", source, { markdown: { lazyCodeSpanContinuation: true } });
  expect(result.errors).toStrictEqual([]);
  expect(result.code).toBe("- a `b\nc` d\n");
});
