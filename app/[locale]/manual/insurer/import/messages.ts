import type { Locale } from "@/lib/i18n"

import { de, type InsurerImportMessages } from "./messages/de"
import { en } from "./messages/en"
import { fr } from "./messages/fr"
import { it } from "./messages/it"
import { uiLabels } from "./ui-labels"

// One file per language (the guide is long); each takes the app's labels so buttons are named as on screen.
export const insurerImportMessages: Record<Locale, InsurerImportMessages> = {
  de: de(uiLabels.de),
  en: en(uiLabels.en),
  fr: fr(uiLabels.fr),
  it: it(uiLabels.it),
}
