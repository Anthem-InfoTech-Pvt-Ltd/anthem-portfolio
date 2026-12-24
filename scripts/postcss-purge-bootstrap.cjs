/**
 * Drops unused rules from app/assets/scss/style.scss in production builds.
 *
 * That one file holds Bootstrap plus spacing classes in 5px steps for every
 * breakpoint: 630 KB, of which the site uses about a third. All other CSS is left alone.
 *
 * If a Bootstrap class works in `npm run dev` but not after a build, its name is
 * probably assembled at runtime: add a pattern for it to `safelist`.
 */
const purgeCss = require("@fullhuman/postcss-purgecss")({
  content: [
    "./{app,components,container,partials,data,lib,utils}/**/*.{js,jsx,ts,tsx,json}",
    "./public/data/**/*.json",
  ],
  defaultExtractor: (text) => text.match(/[\w/:%-]+/g) ?? [],
  safelist: {
    standard: [/^(html|body)$/],
    greedy: [
      // react-bootstrap and reactstrap build these names from props
      /^(btn|modal|offcanvas|collaps|dropdown|navbar|nav|tab|accordion|progress|alert|spinner|badge|card|table|form|input-group|carousel|pagination|page|list-group|tooltip|popover|toast)(-|$|ing|e)/,
      /^bs-(tooltip|popover)/,
      /^(col|row|row-cols|container|fade|show|active|disabled)(-|$)/,
      /^(bg|text|border)-(primary|secondary|success|danger|warning|info|light|dark|white|muted)$/,
      // Added by scripts at runtime
      /^(swiper|aos|modal-video|swal2)/,
      // Assembled in our own components
      /^is-/, /^shape-/, /^nav-style-/, /^nav-position-/, /^dot-style-/, /^dot-position-/, /^gradient-/, /^background-/, /^custom-background/,
    ],
  },
});

const plugin = () => ({
  postcssPlugin: "purge-bootstrap",
  OnceExit(root, helpers) {
    const file = (root.source?.input.file ?? "").replace(/\\/g, "/");
    if (file.endsWith("app/assets/scss/style.scss")) return purgeCss.OnceExit(root, helpers);
  },
});
plugin.postcss = true;
module.exports = plugin;
