// Pixel sizes of the screenshots in public/assets/<locale>/manual/expert-export/ (they differ per language because
// labels wrap differently). Written by scripts/manual-screenshots/convert.mjs together with the images.
import type { Locale } from "@/lib/i18n"

export const screenshotNames = [
  "01-settings-exports",
  "02-form-basics",
  "03-format-documents",
  "04-template",
  "05-preview",
  "06-target",
  "07-readback",
  "08-case-export-button",
  "09-export-dialog",
  "10-external-references",
  "11-report-import",
] as const
export type ScreenshotName = (typeof screenshotNames)[number]

export const screenshotSizes: Record<Locale, Record<ScreenshotName, { width: number; height: number }>> = {
  de: {
    "01-settings-exports": { width: 1600, height: 621 },
    "02-form-basics": { width: 1600, height: 775 },
    "03-format-documents": { width: 1600, height: 719 },
    "04-template": { width: 1600, height: 1586 },
    "05-preview": { width: 1600, height: 971 },
    "06-target": { width: 1600, height: 1904 },
    "07-readback": { width: 1600, height: 1644 },
    "08-case-export-button": { width: 1600, height: 982 },
    "09-export-dialog": { width: 1344, height: 476 },
    "10-external-references": { width: 1600, height: 204 },
    "11-report-import": { width: 1600, height: 179 },
  },
  en: {
    "01-settings-exports": { width: 1600, height: 621 },
    "02-form-basics": { width: 1600, height: 775 },
    "03-format-documents": { width: 1600, height: 687 },
    "04-template": { width: 1600, height: 1586 },
    "05-preview": { width: 1600, height: 971 },
    "06-target": { width: 1600, height: 1872 },
    "07-readback": { width: 1600, height: 1644 },
    "08-case-export-button": { width: 1600, height: 959 },
    "09-export-dialog": { width: 1344, height: 476 },
    "10-external-references": { width: 1600, height: 204 },
    "11-report-import": { width: 1600, height: 179 },
  },
  fr: {
    "01-settings-exports": { width: 1600, height: 621 },
    "02-form-basics": { width: 1600, height: 775 },
    "03-format-documents": { width: 1600, height: 719 },
    "04-template": { width: 1600, height: 1586 },
    "05-preview": { width: 1600, height: 971 },
    "06-target": { width: 1600, height: 1904 },
    "07-readback": { width: 1600, height: 1644 },
    "08-case-export-button": { width: 1600, height: 959 },
    "09-export-dialog": { width: 1344, height: 476 },
    "10-external-references": { width: 1600, height: 204 },
    "11-report-import": { width: 1600, height: 179 },
  },
  it: {
    "01-settings-exports": { width: 1600, height: 621 },
    "02-form-basics": { width: 1600, height: 775 },
    "03-format-documents": { width: 1600, height: 671 },
    "04-template": { width: 1600, height: 1586 },
    "05-preview": { width: 1600, height: 971 },
    "06-target": { width: 1600, height: 1904 },
    "07-readback": { width: 1600, height: 1644 },
    "08-case-export-button": { width: 1600, height: 1031 },
    "09-export-dialog": { width: 1344, height: 476 },
    "10-external-references": { width: 1600, height: 204 },
    "11-report-import": { width: 1600, height: 179 },
  },
}

export function screenshotSrc(locale: Locale, name: ScreenshotName): string {
  return `/assets/${locale}/manual/expert-export/${name}.webp`
}
