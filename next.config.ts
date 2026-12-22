import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy compatible with the actual implementation:
 *  - Next.js injects inline bootstrap scripts, so script-src needs 'unsafe-inline' (no nonce pipeline
 *    is used because static rendering is preferred). Tighten with nonces if pages become dynamic.
 *  - Fonts are self-hosted, there are no third-party scripts, images or analytics.
 *  - worker/blob allowances are for WebGL (three.js) only.
 *  - frame-ancestors defaults to self + https so hosted previews can embed the site. Set
 *    CSP_FRAME_ANCESTORS="'none'" (or a specific origin) in production to forbid framing.
 */
const frameAncestors = process.env.CSP_FRAME_ANCESTORS || "'self' https:";

const csp = [
  "default-src 'self'",
  // 'wasm-unsafe-eval' lets the meshopt decoder (3D models) compile WebAssembly; it does not allow JS eval.
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  // blob: lets GLTFLoader decode textures embedded in the 3D models (in-memory only, no network origin).
  `connect-src 'self' blob:${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
      {
        // Model filenames are content-hashed, so they never change in place.
        source: "/models/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
