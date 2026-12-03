import localFont from "next/font/local";

export const dm_mono_init = localFont({
  src: [
    { path: "./font-assets/dm-mono-300.woff2", weight: "300" },
    { path: "./font-assets/dm-mono-400.woff2", weight: "400" },
    { path: "./font-assets/dm-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-dm-mono",
});
export const dm_mono = dm_mono_init.variable;

export const dm_sans_init = localFont({
  src: [
    { path: "./font-assets/dm-sans-100-900.woff2", weight: "100 900" },
  ],
  variable: "--font-dm-sans",
});
export const dm_sans = dm_sans_init.variable;

export const sono_init = localFont({
  src: [
    { path: "./font-assets/sono-200-700.woff2", weight: "200 700" },
  ],
  variable: "--font-sono",
});
export const sono = sono_init.variable;

export const ibm_plex_mono_init = localFont({
  src: [
    { path: "./font-assets/ibm-plex-mono-300.woff2", weight: "300" },
    { path: "./font-assets/ibm-plex-mono-400.woff2", weight: "400" },
    { path: "./font-assets/ibm-plex-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-ibm-plex-mono",
});
export const ibm_plex_mono = ibm_plex_mono_init.variable;

export const ibm_plex_sans_init = localFont({
  src: [
    { path: "./font-assets/ibm-plex-sans-100-700.woff2", weight: "100 700" },
  ],
  variable: "--font-ibm-plex-sans",
});
export const ibm_plex_sans = ibm_plex_sans_init.variable;
