// Shared setup of the screenshot scripts for the manual pages. See README.md in this folder.
import fs from "node:fs"
import { createRequire } from "node:module"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import * as prettier from "prettier"

const here = path.dirname(fileURLToPath(import.meta.url))

/** Root of this help-site repository. */
export const DOCS = path.resolve(here, "../..")
/** The guides with screenshots: `dir` holds the page (ui-labels.ts, screenshots.ts), `assets` names the image folder. */
export const GUIDES = {
  "expert-export": { dir: path.join(DOCS, "app", "[locale]", "manual", "expert", "export"), assets: "expert-export" },
  "insurer-import": {
    dir: path.join(DOCS, "app", "[locale]", "manual", "insurer", "import"),
    assets: "insurer-import",
  },
}
export const LOCALES = ["de", "en", "fr", "it"]

/** Where the Claimity web app runs (local stack). Never point this at production. */
export const ORIGIN = process.env.CLAIMITY_URL ?? "http://localhost:3000"

/** Raw PNGs and the bundled app messages; outside the repository so lint and format never see them. */
export const WORK = path.join(os.tmpdir(), "claimity-manual-screenshots")
fs.mkdirSync(WORK, { recursive: true })

/** Folder of a guide's raw PNGs in one language (created on first use). */
export function workDir(guide, locale) {
  const dir = path.join(WORK, guide, locale)
  fs.mkdirSync(dir, { recursive: true })
  return dir
}

/** apps/frontend of the Claimity web app: source of the UI labels, the login session and the image tools. */
export const FRONTEND = (() => {
  const dir = process.env.CLAIMITY_FRONTEND_DIR
  if (!dir || !fs.existsSync(path.join(dir, "src", "i18n", "locales"))) {
    throw new Error("Set CLAIMITY_FRONTEND_DIR to the apps/frontend folder of the Claimity web app (see README.md).")
  }
  return path.resolve(dir)
})()

/** require() that resolves packages from the web app's node_modules (esbuild, sharp are not installed here). */
export const frontendRequire = createRequire(path.join(FRONTEND, "package.json"))

/** The web app's messages of all four languages, bundled from its TypeScript locale files. */
export async function loadAppMessages() {
  const outfile = path.join(WORK, "app-messages.cjs")
  const entry = LOCALES.map((l) => `export { messages as ${l} } from "./src/i18n/locales/${l}"`).join("\n")
  await frontendRequire("esbuild").build({
    stdin: { contents: entry, resolveDir: FRONTEND, loader: "ts" },
    bundle: true,
    format: "cjs",
    platform: "node",
    outfile,
    tsconfig: path.join(FRONTEND, "tsconfig.json"),
    logLevel: "error",
  })
  return createRequire(import.meta.url)(outfile)
}

/** Writes a generated source file in the repository's code style, so `npm run format:check` stays green. */
export async function writeFormatted(file, source) {
  const options = await prettier.resolveConfig(file)
  fs.writeFileSync(file, await prettier.format(source, { ...options, filepath: file }))
}

export function localesFromArgs() {
  const asked = process.argv.slice(2)
  const unknown = asked.filter((l) => !LOCALES.includes(l))
  if (unknown.length) throw new Error(`Unknown language: ${unknown.join(", ")} (known: ${LOCALES.join(", ")})`)
  return asked.length ? asked : LOCALES
}
