import { useLocation } from "@solidjs/router";
import { basePath } from "./base";

/** Current route path without the base path or a trailing slash ("/" for the homepage).
 *  On the 404 page this is the prerendered "/404", not the visited URL — hydration
 *  doesn't redo attributes, so nothing is marked current there. Don't "fix" that. */
export function useCurrentPath(): () => string {
  const location = useLocation();
  return () => {
    let p = location.pathname;
    if (basePath && p.startsWith(basePath)) p = p.slice(basePath.length);
    p = p.replace(/\/+$/, "");
    return p || "/";
  };
}

/** aria-current for a nav link: "page" on that page, "true" inside its section, else nothing. */
export function navCurrent(href: string, current: string): "page" | "true" | undefined {
  if (href === current) return "page";
  if (href !== "/" && current.startsWith(href + "/")) return "true";
  return undefined;
}
