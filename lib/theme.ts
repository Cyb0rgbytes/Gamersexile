/** localStorage key for the saved theme (listed in the Cookie Policy). */
export const THEME_KEY = "ge_theme";

/** Runs in <head> before first paint: saved choice, else the OS preference. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){}})()`;
