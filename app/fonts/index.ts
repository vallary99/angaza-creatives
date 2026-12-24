import localFont from "next/font/local";

/* Served from this site and preloaded. The "ext" files load only when a name uses letters such as ĩ or ũ. */
const sans = localFont({ src: "./dm-sans-latin-wght-normal.woff2", weight: "100 1000", variable: "--font-dm", display: "swap", adjustFontFallback: "Arial" });
const display = localFont({ src: "./playfair-display-latin-wght-normal.woff2", weight: "400 900", variable: "--font-playfair", display: "swap", adjustFontFallback: "Times New Roman" });
const sansExt = localFont({ src: "./dm-sans-latin-ext-wght-normal.woff2", weight: "100 1000", variable: "--font-dm-ext", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF" }] });
const displayExt = localFont({ src: "./playfair-display-latin-ext-wght-normal.woff2", weight: "400 900", variable: "--font-playfair-ext", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF" }] });

export const fontVariables = [sans, display, sansExt, displayExt].map((f) => f.variable).join(" ");
