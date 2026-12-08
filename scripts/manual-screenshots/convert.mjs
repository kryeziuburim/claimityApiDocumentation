// Turns the raw PNGs of the capture scripts into the WebP files of the guides and rewrites each guide's
// screenshots.ts with their sizes. All guides by default; or name them: convert.mjs insurer-import
import fs from "node:fs"
import path from "node:path"

import { DOCS, frontendRequire, GUIDES, LOCALES, WORK, writeFormatted } from "./common.mjs"

const sharp = frontendRequire("sharp")
const asked = process.argv.slice(2)
const unknown = asked.filter((g) => !GUIDES[g])
if (unknown.length) throw new Error(`Unknown guide: ${unknown.join(", ")} (known: ${Object.keys(GUIDES).join(", ")})`)

for (const guide of asked.length ? asked : Object.keys(GUIDES)) {
  const { dir, assets } = GUIDES[guide]
  const sizes = {}
  let names = []
  let total = 0

  for (const locale of LOCALES) {
    const source = path.join(WORK, guide, locale)
    const target = path.join(DOCS, "public", "assets", locale, "manual", assets)
    const files = fs.existsSync(source)
      ? fs
          .readdirSync(source)
          .filter((f) => /^\d\d-.*\.png$/.test(f))
          .sort()
      : []
    if (files.length === 0) throw new Error(`No screenshots for "${locale}" in ${source}; run capture-${guide}.mjs.`)
    fs.mkdirSync(target, { recursive: true })
    sizes[locale] = {}
    for (const file of files) {
      const name = file.replace(/\.png$/, "")
      // Captured at double density; 1600 px keeps text sharp at the 800 px the page shows.
      const info = await sharp(path.join(source, file))
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 84 })
        .toFile(path.join(target, `${name}.webp`))
      sizes[locale][name] = { width: info.width, height: info.height }
      total += info.size
    }
    if (names.length && names.join() !== Object.keys(sizes[locale]).join()) {
      throw new Error(`${guide}: "${locale}" has a different set of screenshots than "${LOCALES[0]}".`)
    }
    names = Object.keys(sizes[locale])
    // An image the guide no longer has would stay in the published site otherwise.
    for (const old of fs.readdirSync(target)) {
      if (old.endsWith(".webp") && !names.includes(old.replace(/\.webp$/, ""))) fs.rmSync(path.join(target, old))
    }
  }

  let out =
    `// Pixel sizes of the screenshots in public/assets/<locale>/manual/${assets}/ (they differ per language because\n` +
    "// labels wrap differently). Written by scripts/manual-screenshots/convert.mjs together with the images.\n" +
    'import type { Locale } from "@/lib/i18n"\n\n'
  out += `export const screenshotNames = ${JSON.stringify(names)} as const\n`
  out += "export type ScreenshotName = (typeof screenshotNames)[number]\n\n"
  out += "export const screenshotSizes: Record<Locale, Record<ScreenshotName, { width: number; height: number }>> = {\n"
  for (const locale of LOCALES) {
    out += `  ${locale}: {\n`
    for (const name of names)
      out += `    "${name}": { width: ${sizes[locale][name].width}, height: ${sizes[locale][name].height} },\n`
    out += "  },\n"
  }
  out += "}\n\nexport function screenshotSrc(locale: Locale, name: ScreenshotName): string {\n"
  out += `  return \`/assets/\${locale}/manual/${assets}/\${name}.webp\`\n}\n`
  await writeFormatted(path.join(dir, "screenshots.ts"), out)
  console.log(`${guide}: ${names.length} screenshots x ${LOCALES.length} languages, ${Math.round(total / 1024)} KB`)
}
