import { createElement } from "react";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: ({ children }) => createElement("h2", null, children),
  h3: ({ children }) => createElement("h3", null, children),
  a: ({ children, href }) =>
    createElement(
      "a",
      {
        href,
        ...(href?.startsWith("https://")
          ? { target: "_blank", rel: "noreferrer" }
          : {}),
      },
      children,
    ),
};
