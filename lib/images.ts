const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const folder = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER ?? "fame-luxury";

export function isCloudinaryEnabled(): boolean {
  return Boolean(cloudName);
}

export function getCloudinaryFolder(): string {
  return folder;
}

export function cloudinaryPublicId(...segments: string[]): string {
  return [folder, ...segments].join("/");
}

export function cloudinaryUrl(
  publicId: string,
  options: { width?: number; quality?: number | "auto" } = {},
): string {
  if (!cloudName) return "";

  const transforms = ["f_auto", "c_limit"];
  if (options.width) transforms.push(`w_${options.width}`);
  transforms.push(`q_${options.quality ?? "auto"}`);

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms.join(",")}/${publicId}`;
}

export const heroImage = isCloudinaryEnabled()
  ? cloudinaryPublicId("hero")
  : "/hero-supercar.webp";

/** Champagne studio shots with plates removed. */
const carImageFileSlugs: Record<string, string> = {
  "lamborghini-huracan-evo-spyder-blue": "lamborghini-huracan-evo-spyder-blue-champagne",
  "lamborghini-huracan-evo-spyder-black": "lamborghini-huracan-evo-spyder-black-champagne",
  "lamborghini-huracan-evo-coupe-red": "lamborghini-huracan-evo-coupe-red-champagne",
  "lamborghini-urus-gray-2021": "lamborghini-urus-gray-2021-champagne",
  "lamborghini-urus-silver-2022": "lamborghini-urus-silver-2022-champagne",
  "lamborghini-urus-black-2021": "lamborghini-urus-black-2021-champagne",
  "mercedes-g63-black-matte": "mercedes-g63-black-matte-champagne",
  "mercedes-g63-black": "mercedes-g63-black-champagne",
  "mercedes-g63-matte-black": "mercedes-g63-matte-black-champagne",
  "mercedes-g63-gray": "mercedes-g63-gray-champagne",
  "mercedes-g63-gray-matte": "mercedes-g63-gray-matte-champagne",
  "mercedes-g63-white": "mercedes-g63-white-champagne",
  "brabus-g-blue-carbon": "brabus-g-blue-carbon-champagne",
  "brabus-rocket-900-gray": "brabus-rocket-900-gray-champagne",
  "porsche-911-gt3-black-matte": "porsche-911-gt3-black-matte-champagne",
  "ferrari-f8-tributo-red": "ferrari-f8-tributo-red-champagne",
  "ferrari-roma-red": "ferrari-roma-red-champagne",
  "gmc-yukon-denali-black": "gmc-yukon-denali-black-champagne",
};

export function getCarImage(slug: string): string {
  const fileSlug = carImageFileSlugs[slug] ?? slug;
  if (isCloudinaryEnabled()) {
    return cloudinaryPublicId("cars", fileSlug);
  }
  return `/cars/${fileSlug}.webp`;
}

export function getSiteLogo(): string {
  return "/logo.webp";
}

/** Resolve legacy blog/car paths to Cloudinary public IDs or local paths. */
export function resolveImageSrc(src: string): string {
  const carMatch = src.match(/^\/cars\/(.+)\.webp$/);
  if (carMatch) {
    return getCarImage(carMatch[1]);
  }

  if (src === "/hero.webp" || src === "/hero-supercar.webp") {
    return heroImage;
  }

  if (src === "/logo.webp" || src === "/logo.svg" || src === "/logo.png") {
    return getSiteLogo();
  }

  return src;
}
