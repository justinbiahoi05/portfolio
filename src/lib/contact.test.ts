import { describe, expect, it } from "vitest";
import { gmailComposeUrl } from "./contact";
describe("email composition", () => {
  it("opens Gmail composition with the exact encoded recipient, without sending", () => {
    const url = new URL(gmailComposeUrl());
    expect(url.origin).toBe("https://mail.google.com");
    expect(url.searchParams.get("to")).toBe("danghoangdanghoang2018@gmail.com");
    expect(url.searchParams.get("view")).toBe("cm");
    expect(url.searchParams.get("fs")).toBe("1");
    expect(url.href).toContain("%40gmail.com");
  });
});
