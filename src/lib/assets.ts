/**
 * Local media under /public. Update filenames here when you add or replace files.
 */

export const backgrounds = [
  "/backgrounds/02C79544-7BC1-44B9-B23E-FAEC7EF4867D.PNG",
  "/backgrounds/237E59BE-BCDD-4F74-B1C8-E96692AD0AE4.PNG",
  "/backgrounds/593A521C-6B40-4B8C-844C-E2793800D505.PNG",
] as const;

/** Full-bleed hero — storefront / exterior */
export const heroBackground = "/hero.png";

/** Brand mark — dark artwork; use `brightness-0 invert` on dark backgrounds */
export const siteLogo = "/logo.png";

/** Menu section desktop texture (terrazzo / stone) */
export const menuSectionBackground = backgrounds[0];

/** Dark slat texture — nav, CTAs, footer, gallery */
export const darkUiBackground = backgrounds[1];

/**
 * Bump when you replace files under /public/dividers/ without renaming (cache bust).
 */
export const DIVIDER_ASSET_VERSION = "4";

export const dividers = [
  `/dividers/0892595C-87BF-41D6-BA28-AB39F8D65846.PNG?v=${DIVIDER_ASSET_VERSION}`,
  `/dividers/B04208D8-094C-41C1-9578-CC3594FB2928.PNG?v=${DIVIDER_ASSET_VERSION}`,
] as const;

export const paintings = [
  "/paintings/00B984FF-507E-4CC4-BE6D-4701B8F1BBCD.jpg",
  "/paintings/988C48C3-D655-4EB7-B0C8-974FC5276922.jpg",
] as const;

/** Food & dining photography for gallery */
export const foodGallery = [
  "/food-assets/2025-05-08-a.jpg",
  "/food-assets/2025-05-08.jpg",
  "/food-assets/2025-06-10-a.jpg",
  "/food-assets/2025-06-10-c.jpg",
  "/food-assets/2025-06-10-d.jpg",
  "/food-assets/2025-06-10-e.jpg",
  "/food-assets/2025-06-10-f.jpg",
  "/food-assets/2025-06-10.jpg",
  "/food-assets/unnamed-h.jpg",
] as const;

export function absolutePublicUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!base) return null;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
