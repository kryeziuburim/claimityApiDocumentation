import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ChevronRight, LifeBuoy } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * Inline markup of the guide texts: **label** marks a button or field exactly as the app names it,
 * `code` a placeholder or technical value. Everything else is plain text.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={index}
              className="break-words rounded bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground"
            >
              {part.slice(1, -1)}
            </code>
          )
        }
        return part
      })}
    </>
  )
}

export function Paragraph({ text }: { text: string }) {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
      <Rich text={text} />
    </p>
  )
}

/** Chapter of a guide; the id is the anchor the chapter list links to. */
export function GuideSection({
  id,
  title,
  badge,
  children,
}: {
  id: string
  title: string
  badge?: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "scroll-mt-8 space-y-6",
        id === "overview" ? "pt-6 pb-10 sm:pt-8 sm:pb-12 md:pt-10 md:pb-16" : "py-10 sm:py-12 md:py-16",
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 id={`${id}-title`} className="text-xl font-bold tracking-tight text-balance sm:text-2xl">
          {title}
        </h2>
        {badge ? (
          <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-900">
            {badge}
          </span>
        ) : null}
      </div>
      {children}
    </section>
  )
}

export function SubSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-8 space-y-4 pt-4">
      <h3 className="text-base font-semibold text-foreground sm:text-lg">{title}</h3>
      {children}
    </div>
  )
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
          <span
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-semibold text-white"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <span className="min-w-0 flex-1 text-pretty">
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ol>
  )
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-teal-600">
      {items.map((item, index) => (
        <li key={index} className="text-pretty">
          <Rich text={item} />
        </li>
      ))}
    </ul>
  )
}

/** Two-column reference table (term and explanation); stacks into cards on phones. */
export function DefTable({ head, rows, mono }: { head: [string, string]; rows: [string, string][]; mono?: boolean }) {
  const termClass = mono ? "font-mono text-xs text-foreground" : "font-medium text-foreground"
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="hidden w-full text-left text-sm sm:table">
        <thead>
          <tr className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
            <th scope="col" className="w-64 px-4 py-2.5 font-semibold">
              {head[0]}
            </th>
            <th scope="col" className="px-4 py-2.5 font-semibold">
              {head[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([term, text]) => (
            <tr key={term} className="border-t border-border/60 align-top">
              <th scope="row" className={`px-4 py-2.5 text-left ${termClass}`}>
                {term}
              </th>
              <td className="px-4 py-2.5 leading-relaxed text-muted-foreground">
                <Rich text={text} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="space-y-3 p-3 sm:hidden">
        {rows.map(([term, text]) => (
          <div key={term} className="rounded-lg border border-border/60 bg-background/80 p-3">
            <dt className={`break-words ${termClass}`}>{term}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              <Rich text={text} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** Screenshot from the Claimity web app in the page's language; opens in full size on click. */
export function Figure({
  src,
  width,
  height,
  alt,
  caption,
  enlargeLabel,
}: {
  src: string
  /** Pixel size of the image file (captured at double density). */
  width: number
  height: number
  alt: string
  caption: string
  enlargeLabel: string
}) {
  return (
    // Captured at double density: half the pixel width is the natural size, so text is never scaled up.
    <figure className="space-y-2" style={{ maxWidth: Math.round(width / 2) }}>
      <a
        href={src}
        target="_blank"
        rel="noopener"
        aria-label={`${enlargeLabel}: ${alt}`}
        className="block overflow-hidden rounded-xl border border-border bg-muted/30 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1024px) 800px, 100vw"
          className="h-auto w-full"
        />
      </a>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}

/** Top of a guide: way back to the manual, title and what the guide is about. */
export function GuideHero({
  locale,
  manualLabel,
  eyebrow,
  title,
  intro,
}: {
  locale: Locale
  manualLabel: string
  eyebrow: string
  title: string
  intro: string
}) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link
          href={`/${locale}/manual/`}
          className="rounded font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {manualLabel}
        </Link>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
        <span>{eyebrow}</span>
      </nav>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground text-balance md:text-3xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground text-pretty">{intro}</p>
    </>
  )
}

/** Closing box of a guide: where to get help and the way back to all guides. */
export function GuideHelp({
  locale,
  title,
  text,
  contact,
  back,
}: {
  locale: Locale
  title: string
  text: string
  contact: string
  back: string
}) {
  return (
    <section className="mb-4 rounded-xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-base font-semibold sm:text-lg">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">{text}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button asChild className="rounded-lg bg-teal-600 px-6 text-white hover:bg-teal-700">
          <Link href={`/${locale}/support/`}>
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            {contact}
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-lg">
          <Link href={`/${locale}/manual/`}>
            <ArrowLeft className="h-4 w-4 text-slate-500" aria-hidden="true" />
            {back}
          </Link>
        </Button>
      </div>
    </section>
  )
}
