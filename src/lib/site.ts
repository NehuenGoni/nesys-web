export const site = {
  name: "Nesys",
  tagline: "Software que sostiene.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nesys.com.ar",
  trickappUrl: process.env.NEXT_PUBLIC_TRICKAPP_URL || "https://trick-app.com",
  email: "hola@nesys.com.ar",
} as const;
