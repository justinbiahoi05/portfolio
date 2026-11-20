import { beforeEach, describe, expect, it, vi } from "vitest";
import { access, readFile } from "node:fs/promises";
import { hasResume } from "./resume";

vi.mock("node:fs/promises", () => ({ access: vi.fn(), readFile: vi.fn() }));
describe("resume availability", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });
  it("recognizes a supplied PDF", async () => {
    vi.mocked(access).mockResolvedValue(undefined);
    vi.mocked(readFile).mockResolvedValue(
      Buffer.from("%PDF-1.7 supplied document"),
    );
    expect(await hasResume()).toBe(true);
  });
  it("hides downloads if the file is missing or is not a PDF", async () => {
    vi.mocked(access).mockRejectedValueOnce(new Error("ENOENT"));
    expect(await hasResume()).toBe(false);
    vi.mocked(access).mockResolvedValue(undefined);
    vi.mocked(readFile).mockResolvedValue(Buffer.from("not a resume"));
    expect(await hasResume()).toBe(false);
  });
});
