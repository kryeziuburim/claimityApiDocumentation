import type { Metadata } from "next"

import { Callout, CodeBlock } from "@/components/api/doc-primitives"
import { JsonLd } from "@/components/json-ld"
import { type Locale } from "@/lib/i18n"
import { pageMetadata } from "@/lib/metadata"
import { breadcrumbJsonLd } from "@/lib/structured-data"

import { homeMessages } from "../../../messages"
import { GuideShell, type GuideChapter } from "../../_components/GuideShell"
import {
  Bullets,
  DefTable,
  Figure,
  GuideHelp,
  GuideHero,
  GuideSection,
  Paragraph,
  Rich,
  Steps,
  SubSection,
} from "../../_components/parts"
import { manualMessages } from "../../messages"
import { insurerImportMessages } from "./messages"
import { screenshotSizes, screenshotSrc, type ScreenshotName } from "./screenshots"

type Props = { params: Promise<{ locale: Locale }> }

const PATH = "manual/insurer/import/"

// The query of the screenshots and what the claims system answers; technical text, the same in every language.
const REQUEST_EXAMPLE = `GET https://api.claims-system.example/claims?plate=ZH%20123456`
const ANSWER_EXAMPLE = `{
  "items": [
    {
      "claimNumber": "S-2026-104512",
      "lossDate": "2026-08-12",
      "coverage": "TK",
      "policyHolder": { "name": "Anna Beispiel", "city": "Zürich" },
      "vehicle": { "plate": "ZH 123456", "make": "VW", "model": "Golf" }
    }
  ]
}`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata({ locale, path: PATH, ...insurerImportMessages[locale].meta })
}

