"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentProps,
} from "react";

type Intent = { pathname: string; left: number; top: number };
const ScrollIntentContext = createContext<(intent: Intent | null) => void>(
  () => {},
);

export function NavigationScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pending = useRef<Intent | null>(null);
  const setIntent = useCallback((intent: Intent | null) => {
    pending.current = intent;
  }, []);

  useEffect(() => {
    // A history traversal cancels an in-flight click intent. Next/the browser
    // retain ownership of history scroll snapshots; never set scrollRestoration.
    const cancel = () => {
      pending.current = null;
    };
    window.addEventListener("popstate", cancel);
    return () => window.removeEventListener("popstate", cancel);
  }, []);

  useLayoutEffect(() => {
    const intent = pending.current;
    if (!intent) return;
    pending.current = null;
    if (intent.pathname === pathname) {
      window.scrollTo({
        left: intent.left,
        top: intent.top,
        behavior: "instant",
      });
    }
  }, [pathname]);

  return (
    <ScrollIntentContext.Provider value={setIntent}>
      {children}
    </ScrollIntentContext.Provider>
  );
}

type PortfolioLinkProps = Omit<
  ComponentProps<typeof NextLink>,
  "onNavigate"
> & {
  navigationScroll?: "top" | "preserve";
};

export function PortfolioLink({
  navigationScroll = "top",
  scroll,
  href,
  ...props
}: PortfolioLinkProps) {
  const setIntent = useContext(ScrollIntentContext);
  return (
    <NextLink
      {...props}
      href={href}
      scroll={navigationScroll === "preserve" ? false : scroll}
      onNavigate={(event) => {
        // onNavigate only handles same-tab internal navigation. Modifier clicks,
        // downloads and external links keep Next/browser behavior untouched.
        const target = new URL(
          typeof href === "string" ? href : href.pathname || "/",
          window.location.href,
        );
        setIntent(null);
        if (target.hash || scroll === false) return;
        if (
          target.pathname === window.location.pathname &&
          target.search === window.location.search
        ) {
          event.preventDefault();
          if (navigationScroll === "top") {
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            });
          }
          return;
        }
        setIntent({
          pathname: target.pathname,
          left: navigationScroll === "preserve" ? window.scrollX : 0,
          top: navigationScroll === "preserve" ? window.scrollY : 0,
        });
      }}
    />
  );
}
