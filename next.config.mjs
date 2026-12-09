import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build-time defaults so a deploy without dashboard env vars still works.
  // Real values in Vercel Project Settings override these.
  env: {
    NEXT_PUBLIC_API_URL:
      process.env.NEXT_PUBLIC_API_URL ?? "https://anthemwebsiteapi.workanthem.com",
    NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL:
      process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL ??
      "https://res.cloudinary.com/dzmfvr3dm/image/upload",
    NEXT_PUBLIC_CLOUDINARY_VIDEO_BASE_URL:
      process.env.NEXT_PUBLIC_CLOUDINARY_VIDEO_BASE_URL ??
      "https://res.cloudinary.com/dzmfvr3dm/video/upload",
    NEXT_PUBLIC_CLOUDINARY_GalleryIMAGE_BASE_URL:
      process.env.NEXT_PUBLIC_CLOUDINARY_GalleryIMAGE_BASE_URL ??
      "https://res.cloudinary.com/dzmfvr3dm/image/upload/images/gallery",
    NEXT_PUBLIC_URL: process.env.NEXT_PUBLIC_URL ?? "",
    NEXT_PUBLIC_URL_CONTENT:
      process.env.NEXT_PUBLIC_URL_CONTENT ?? "https://antheminfotech.com",
    NEXT_PUBLIC_CANONICAL_URL:
      process.env.NEXT_PUBLIC_CANONICAL_URL ?? "https://antheminfotech.com",
    // Legacy CRA-style variables used by older components; without these the
    // image paths become "undefined/images/...".
    PUBLIC_URL: process.env.PUBLIC_URL ?? "",
    REACT_APP_PUBLIC_URL: process.env.REACT_APP_PUBLIC_URL ?? "",
    REACT_APP_PUBLIC_API_URL:
      process.env.REACT_APP_PUBLIC_API_URL ??
      "https://anthemwebsiteapi.workanthem.com",
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'node_modules')],
    silenceDeprecations: [
      'import',              // @import deprecation warnings
      'global-builtin',      // mix(), unit() jaise global functions
      'color-functions',     // red(), green(), blue() color functions
      'if-function',         // Sass if() syntax
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "management.workanthem.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
