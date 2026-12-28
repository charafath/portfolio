import { existsSync, readdirSync } from "node:fs";

// Les images PNG de public/captures/ remplacent automatiquement les illustrations.
const captures = existsSync("public/captures") ? readdirSync("public/captures").filter((f) => f.endsWith(".png")) : [];

const attestations = existsSync("public/attestations") ? readdirSync("public/attestations").filter((f) => /\.(pdf|jpe?g|png)$/i.test(f)) : [];

/** Export statique : le dossier `out/` peut être hébergé partout. */
const nextConfig = { output: "export", images: { unoptimized: true }, trailingSlash: true, env: { NEXT_PUBLIC_CAPTURES: captures.join(","), NEXT_PUBLIC_ATTESTATIONS: attestations.join(",") } };
export default nextConfig;
