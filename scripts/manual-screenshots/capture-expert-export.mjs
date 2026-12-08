// Takes the screenshots of the expert-export guide from the local Claimity stack, once per language.
// Demo data only: export forms, target and external reference are stubbed in the browser, and the personal data of
// the local test case is replaced before it reaches the page. Nothing is written to the database. See README.md.
import path from "node:path"

import { chromium } from "@playwright/test"

import { createShooter, json, main, openSession, PAGE_TOP, passJson } from "./browser-tools.mjs"
import { FRONTEND, loadAppMessages, localesFromArgs, ORIGIN, workDir } from "./common.mjs"

const AUTH_STATE = path.join(FRONTEND, "e2e", ".auth", "expert.json")
// The signed-in expert as the screenshots show them.
const USER = { first: "Max", last: "Muster", email: "max.muster@example.ch" }
const M = await loadAppMessages()
// The case the case-page screenshots are taken from; found automatically unless CLAIM_ID is set.
let CLAIM_ID = process.env.CLAIM_ID ?? ""
let CLAIM_KEY = ""

/** Picks a case of the expert organization (any will do: its content is replaced by demo data). */
async function findClaim() {
  const browser = await chromium.launch()
  const page = await (await browser.newContext({ storageState: AUTH_STATE })).newPage()
  await page.goto(ORIGIN + "/expert")
  await page.waitForURL(/\/expert\/[^/]+/, { timeout: 30000 }).catch(() => {
    throw new Error("Not logged in: refresh the session with the web app's e2e auth setup (see README.md).")
  })
  const orgId = new URL(page.url()).pathname.split("/")[2]
  const items = await page.evaluate(async (orgId) => {
    const r = await fetch(`/api/claims/expert/cases?page=1&size=50&orgId=${orgId}&mineOnly=false`, {
      credentials: "include",
    })
    return (await r.json()).items ?? []
  }, orgId)
  await browser.close()
  const claim = CLAIM_ID
    ? items.find((c) => c.Id === CLAIM_ID)
    : (items.find((c) => c.Status === "InProgress") ?? items[0])
  if (!claim) throw new Error("No case found for the expert organization; assign and accept one first.")
  CLAIM_ID = claim.Id
  CLAIM_KEY = claim.ExternalKey
}

const DEMO = {
  de: {
    file: "Fallakte (ZIP)",
    api: "Übergabe an Expertensystem",
    conn: "Expertensystem",
    insurer: "Muster Versicherung AG",
    damage: "Hagelschaden an Dach und Motorhaube",
  },
  en: {
    file: "Case file (ZIP)",
    api: "Transfer to expert system",
    conn: "Expert system",
    insurer: "Sample Insurance Ltd",
    damage: "Hail damage to roof and bonnet",
  },
  fr: {
    file: "Dossier (ZIP)",
    api: "Transfert vers le système d'expertise",
    conn: "Système d'expertise",
    insurer: "Assurance Exemple SA",
    damage: "Dégâts de grêle sur le toit et le capot",
  },
  it: {
    file: "Fascicolo (ZIP)",
    api: "Trasferimento al sistema peritale",
    conn: "Sistema peritale",
    insurer: "Assicurazione Esempio SA",
    damage: "Danni da grandine su tetto e cofano",
  },
}
const TEMPLATE = `{
  "claim": "{{claim.externalKey}}",
  "org": "{{claim.orgDisplayName}}",
  "policy": "{{payload.policyNumber}}",
  "name": "{{payload.insured.name}}",
  "date": "{{payload.incidentDate}}"
}`