export default async function InsurerImportGuidePage({ params }: Props) {
  const { locale } = await params
  const t = insurerImportMessages[locale]
  const manual = manualMessages[locale]

  const chapters: GuideChapter[] = [
    { id: "overview", title: t.overview.title, icon: "overview" },
    { id: "open", title: t.open.title, icon: "settings" },
    {
      id: "connection",
      title: t.connection.title,
      icon: "connection",
      children: [
        { id: "connection-system", title: t.connection.system.title },
        { id: "connection-auth", title: t.connection.auth.title },
        { id: "connection-test", title: t.connection.test.title },
      ],
    },
    {
      id: "query",
      title: t.query.title,
      icon: "search",
      children: [
        { id: "query-basics", title: t.query.basics.title },
        { id: "query-advanced", title: t.query.advanced.title },
        { id: "query-trial", title: t.query.trial.title },
      ],
    },
    {
      id: "mapping",
      title: t.mapping.title,
      icon: "mapping",
      children: [
        { id: "mapping-fields", title: t.mapping.fields.title },
        { id: "mapping-steps", title: t.mapping.steps.title },
        { id: "mapping-values", title: t.mapping.values.title },
        { id: "mapping-selection", title: t.mapping.selection.title },
        { id: "mapping-versions", title: t.mapping.versions.title },
      ],
    },
    { id: "test", title: t.test.title, icon: "test" },
    { id: "import-case", title: t.importCase.title, icon: "download" },
    { id: "faq", title: t.faq.title, icon: "help" },
  ]
  const figure = (name: ScreenshotName, texts: { alt: string; caption: string }) => (
    <Figure
      src={screenshotSrc(locale, name)}
      {...screenshotSizes[locale][name]}
      alt={texts.alt}
      caption={texts.caption}
      enlargeLabel={t.enlarge}
    />
  )
  const subHeading = (text: string) => <h4 className="pt-2 text-sm font-semibold text-foreground">{text}</h4>
  const fieldHead: [string, string] = [t.tableHead.field, t.tableHead.meaning]

  const hero = (
    <GuideHero locale={locale} manualLabel={t.breadcrumbManual} eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
  )

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          locale,
          homeMessages[locale].meta.title,
          { path: "manual/", name: manual.meta.title },
          { path: PATH, name: t.meta.title },
        )}
      />
      <GuideShell locale={locale} navLabel={t.tocTitle} chapters={chapters} hero={hero}>
        <GuideSection id="overview" title={t.overview.title}>
          <Paragraph text={t.overview.blocksIntro} />
          <Bullets items={t.overview.blocks} />
          <Paragraph text={t.overview.flow} />
          <Callout title={t.overview.needsTitle}>
            <ul className="list-disc space-y-2 pl-5">
              {t.overview.needs.map((item) => (
                <li key={item}>
                  <Rich text={item} />
                </li>
              ))}
            </ul>
          </Callout>
        </GuideSection>

        <GuideSection id="open" title={t.open.title} badge={t.badges.admin}>
          <Steps items={t.open.steps} />
          {figure("01-settings-import", t.open.figure)}
          <Paragraph text={t.open.tableIntro} />
          <DefTable head={[t.tableHead.column, t.tableHead.meaning]} rows={t.open.rows} />
          <Bullets items={t.open.more} />
        </GuideSection>

        <GuideSection id="connection" title={t.connection.title} badge={t.badges.technical}>
          <Paragraph text={t.connection.intro} />

          <SubSection id="connection-system" title={t.connection.system.title}>
            <DefTable head={fieldHead} rows={t.connection.system.rows} />
          </SubSection>

          <SubSection id="connection-auth" title={t.connection.auth.title}>
            <Paragraph text={t.connection.auth.intro} />
            <DefTable head={[t.tableHead.kind, t.tableHead.meaning]} rows={t.connection.auth.rows} />
            {figure("02-connection", t.connection.auth.figure)}
            <Paragraph text={t.connection.auth.advanced} />
            <Callout title={t.connection.secretsTitle}>
              <Rich text={t.connection.secrets} />
            </Callout>
          </SubSection>

          <SubSection id="connection-test" title={t.connection.test.title}>
            <Paragraph text={t.connection.test.intro} />
            <DefTable head={[t.tableHead.kind, t.tableHead.result]} rows={t.connection.test.rows} />
            <Paragraph text={t.connection.test.save} />
          </SubSection>
        </GuideSection>

        <GuideSection id="query" title={t.query.title} badge={t.badges.technical}>
          <Paragraph text={t.query.intro} />

          <SubSection id="query-basics" title={t.query.basics.title}>
            <DefTable head={fieldHead} rows={t.query.basics.rows} />
            {figure("03-query", t.query.basics.figure)}
            <Callout title={t.query.basics.placeholdersTitle}>
              <Rich text={t.query.basics.placeholders} />
            </Callout>
          </SubSection>

          <SubSection id="query-advanced" title={t.query.advanced.title}>
            <Paragraph text={t.query.advanced.intro} />
            <DefTable head={fieldHead} rows={t.query.advanced.rows} />
          </SubSection>

          <SubSection id="query-trial" title={t.query.trial.title}>
            <Paragraph text={t.query.trial.intro} />
            <Steps items={t.query.trial.steps} />
            <div className="grid gap-4">
              <CodeBlock title={t.query.trial.requestTitle}>{REQUEST_EXAMPLE}</CodeBlock>
              <CodeBlock title={t.query.trial.answerTitle}>{ANSWER_EXAMPLE}</CodeBlock>
            </div>
            <Paragraph text={t.query.trial.note} />
          </SubSection>
        </GuideSection>

        <GuideSection id="mapping" title={t.mapping.title} badge={t.badges.technical}>
          <Paragraph text={t.mapping.intro} />

          <SubSection id="mapping-fields" title={t.mapping.fields.title}>
            <Paragraph text={t.mapping.fields.layout} />
            {figure("04-mapping", t.mapping.fields.figure)}
            <Steps items={t.mapping.fields.steps} />
            {subHeading(t.mapping.fields.exampleTitle)}
            <Paragraph text={t.mapping.fields.pathNote} />
            <DefTable head={[t.tableHead.path, t.tableHead.target]} rows={t.mapping.fields.exampleRows} mono />
            {subHeading(t.mapping.fields.kindTitle)}
            <DefTable head={[t.tableHead.option, t.tableHead.meaning]} rows={t.mapping.fields.kindRows} />
          </SubSection>

          <SubSection id="mapping-steps" title={t.mapping.steps.title}>
            <Paragraph text={t.mapping.steps.intro} />
            <DefTable head={[t.tableHead.step, t.tableHead.meaning]} rows={t.mapping.steps.rows} mono />
          </SubSection>

          <SubSection id="mapping-values" title={t.mapping.values.title}>
            {subHeading(t.mapping.values.enumTitle)}
            <Paragraph text={t.mapping.values.enumText} />
            {subHeading(t.mapping.values.tablesTitle)}
            <Paragraph text={t.mapping.values.tablesText} />
            <Steps items={t.mapping.values.tableSteps} />
            {figure("05-value-table", t.mapping.values.figure)}
            <Paragraph text={t.mapping.values.tablesNote} />
          </SubSection>

          <SubSection id="mapping-selection" title={t.mapping.selection.title}>
            <Paragraph text={t.mapping.selection.text} />
          </SubSection>

          <SubSection id="mapping-versions" title={t.mapping.versions.title}>
            <Paragraph text={t.mapping.versions.text} />
          </SubSection>
        </GuideSection>

        <GuideSection id="test" title={t.test.title} badge={t.badges.technical}>
          <Paragraph text={t.test.intro} />
          <Steps items={t.test.steps} />
          {figure("06-test", t.test.figure)}
          <Paragraph text={t.test.note} />
        </GuideSection>

        <GuideSection id="import-case" title={t.importCase.title} badge={t.badges.everyone}>
          <Paragraph text={t.importCase.intro} />
          <Steps items={t.importCase.steps} />
          {figure("07-new-case", t.importCase.figureNew)}
          {figure("08-assistant-search", t.importCase.figureSearch)}
          {figure("09-assistant-results", t.importCase.figureResults)}
          {figure("10-prefilled-form", t.importCase.figureForm)}
          <h3 className="text-base font-semibold text-foreground">{t.importCase.notesTitle}</h3>
          <Bullets items={t.importCase.notes} />
        </GuideSection>

        <GuideSection id="faq" title={t.faq.title}>
          <DefTable head={[t.tableHead.problem, t.tableHead.solution]} rows={t.faq.rows} />
        </GuideSection>

        <GuideHelp locale={locale} {...t.help} />
      </GuideShell>
    </>
  )
}
