// @vitest-environment jsdom
import "@/test/setup";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResumeLink } from "./ResumeLink";

describe("resume links", () => {
  it("provides the real PDF download when present", () => {
    render(<ResumeLink locale="en" available />);
    expect(
      screen.getByRole("link", { name: "Download resume" }),
    ).toHaveAttribute("href", "/resume.pdf");
    expect(
      screen.getByRole("link", { name: "Download resume" }),
    ).toHaveAttribute("download");
  });
  it("routes to a localized explanation when the PDF is absent", () => {
    render(<ResumeLink locale="vi" available={false} />);
    const link = screen.getByRole("link", { name: "Tải CV" });
    expect(link).toHaveAttribute("href", "/vi/resume");
    expect(link).not.toHaveAttribute("download");
  });
});
