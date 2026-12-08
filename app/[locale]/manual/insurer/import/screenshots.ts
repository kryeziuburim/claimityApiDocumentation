// Pixel sizes of the screenshots in public/assets/<locale>/manual/insurer-import/ (they differ per language because
// labels wrap differently). Written by scripts/manual-screenshots/convert.mjs together with the images.
import type { Locale } from "@/lib/i18n"

export const screenshotNames = [
  "01-settings-import",
  "02-connection",
  "03-query",
  "04-mapping",
  "05-value-table",
  "06-test",
  "07-new-case",
  "08-assistant-search",
  "09-assistant-results",
  "10-prefilled-form",
] as const
export type ScreenshotName = (typeof screenshotNames)[number]

export const screenshotSizes: Record<Locale, Record<ScreenshotName, { width: number; height: number }>> = {
  de: {
    "01-settings-import": { width: 1600, height: 839 },
    "02-connection": { width: 1600, height: 1341 },
    "03-query": { width: 1600, height: 1981 },
    "04-mapping": { width: 1600, height: 1109 },
    "05-value-table": { width: 1600, height: 787 },
    "06-test": { width: 1600, height: 1519 },
    "07-new-case": { width: 1600, height: 625 },
    "08-assistant-search": { width: 1600, height: 621 },
    "09-assistant-results": { width: 1600, height: 643 },
    "10-prefilled-form": { width: 1600, height: 1843 },
  },
  en: {
    "01-settings-import": { width: 1600, height: 839 },
    "02-connection": { width: 1600, height: 1341 },
    "03-query": { width: 1600, height: 1981 },
    "04-mapping": { width: 1600, height: 1109 },
    "05-value-table": { width: 1600, height: 787 },
    "06-test": { width: 1600, height: 1519 },
    "07-new-case": { width: 1600, height: 625 },
    "08-assistant-search": { width: 1600, height: 621 },
    "09-assistant-results": { width: 1600, height: 643 },
    "10-prefilled-form": { width: 1600, height: 1843 },
  },
  fr: {
    "01-settings-import": { width: 1600, height: 839 },
    "02-connection": { width: 1600, height: 1341 },
    "03-query": { width: 1600, height: 1981 },
    "04-mapping": { width: 1600, height: 1109 },
    "05-value-table": { width: 1600, height: 787 },
    "06-test": { width: 1600, height: 1519 },
    "07-new-case": { width: 1600, height: 660 },
    "08-assistant-search": { width: 1600, height: 621 },
    "09-assistant-results": { width: 1600, height: 643 },
    "10-prefilled-form": { width: 1600, height: 1843 },
  },
  it: {
    "01-settings-import": { width: 1600, height: 839 },
    "02-connection": { width: 1600, height: 1341 },
    "03-query": { width: 1600, height: 1981 },
    "04-mapping": { width: 1600, height: 1109 },
    "05-value-table": { width: 1600, height: 787 },
    "06-test": { width: 1600, height: 1519 },
    "07-new-case": { width: 1600, height: 625 },
    "08-assistant-search": { width: 1600, height: 621 },
    "09-assistant-results": { width: 1600, height: 643 },
    "10-prefilled-form": { width: 1600, height: 1814 },
  },
}

export function screenshotSrc(locale: Locale, name: ScreenshotName): string {
  return `/assets/${locale}/manual/insurer-import/${name}.webp`
}
