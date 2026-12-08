// Browser-side tools shared by the capture scripts: the signed-in session with a demo identity, and screenshots that
// never cut through a card. See README.md in this folder.
import { chromium } from "@playwright/test"

import { ORIGIN } from "./common.mjs"

/** Top edge of the page shots: just below the app header and its shadow. */
export const PAGE_TOP = 70

/** The content column right of the app's sidebar, from `y` down. */
export const main = (y, height) => ({ x: 240, y, width: 1100, height })

export const json = (body) => ({ status: 200, contentType: "application/json", body: JSON.stringify(body) })

/** Lets the real answer through, changed by `fn` (JSON answers only; anything else passes as it is). */
export async function passJson(route, fn, url) {
  const res = await route.fetch(url ? { url } : undefined)
  let body = await res.text()
  try {
    body = JSON.stringify(fn(JSON.parse(body)))
  } catch {}
  await route.fulfill({ response: res, body })
}

// A screenshot must not cut through a card. Instead of clipping, the parts that are not wanted are taken out of the
// page for the shot, so the surrounding card closes naturally; restore() puts them back. Runs inside the page.
const shotHelpers = () => {
  const hide = (el, how) => {
    el.setAttribute("data-shot-hidden", how)
    el.style.setProperty(how === "gone" ? "display" : "visibility", how === "gone" ? "none" : "hidden", "important")
  }
  const bordered = (el) => {
    const cs = getComputedStyle(el)
    return parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderTopLeftRadius) > 0
  }
  window.__shot = {
    hide,
    /** Removes everything that follows `start` in reading order, up to (not including) `stop`. */
    hideAfter(start, stop) {
      for (let el = start; el && el !== stop; el = el.parentElement) {
        for (let next = el.nextElementSibling; next; next = next.nextElementSibling) hide(next, "gone")
      }
    },
    /** The closest card (rounded border) around `el` that is at least `minWidth` wide. */
    card(el, minWidth) {
      for (let cur = el; cur && cur !== document.body; cur = cur.parentElement) {
        if (bordered(cur) && cur.getBoundingClientRect().width >= minWidth) return cur
      }
      return null
    },
    /** Keeps only this form section visible (layout unchanged) and drops its separator line. */
    isolate(section) {
      document.querySelectorAll("[id^='section-']").forEach((other) => {
        if (other !== section && !other.contains(section) && !section.contains(other)) hide(other, "blank")
      })
      // The separator line above a section is the top border of the section or of its first block.
      for (const el of [section, section.firstElementChild]) {
        if (!el) continue
        el.setAttribute("data-shot-border", "1")
        el.style.setProperty("border-top-color", "transparent", "important")
      }
    },
    restore() {
      document.querySelectorAll("[data-shot-hidden]").forEach((el) => {
        el.style.removeProperty(el.getAttribute("data-shot-hidden") === "gone" ? "display" : "visibility")
        el.removeAttribute("data-shot-hidden")
      })
      document.querySelectorAll("[data-shot-border]").forEach((el) => {
        el.style.removeProperty("border-top-color")
        el.removeAttribute("data-shot-border")
      })
    },
  }
}

/**
 * A browser signed in with the stored session, in the given language. The signed-in person is shown as `user`
 * (first and last name, e-mail) so the local test account never appears in a published image. `account.email` is
 * the real address, for answers that must keep naming the same person (an organization's member list).
 */
export async function openSession({ authState, locale, user }) {
  const browser = await chromium.launch()
  const ctx = await browser.newContext({
    storageState: authState,
    viewport: { width: 1340, height: 800 },
    locale: locale + "-CH",
    deviceScaleFactor: 2,
  })
  await ctx.addCookies([{ name: "locale", value: locale, url: ORIGIN }])
  // The real account behind the session, known once the app has asked for it (the first page does).
  const account = { email: "" }
  await ctx.route("**/api/users/me", (r) =>
    r.request().method() === "GET"
      ? passJson(r, (o) => {
          account.email = o.Email
          return Object.assign(o, {
            PreferredLanguage: locale,
            Email: user.email,
            FirstName: user.first,
            LastName: user.last,
          })
        })
      : r.continue(),
  )
  await ctx.route("**/bff/me", (r) =>
    passJson(r, (o) => Object.assign(o, { name: `${user.first} ${user.last}`, email: user.email })),
  )
  const page = await ctx.newPage()
  await page.addInitScript(shotHelpers)
  return { browser, ctx, page, account }
}

/**
 * shot(name, target) writes `<out>/<name>.png`: `target` is a locator (that element) or a clip rectangle of the page.
 * Before every shot the test account's name and e-mail are replaced wherever the page still shows them.
 */
export function createShooter(page, { out, locale, user, accountNames }) {
  const scrub = () =>
    page.evaluate(
      ({ user, accountNames }) => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (/sebastian\S*@|grab\S*@/i.test(node.nodeValue)) node.nodeValue = user.email
          else if (accountNames.includes(node.nodeValue.trim())) node.nodeValue = `${user.first} ${user.last}`
        }
        document.querySelectorAll("[title]").forEach((el) => {
          if (/@/.test(el.title)) el.title = ""
        })
      },
      { user, accountNames },
    )
  const shot = async (name, target) => {
    await scrub()
    await page.waitForTimeout(250)
    const file = `${out}/${name}.png`
    if (target && typeof target.screenshot === "function") await target.screenshot({ path: file })
    else await page.screenshot({ path: file, clip: target, fullPage: true })
    console.log(locale, name)
  }
  const restore = () => page.evaluate(() => window.__shot.restore())
  return { shot, restore }
}
