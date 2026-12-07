/**
 * next/image custom loader for Cloudinary.
 *
 * Cloudinary resizes and converts images at its CDN edge, so Next never has to
 * run its own /_next/image optimizer (which is currently returning 404 on the
 * IIS deployment). Every candidate width becomes a w_<width> URL with
 * automatic format (AVIF/WebP) and quality.
 *
 * Non-Cloudinary sources (local /images, other hosts) are returned unchanged.
 */
export default function cloudinaryLoader({ src, width, quality }) {
  if (!src) return src;

  const isCloudinary = src.includes("res.cloudinary.com");
  const isUpload = src.includes("/image/upload/");

  if (!isCloudinary || !isUpload) {
    return src;
  }

  const q = quality || "auto";
  const transform = `f_auto,q_${q},c_limit,w_${width}`;

  return src.replace("/image/upload/", `/image/upload/${transform}/`);
}
