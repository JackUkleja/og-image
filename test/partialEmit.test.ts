import { describe, expect, it } from "vitest";
import { VFile } from "vfile";
import type { ChangeEvent, FilePath, ProcessedContent } from "@quartz-community/types";
import { changedPublishedFiles } from "../src/emitter";

const file = (slug: string) => {
  const vfile = new VFile("");
  vfile.data = { slug } as never;
  return vfile;
};
const content = (...files: VFile[]): ProcessedContent[] =>
  files.map((f) => [{ type: "root", children: [] }, f]);
const event = (type: ChangeEvent["type"], f?: VFile): ChangeEvent =>
  ({ type, path: `${f?.data.slug ?? "x"}.md` as FilePath, file: f }) as ChangeEvent;

describe("changedPublishedFiles", () => {
  it("makes images for added and changed pages that are published", () => {
    const a = file("a");
    const b = file("b");
    expect(
      changedPublishedFiles(content(a, b), [event("add", a), event("change", b)]).map(
        (data) => data.slug,
      ),
    ).toEqual(["a", "b"]);
  });

  // while serving, the change events also carry notes the filters removed
  it("skips changed notes that aren't published (drafts, …)", () => {
    const published = file("page");
    const draft = file("draft");
    expect(
      changedPublishedFiles(content(published), [
        event("change", draft),
        event("change", published),
      ]).map((data) => data.slug),
    ).toEqual(["page"]);
  });

  it("skips deleted files", () => {
    const a = file("a");
    expect(changedPublishedFiles(content(a), [event("delete", a), event("delete")])).toEqual([]);
  });
});
