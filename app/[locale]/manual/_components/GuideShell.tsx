"use client"

import type React from "react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Download,
  FileText,
  FlaskConical,
  Link2,
  List,
  Menu,
  PenLine,
  Plug,
  RefreshCw,
  Search,
  Send,
  Settings,
} from "lucide-react"

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import type { Locale } from "@/lib/i18n"
import { scrollToAnchor } from "@/lib/scroll-to-anchor"
import { cn } from "@/lib/utils"

import { ApiSidebar, API_SIDEBAR_ID } from "../../api/_components/api-page/ApiSidebar"
import { useBodyScrollLock, useFooterLift, usePastHero } from "../../api/_components/api-page/layout-hooks"
import type { NavItem } from "../../api/_components/api-page/navigation"
import { useScrollSpy } from "../../api/_components/api-page/useScrollSpy"
import { apiPageClientMessages } from "../../api/_components/ApiPageClient.messages"

// Icons of the chapter list. The server page names one per chapter: a component cannot cross the server boundary.
const CHAPTER_ICONS = {
  overview: FileText,
  list: List,
  edit: PenLine,
  send: Send,
  download: Download,
  link: Link2,
  refresh: RefreshCw,
  help: CircleHelp,
  settings: Settings,
  connection: Plug,
  search: Search,
  mapping: ArrowLeftRight,
  test: FlaskConical,
} satisfies Record<string, React.ElementType>

/** A chapter of a guide as its server page passes it in. */
export type GuideChapter = {
  id: string
  title: string
  icon: keyof typeof CHAPTER_ICONS
  children?: { id: string; title: string }[]
}

// The scroll spy's payload-tab handling is specific to the API page; the guide has no such tabs.
const NO_PAYLOAD_ANCHORS: Record<string, string> = {}

/**
 * Page frame of a guide, the same as on the API page: fixed chapter sidebar on desktop, a sticky bar that opens
 * it on phones, and the chapter being read highlighted while scrolling. The content itself is rendered on the server.
 */
export function GuideShell({
  locale,
  navLabel,
  chapters,
  hero,
  children,
}: {
  locale: Locale
  navLabel: string
  chapters: GuideChapter[]
  hero: React.ReactNode
  children: React.ReactNode
}) {
  const t = apiPageClientMessages[locale]
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  useBodyScrollLock(isMobileMenuOpen)

  const heroSentinelRef = useRef<HTMLDivElement | null>(null)
  const pastHero = usePastHero(heroSentinelRef)
  const footerLiftPx = useFooterLift()

  const { items, childToParent } = useMemo(() => {
    const items: NavItem[] = chapters.map((chapter) => ({ ...chapter, icon: CHAPTER_ICONS[chapter.icon] }))
    const childToParent: Record<string, string> = {}
    for (const chapter of chapters) {
      for (const child of chapter.children ?? []) childToParent[child.id] = chapter.id
    }
    return { items, childToParent }
  }, [chapters])

  const [activeId, setActiveId] = useScrollSpy({
    items,
    childToParent,
    payloadAnchorByKey: NO_PAYLOAD_ANCHORS,
    activePayloadKey: "",
    pastHero,
  })

  const handleNavigate = useCallback(
    (id: string) => {
      try {
        history.pushState(null, "", `#${id}`)
      } catch {}
      scrollToAnchor(id)
      setActiveId(id)
      setIsMobileMenuOpen(false)
    },
    [setActiveId],
  )

  // Opened with a hash: scroll there once the page is mounted.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "")
    if (!hash) return
    return scrollToAnchor(hash)
  }, [])

  const currentChapter = items.find((item) => item.id === (childToParent[activeId] ?? activeId))
  const currentChild = currentChapter?.children?.find((child) => child.id === activeId)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isMobileMenuOpen ? (
        <button
          type="button"
          aria-label={t.closeMenu}
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-[45] bg-black/40 backdrop-blur-sm transition-opacity lg:hidden"
        />
      ) : null}

      <ApiSidebar
        items={items}
        childToParent={childToParent}
        activeId={activeId}
        onNavigate={handleNavigate}
        mobileOpen={isMobileMenuOpen}
        footerLiftPx={footerLiftPx}
        ariaLabel={navLabel}
      />

      <Header />

      {/* Phones/tablets: sticky bar below the header showing the chapter being read; opens the sidebar.
          Its height (h-11) is part of the scroll-padding for pages with this sidebar in globals.css. */}
      <div className="sticky top-16 z-30 h-11 border-b border-border bg-background/90 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          aria-expanded={isMobileMenuOpen}
          aria-controls={API_SIDEBAR_ID}
          className="flex h-full w-full items-center gap-2 px-4 text-left text-sm sm:px-6"
        >
          <Menu className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">{t.menu}: </span>
          <span className="flex min-w-0 flex-1 items-center gap-1.5">
            <span
              className={cn(
                "font-medium",
                currentChild ? "shrink-0 text-muted-foreground" : "truncate text-foreground",
              )}
            >
              {currentChapter?.title}
            </span>
            {currentChild ? (
              <>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate font-medium text-foreground">{currentChild.title}</span>
              </>
            ) : null}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
              isMobileMenuOpen && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Same content edges as the API page; see the comments there. */}
      <div className="@container lg:pl-64">
        <div className="px-4 sm:px-6 lg:pl-[max(2.5rem,calc((100cqw_+_16rem_-_80rem)_/_2_+_1.5rem_-_16rem))] lg:pr-[max(1.5rem,calc((100cqw_+_16rem_-_80rem)_/_2_+_1.5rem))] xl:pl-[max(3.5rem,calc((100cqw_+_16rem_-_80rem)_/_2_+_1.5rem_-_16rem))]">
          <main className="min-w-0 pb-16 pt-10 md:pb-20 md:pt-14">
            <div className="border-b border-border pb-8">{hero}</div>
            <div ref={heroSentinelRef} className="h-px w-full" aria-hidden="true" />
            <div className="w-full max-w-full">{children}</div>
          </main>
        </div>
      </div>

      <div id="footer-sentinel" className="h-px" aria-hidden="true" />
      <div className="relative z-40 bg-[#1a1f2e]">
        <Footer />
      </div>
    </div>
  )
}
