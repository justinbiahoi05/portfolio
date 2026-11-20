export const THEME_STORAGE_KEY = "dhh-theme";
export type ThemePreference = "system" | "light" | "dark";
export function isThemePreference(
  value: string | null,
): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}
export function resolveTheme(
  preference: ThemePreference,
  prefersDark: boolean,
) {
  return preference === "system"
    ? prefersDark
      ? "dark"
      : "light"
    : preference;
}

// Runs in <head> before paint. Also handles storage-denied browsers.
export const themeBootstrap = `(function(){var p='system';try{var v=localStorage.getItem('${THEME_STORAGE_KEY}');if(v==='light'||v==='dark'||v==='system')p=v}catch(e){}var d=p==='dark'||(p==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';document.documentElement.dataset.preference=p;document.documentElement.style.colorScheme=d?'dark':'light'})()`;
