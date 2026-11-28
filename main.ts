// TrueTag hand-in program (Node 22, standard library only).
//
// The site itself is the static folder app/ beside this file: plain HTML, CSS
// and ES modules whose deal data lives in app/deals.js, so nothing the page
// runs, styles or shows is fetched from the network. This program's one job
// is to hand that site in: copy app/ and screenshots/ into the output
// directory and write dossier.json there with buildDossier from the vendored
// make.fun library, byte for byte the way the scorer rebuilds it.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps, mirrored so a local run refuses anything the scorer would.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copySite() {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoDir, "app"), join(outputDir, "app"), { recursive: true });
  const shots = join(repoDir, "screenshots");
  if (existsSync(shots)) {
    mkdirSync(join(outputDir, "screenshots"), { recursive: true });
    cpSync(shots, join(outputDir, "screenshots"), { recursive: true });
  }
}

function writeDossier() {
  const dossier = buildDossier(outputDir, DOSSIER_LIMITS);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  return dossier.length;
}

copySite();
const dossierBytes = writeDossier();
console.log(`TrueTag handed in: app/ and screenshots/ copied to ${outputDir}, dossier.json ${dossierBytes} bytes.`);
