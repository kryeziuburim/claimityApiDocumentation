import type { Metadata } from "next"
import { Callout, CodeBlock } from "@/components/api/doc-primitives"
import { JsonLd } from "@/components/json-ld"
import { type Locale } from "@/lib/i18n"
import { pageMetadata } from "@/lib/metadata"
import { breadcrumbJsonLd } from "@/lib/structured-data"

import { homeMessages } from "../../../messages"
import { manualMessages } from "../../messages"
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
import { expertExportMessages } from "./messages"
import { screenshotSizes, screenshotSrc, type ScreenshotName } from "./screenshots"

type Props = { params: Promise<{ locale: Locale }> }

const PATH = "manual/expert/export/"

// The template of the screenshots and what it produces; technical text, the same in every language.
const TEMPLATE_EXAMPLE = `{
  "claim": "{{claim.externalKey}}",
  "org": "{{claim.orgDisplayName}}",
  "policy": "{{payload.policyNumber}}",
  "name": "{{payload.insured.name}}",
  "date": "{{dateFormat(dateParse(payload.incidentDate), "dd.MM.yyyy")}}"
}`
const TEMPLATE_RESULT = `{
  "claim": "CLM-2026-00083",
  "org": "Muster Versicherung AG",
  "policy": "S-2026-104512",
  "name": "Anna Beispiel",
  "date": "12.08.2026"
}`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata({ locale, path: PATH, ...expertExportMessages[locale].meta })
}

