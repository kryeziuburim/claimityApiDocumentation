import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { footerMessages } from "@/components/footer.messages"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  BookOpen,
  Code,
  FileDown,
  FormInput,
  HelpCircle,
  LifeBuoy,
  Mail,
  Plug,
  ShieldCheck,
  Users,
} from "lucide-react"
import { type Locale } from "@/lib/i18n"
import { pageMetadata } from "@/lib/metadata"

import { manualMessages } from "./messages"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbJsonLd } from "@/lib/structured-data"
import { homeMessages } from "../messages"
import { supportMessages } from "../support/messages"

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata({ locale, path: "manual/", ...manualMessages[locale].meta })
}

export default async function ManualPage({ params }: Props) {
  const { locale } = await params
  const t = manualMessages[locale]
  const guides = [
    { key: "experts", icon: Users, ...t.experts },
    { key: "insurers", icon: ShieldCheck, ...t.insurers },
  ]
  const onlineGuides = [
    { key: "expert-export", path: "manual/expert/export/", icon: BookOpen, ...t.expertExport },
    { key: "insurer-import", path: "manual/insurer/import/", icon: Plug, ...t.insurerImport },
  ]
  const support = supportMessages[locale]
  const furtherLinks = [
    { href: `/${locale}/support/#faq`, label: support.faqTitle, icon: HelpCircle },
    { href: `/${locale}/support/#ticket`, label: support.ticketTitle, icon: LifeBuoy },
    { href: `/${locale}/api/`, label: footerMessages[locale].api, icon: Code },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <JsonLd
        data={breadcrumbJsonLd(locale, homeMessages[locale].meta.title, { path: "manual/", name: t.meta.title })}
      />
      <Header />
      <section className="relative overflow-hidden">
        {/* Subtle Background Glow (Light) */}

        {/* Hero like the API page; the sections are closer together than the API chapters. */}
        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-10 md:pb-20 md:pt-14">
          {/* Hero */}
          <div className="border-b border-border pb-8">
            <p className="text-sm font-semibold text-primary">{t.eyebrow}</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{t.title}</h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{t.intro}</p>
          </div>

          <section className="pt-8 md:pt-10">
            <div className="space-y-6">
              <div>
                <h2 className="mb-4 text-xl font-bold tracking-tight text-balance sm:text-2xl">{t.downloadTitle}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{t.downloadText}</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {guides.map(({ key, icon: Icon, title, description, pdf }) => (
                  // The whole card is the download link; the "button" inside is only its visual label.
                  <a
                    key={key}
                    href={pdf}
                    download
                    aria-label={`${t.downloadButton}: ${title}`}
                    className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card p-5 transition-[border-color,box-shadow] hover:border-brand/60 hover:shadow-lg hover:shadow-teal-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:p-6"
                  >
                    {/* Accent bar along the top edge */}
                    <span
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 to-teal-700"
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-700 shadow-sm shadow-teal-700/20">
                        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>

                    <span className="mt-6 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 text-sm font-medium text-foreground shadow-xs transition-colors group-hover:border-brand/60 group-hover:bg-teal-50 group-hover:text-teal-900">
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      {t.downloadButton}
                    </span>
                  </a>
                ))}
              </div>
              {/* Online guides: single topics as pages with screenshots */}
              <div className="pt-4">
                <h2 className="mb-4 text-xl font-bold tracking-tight text-balance sm:text-2xl">{t.guidesTitle}</h2>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground text-pretty">{t.guidesText}</p>
                <div className="grid gap-4">
                  {onlineGuides.map((guide) => (
                    <Link
                      key={guide.key}
                      href={`/${locale}/${guide.path}`}
                      className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-[border-color,box-shadow] hover:border-brand/60 hover:shadow-lg hover:shadow-teal-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:p-6"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-700 shadow-sm shadow-teal-700/20">
                        <guide.icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-semibold text-foreground">{guide.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{guide.description}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                          {t.guidesOpen}
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="pt-4">
                <h3 className="mb-3 text-base font-semibold sm:text-lg">{t.helpTitle}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground text-pretty">{t.helpText}</p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="rounded-lg bg-teal-600 px-6 text-white hover:bg-teal-700">
                    <Link href={`/${locale}/support`}>
                      <FormInput className="h-4 w-4" aria-hidden="true" />
                      {t.contactForm}
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-lg">
                    <a href="mailto:info@claimity.ch">
                      <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      info@claimity.ch
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Further resources: shortcuts to the other help center areas */}
          <section className="pt-10 md:pt-12">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t.furtherTitle}
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {furtherLinks.map(({ href, label, icon: LinkIcon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand/60 hover:bg-teal-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <LinkIcon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 flex-1">{label}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </section>
      <Footer />
    </div>
  )
}