async function run(locale) {
  const L = M[locale],
    F = L.pages.expert.exports.form,
    D = DEMO[locale]
  const out = workDir("expert-export", locale)
  const payload = {
    insured: {
      vin: "",
      city: "Zürich",
      name: "Anna Beispiel",
      note: "",
      email: "anna.beispiel@example.ch",
      phone: "+41 44 000 00 00",
      address: "Musterstrasse 12",
      carMake: "Volkswagen",
      carModel: "Golf",
      postalCode: "8000",
      licensePlate: "ZH 123456",
      firstRegistration: "",
    },
    remarks: "",
    location: { city: "Zürich", address: "Musterstrasse 12", postalCode: "8000" },
    workshop: {
      city: "Winterthur",
      name: "Garage Muster AG",
      email: "info@garage-muster.example",
      phone: "+41 52 000 00 00",
      address: "Werkstrasse 5",
      country: "CH",
      postalCode: "8400",
    },
    claimType: "hail",
    counterparty: {},
    incidentDate: "2026-08-12",
    policyNumber: "S-2026-104512",
    claimInsurance: "partial",
    inspectionDate: "2026-08-21",
    inspectionType: "workshop",
    estimatedAmount: "4200",
    damageDescription: D.damage,
    estimatedCurrency: "CHF",
  }
  const rendered = {
    claim: CLAIM_KEY,
    org: D.insurer,
    policy: "S-2026-104512",
    name: "Anna Beispiel",
    date: "2026-08-12",
  }
  const person = (first, last) => ({
    FirstName: first,
    LastName: last,
    Email: `${first}.${last}@example.ch`.toLowerCase(),
    PhoneNumber: "+41 44 000 00 00",
  })
  const patchClaim = (c) => {
    if (!c || typeof c !== "object") return c
    if ("PayloadJson" in c) c.PayloadJson = JSON.stringify(payload)
    if ("Summary" in c) c.Summary = "S-2026-104512 – Zürich 2026-08-12"
    if ("PolicyNumber" in c) c.PolicyNumber = "S-2026-104512"
    if ("OrgDisplayName" in c) c.OrgDisplayName = D.insurer
    if ("AssignedExpertOrgDisplayName" in c) c.AssignedExpertOrgDisplayName = "Garage Müller"
    if (c.InsurerResponsible) Object.assign(c.InsurerResponsible, person("Peter", "Muster"))
    if (c.ExpertResponsible) Object.assign(c.ExpertResponsible, person("Max", "Muster"))
    return c
  }
  const now = "2026-12-01T09:00:00Z"
  const profile = (id, name, extra) => ({
    Id: id,
    OrgId: "demo",
    ConnectionId: null,
    Name: name,
    Channel: "file",
    Format: "json",
    Category: null,
    Version: 1,
    IsDefault: false,
    Enabled: true,
    CreatedAt: now,
    UpdatedAt: "2026-12-03T10:00:00Z",
    ...extra,
  })
  const profiles = [
    profile("demo-1", D.file, { IsDefault: true }),
    profile("demo-2", D.api, {
      Channel: "api",
      Format: "json",
      ConnectionId: "demo-conn-1",
      UpdatedAt: "2026-12-04T14:30:00Z",
    }),
  ]
  const connections = [
    {
      Id: "demo-conn-1",
      OrgId: "demo",
      Name: D.conn,
      Channel: "api",
      ApiKind: "rest",
      BaseUrl: "https://api.expert-system.example",
      AuthKind: "apikey",
      Enabled: true,
      CreatedAt: now,
      UpdatedAt: now,
    },
  ]
  const reference = {
    Id: "demo-ref-1",
    ClaimId: CLAIM_ID,
    ConnectionId: "demo-conn-1",
    ConnectionName: D.conn,
    ProfileId: "demo-2",
    Kind: "claim",
    ExternalId: "EX-48213",
    Status: "active",
    CreatedAt: "2026-12-03T09:12:00Z",
    UpdatedAt: "2026-12-04T08:00:00Z",
    NextPollAt: "2026-12-08T12:00:00Z",
    LastPolledAt: "2026-12-07T07:00:00Z",
    LastPollOutcome: "notReady",
    LastPollMessage: null,
    ResultSubmissionId: null,
    ReadbackAvailable: true,
    FollowUpStatus: null,
  }
  const state = { stubProfiles: false, references: [] }

  const { browser, ctx, page } = await openSession({ authState: AUTH_STATE, locale, user: USER })
  await ctx.route("**/api/claims/expert/cases*", (r) => {
    const u = new URL(r.request().url())
    if (!u.searchParams.has("mineOnly")) u.searchParams.set("mineOnly", "false")
    return passJson(
      r,
      (o) => {
        ;(o.items || []).forEach(patchClaim)
        return o
      },
      u.toString(),
    )
  })
  await ctx.route(`**/api/claims/${CLAIM_ID}`, (r) =>
    r.request().method() === "GET" ? passJson(r, patchClaim) : r.continue(),
  )
  await ctx.route("**/api/experts/*/exports/profiles*", (r) =>
    state.stubProfiles && r.request().method() === "GET" ? r.fulfill(json(profiles)) : r.continue(),
  )
  await ctx.route("**/api/experts/*/exports/connections*", (r) =>
    state.stubProfiles && r.request().method() === "GET" ? r.fulfill(json(connections)) : r.continue(),
  )
  await ctx.route("**/api/experts/*/exports/claims/*/references*", (r) =>
    r.request().method() === "GET" ? r.fulfill(json(state.references)) : r.continue(),
  )
  await ctx.route("**/api/experts/*/exports/claims/*/preview", (r) =>
    passJson(r, (o) => {
      if (o && o.PayloadPreview) {
        o.PayloadPreview = rendered
        o.ContentBase64 = Buffer.from(JSON.stringify(rendered, null, 2)).toString("base64")
      }
      return o
    }),
  )

  const { shot, restore } = createShooter(page, { out, locale, user: USER, accountNames: ["E2E Exp"] })
  /** One form section on its own, with a margin around it; `trim` may remove parts of the section first. */
  const sectionShot = async (name, id, trim) => {
    const section = page.locator("#section-" + id)
    await section.evaluate((el) => window.__shot.isolate(el))
    if (trim) await trim(section)
    await page.waitForTimeout(300)
    const box = await section.boundingBox()
    const pad = 14
    await shot(name, {
      x: Math.round(box.x) - pad,
      y: Math.round(box.y) - pad,
      width: Math.round(box.width) + 2 * pad,
      height: Math.round(box.height) + 2 * pad,
    })
    await restore()
  }

  await page.goto(ORIGIN + "/expert")
  await page.waitForURL(/\/expert\/[^/]+/, { timeout: 30000 })
  const base = new URL(page.url()).pathname.match(/\/expert\/[^/]+/)[0]

  // 1 — settings tab with the list of export forms
  state.stubProfiles = true
  await page.setViewportSize({ width: 1340, height: 520 })
  await page.goto(ORIGIN + base + "/settings/?tab=exports")
  await page.getByText(D.api).first().waitFor({ timeout: 30000 })
  await page.waitForTimeout(800)
  await shot("01-settings-exports", { x: 0, y: 0, width: 1340, height: 520 })
  state.stubProfiles = false

  // 2..5 — new form, file channel
  const openNew = async () => {
    await page.setViewportSize({ width: 1340, height: 4600 })
    await page.goto(ORIGIN + base + "/exports/new/")
    await page.getByRole("textbox", { name: F.sections.editor.title }).waitFor({ timeout: 30000 })
    await page.waitForTimeout(1500)
  }
  await openNew()
  await page.locator("#name").fill(D.file)
  await page.locator("#isDefault").click()
  await page.locator("#section-format").getByText(F.sections.documentStrategy.file.zipPackage, { exact: true }).click()
  await page.getByRole("textbox", { name: F.sections.editor.title }).fill(TEMPLATE)
  await page.waitForTimeout(600)
  // The form card down to the export-target choice, so the card ends below it.
  await page.setViewportSize({ width: 1340, height: 480 })
  const fit = await page
    .locator("#section-basics")
    .getByText(F.sections.exportTarget.apiTitle, { exact: true })
    .first()
    .evaluate((label, otherTitle) => {
      const section = label.closest("[id^='section-']")
      const form = window.__shot.card(section, section.getBoundingClientRect().width + 150)
      // The row with both choices is the closest block that also holds the other one; everything after it goes.
      let row = label.parentElement
      while (!row.textContent.includes(otherTitle)) row = row.parentElement
      window.__shot.hideAfter(row, form)
      form.setAttribute("data-shot-form", "1")
      return { form: form.getBoundingClientRect().bottom, row: row.getBoundingClientRect().bottom }
    }, F.sections.exportTarget.fileTitle)
  // The card is as tall as the window allows and scrolls inside: size the window so it ends just below the row.
  await page.setViewportSize({ width: 1340, height: Math.round(480 + fit.row + 24 - fit.form) })
  await page.waitForTimeout(300)
  const formBottom = await page.locator("[data-shot-form]").evaluate((form) => form.getBoundingClientRect().bottom)
  await shot("02-form-basics", main(PAGE_TOP, Math.round(formBottom) + 16 - PAGE_TOP))
  await restore()
  await page.setViewportSize({ width: 1340, height: 4600 })
  await sectionShot("03-format-documents", "format")
  await sectionShot("04-template", "editor")
  await page.locator("#test-claim").click()
  await page.getByText(CLAIM_KEY).last().click()
  await page.locator("#section-preview").getByRole("button", { name: F.actions.preview }).click()
  await page.waitForTimeout(3500)
  await page.mouse.move(700, 300)
  await page
    .locator("[data-sonner-toast], [role=status]")
    .first()
    .waitFor({ state: "hidden", timeout: 8000 })
    .catch(() => {})
  await sectionShot("05-preview", "preview")

  // 6..7 — new form, API channel
  await openNew()
  await page.locator("#name").fill(D.api)
  await page.getByText(F.sections.exportTarget.apiTitle, { exact: true }).click()
  await page.waitForTimeout(500)
  await page.locator("#targetName").fill(D.conn)
  await page.locator("#baseUrl").fill("https://api.expert-system.example")
  await page.locator("#auth").click()
  await page.getByRole("option", { name: F.options.authKinds.apikey, exact: true }).click()
  await page
    .locator("#auth-headerName")
    .fill("X-API-Key")
    .catch(() => {})
  await page
    .locator("#auth-apiKey")
    .fill("demo-secret-key-123")
    .catch(() => {})
  await page.getByPlaceholder("$.data.caseId").fill("$.data.caseId")
  await page.waitForTimeout(500)
  // Target: up to and including the access card; the payload format and follow-up request below are left out.
  await sectionShot("06-target", "target", (section) =>
    section
      .getByText(F.sections.apiTarget.connectionGroup, { exact: true })
      .first()
      .evaluate((label) => {
        const section = label.closest("[id^='section-']")
        const card = window.__shot.card(label, section.getBoundingClientRect().width * 0.6)
        window.__shot.hideAfter(card, section)
      }),
  )
  await page.locator("#section-readback").getByRole("button", { name: F.sections.readback.presets.statusPdf }).click()
  await page.locator("#readbackEnabled").click()
  await page.waitForTimeout(700)
  // Readback: the status source only; the document source below it is left out.
  await sectionShot("07-readback", "readback", (section) =>
    section
      .getByText(F.sections.readback.document.title, { exact: true })
      .first()
      .evaluate((title) => {
        const section = title.closest("[id^='section-']")
        const card = window.__shot.card(title, section.getBoundingClientRect().width * 0.6)
        window.__shot.hideAfter(card, section)
        window.__shot.hide(card, "gone")
      }),
  )
  // leave the unsaved form without a prompt blocking the next navigation
  page.on("dialog", (d) => d.accept().catch(() => {}))

  // 8..11 — case page
  state.stubProfiles = true
  await page.setViewportSize({ width: 1340, height: 900 })
  await page.goto(ORIGIN + base + `/cases/${CLAIM_ID}/`)
  const exportBtn = page.getByRole("button", { name: L.pages.case.overview.export.exportButton })
  await exportBtn.waitFor({ timeout: 30000 })
  await page.waitForTimeout(1500)
  // The case card down to the row with the export button, so the card ends below that row.
  const caseBottom = await exportBtn.evaluate((button) => {
    const small = window.__shot.card(button.parentElement, 300)
    const outer = window.__shot.card(small.parentElement, 900)
    window.__shot.hideAfter(small, outer)
    return outer.getBoundingClientRect().bottom
  })
  await shot("08-case-export-button", main(PAGE_TOP, Math.round(caseBottom) + 16 - PAGE_TOP))
  await restore()
  await exportBtn.click()
  const dialog = page.getByRole("dialog")
  await dialog.waitFor()
  await page.waitForTimeout(600)
  await shot("09-export-dialog", dialog)
  await page.keyboard.press("Escape")

  state.references = [reference]
  await page.setViewportSize({ width: 1340, height: 2600 })
  await page.reload()
  const refTitle = page.getByRole("heading", { name: L.pages.case.overview.export.references.title })
  await refTitle.waitFor({ timeout: 30000 })
  await page.waitForTimeout(1200)
  await shot("10-external-references", refTitle.locator("xpath=.."))
  const tabs = page
    .getByText(L.pages.case.tabs.overview, { exact: true })
    .last()
    .locator("xpath=ancestor::*[self::nav or @role='tablist' or self::div][1]")
  await tabs.getByText(L.pages.case.tabs.report, { exact: true }).click()
  const imp = page.getByText(L.pages.case.report.import.title, { exact: true })
  await imp.waitFor({ timeout: 15000 })
  await page.waitForTimeout(800)
  await shot("11-report-import", imp.locator("xpath=ancestor::*[contains(@class,'border')][1]"))
  await browser.close()
}
await findClaim()
for (const locale of localesFromArgs()) await run(locale)