export default async function ExpertExportGuidePage({ params }: Props) {
  const { locale } = await params
  const t = expertExportMessages[locale]
  const manual = manualMessages[locale]

  const chapters: GuideChapter[] = [
    { id: "overview", title: t.overview.title, icon: "overview" },
    { id: "forms", title: t.forms.title, icon: "list" },
    {
      id: "create",
      title: t.create.title,
      icon: "edit",
      children: [
        { id: "create-basics", title: t.create.basics.title },
        { id: "create-format", title: t.create.format.title },
        { id: "create-template", title: t.create.template.title },
        { id: "create-preview", title: t.create.preview.title },
        { id: "create-save", title: t.create.save.title },
      ],
    },
    {
      id: "api",
      title: t.api.title,
      icon: "send",
      children: [
        { id: "api-target", title: t.api.target.title },
        { id: "api-readback", title: t.api.readback.title },
      ],
    },
    { id: "export-case", title: t.exportCase.title, icon: "download" },
    { id: "references", title: t.references.title, icon: "link" },
    { id: "fetch-report", title: t.fetchReport.title, icon: "refresh" },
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
  const fieldHead: [string, string] = [t.tableHead.field, t.tableHead.meaning]
  const optionHead: [string, string] = [t.tableHead.option, t.tableHead.meaning]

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
          <Paragraph text={t.overview.channelsIntro} />
          <Bullets items={t.overview.channels} />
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

        <GuideSection id="forms" title={t.forms.title} badge={t.badges.admin}>
          <Steps items={t.forms.steps} />
          {figure("01-settings-exports", t.forms.figure)}
        </GuideSection>

        <GuideSection id="create" title={t.create.title} badge={t.badges.admin}>
          <Paragraph text={t.create.intro} />

          <SubSection id="create-basics" title={t.create.basics.title}>
            <DefTable head={fieldHead} rows={t.create.basics.rows} />
            {figure("02-form-basics", t.create.basics.figure)}
          </SubSection>

          <SubSection id="create-format" title={t.create.format.title}>
            <DefTable head={fieldHead} rows={t.create.format.rows} />
            <DefTable head={optionHead} rows={t.create.format.strategyRows} />
            <Paragraph text={t.create.format.privacy} />
            {figure("03-format-documents", t.create.format.figure)}
          </SubSection>

          <SubSection id="create-template" title={t.create.template.title}>
            <Paragraph text={t.create.template.intro} />
            <Steps items={t.create.template.steps} />
            {figure("04-template", t.create.template.figure)}
            <div className="grid gap-4">
              <CodeBlock title={t.create.template.exampleTitle}>{TEMPLATE_EXAMPLE}</CodeBlock>
              <CodeBlock title={t.create.template.resultTitle}>{TEMPLATE_RESULT}</CodeBlock>
            </div>
            <DefTable head={fieldHead} rows={t.create.template.placeholderRows} mono />
            <h4 className="pt-2 text-sm font-semibold text-foreground">{t.create.template.functionsTitle}</h4>
            <Paragraph text={t.create.template.functionsIntro} />
            <DefTable head={[t.tableHead.func, t.tableHead.meaning]} rows={t.create.template.functionRows} mono />
            <Callout title={t.create.template.enumNoteTitle}>
              <Rich text={t.create.template.enumNote} />
            </Callout>
          </SubSection>

          <SubSection id="create-preview" title={t.create.preview.title}>
            <Paragraph text={t.create.preview.intro} />
            <Steps items={t.create.preview.steps} />
            {figure("05-preview", t.create.preview.figure)}
          </SubSection>

          <SubSection id="create-save" title={t.create.save.title}>
            <Paragraph text={t.create.save.text} />
          </SubSection>
        </GuideSection>

        <GuideSection id="api" title={t.api.title} badge={t.badges.technical}>
          <Paragraph text={t.api.intro} />

          <SubSection id="api-target" title={t.api.target.title}>
            <Paragraph text={t.api.target.intro} />
            <DefTable head={fieldHead} rows={t.api.target.rows} />
            {figure("06-target", t.api.target.figure)}
            <Callout title={t.api.target.secretsTitle}>{t.api.target.secrets}</Callout>
            <h4 className="pt-2 text-sm font-semibold text-foreground">{t.api.target.moreTitle}</h4>
            <Bullets items={t.api.target.more} />
            <h4 className="pt-2 text-sm font-semibold text-foreground">{t.api.target.testTitle}</h4>
            <Paragraph text={t.api.target.test} />
          </SubSection>

          <SubSection id="api-readback" title={t.api.readback.title}>
            <Paragraph text={t.api.readback.intro} />
            <DefTable head={fieldHead} rows={t.api.readback.rows} />
            <Paragraph text={t.api.readback.presets} />
            {figure("07-readback", t.api.readback.figure)}
            <Callout title={t.api.readback.scheduleTitle}>{t.api.readback.schedule}</Callout>
          </SubSection>
        </GuideSection>

        <GuideSection id="export-case" title={t.exportCase.title} badge={t.badges.everyone}>
          <Steps items={t.exportCase.steps} />
          {figure("08-case-export-button", t.exportCase.figureButton)}
          {figure("09-export-dialog", t.exportCase.figureDialog)}
          <h3 className="text-base font-semibold text-foreground">{t.exportCase.resultTitle}</h3>
          <Bullets items={t.exportCase.results} />
          <Bullets items={t.exportCase.hints} />
          <Callout title={t.exportCase.againTitle}>
            <Rich text={t.exportCase.again} />
          </Callout>
        </GuideSection>

        <GuideSection id="references" title={t.references.title} badge={t.badges.everyone}>
          <Paragraph text={t.references.intro} />
          {figure("10-external-references", t.references.figure)}
          <DefTable head={optionHead} rows={t.references.rows} />
          <Paragraph text={t.references.poll} />
          <Callout title={t.references.resendTitle}>
            <Rich text={t.references.resend} />
          </Callout>
        </GuideSection>

        <GuideSection id="fetch-report" title={t.fetchReport.title} badge={t.badges.everyone}>
          <Paragraph text={t.fetchReport.intro} />
          {figure("11-report-import", t.fetchReport.figure)}
          <DefTable head={optionHead} rows={t.fetchReport.rows} />
          <h3 className="text-base font-semibold text-foreground">{t.fetchReport.rulesTitle}</h3>
          <Bullets items={t.fetchReport.rules} />
        </GuideSection>

        <GuideSection id="faq" title={t.faq.title}>
          <DefTable head={[t.tableHead.problem, t.tableHead.solution]} rows={t.faq.rows} />
        </GuideSection>

        <GuideHelp locale={locale} {...t.help} />
      </GuideShell>
    </>
  )
}
