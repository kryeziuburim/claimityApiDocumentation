// Takes the screenshots of the insurer API-import guide from the local Claimity stack, once per language.
// Demo data only: connection, queries, mapping and every answer of the "external system" are stubbed in the browser.
// Nothing is written to the database and no external system is called. See README.md.
import path from "node:path"

import { createShooter, json, main, openSession, PAGE_TOP, passJson } from "./browser-tools.mjs"
import { FRONTEND, loadAppMessages, localesFromArgs, ORIGIN, workDir } from "./common.mjs"

const AUTH_STATE = path.join(FRONTEND, "e2e", ".auth", "insurer.json")
const M = await loadAppMessages()
// The signed-in insurer admin as the screenshots show them.
const USER = { first: "Peter", last: "Muster", email: "peter.muster@example.ch" }

const DEMO = {
  de: {
    insurer: "Muster Versicherung AG",
    conn: "Schadensystem",
    query: "Fahrzeugschäden nach Kennzeichen",
    query2: "Sachschäden nach Policennummer",
    table: "fahrzeugmarke",
    damage: "Hagelschaden an Dach und Motorhaube",
    damage2: "Parkschaden hinten links",
  },
  en: {
    insurer: "Sample Insurance Ltd",
    conn: "Claims system",
    query: "Vehicle claims by licence plate",
    query2: "Property claims by policy number",
    table: "vehicle_make",
    damage: "Hail damage to roof and bonnet",
    damage2: "Parking damage, rear left",
  },
  fr: {
    insurer: "Assurance Exemple SA",
    conn: "Système sinistres",
    query: "Sinistres véhicules par plaque",
    query2: "Sinistres choses par numéro de police",
    table: "marque_vehicule",
    damage: "Dégâts de grêle sur le toit et le capot",
    damage2: "Dégât de parcage à l'arrière gauche",
  },
  it: {
    insurer: "Assicurazione Esempio SA",
    conn: "Sistema sinistri",
    query: "Sinistri veicoli per targa",
    query2: "Sinistri cose per numero di polizza",
    table: "marca_veicolo",
    damage: "Danni da grandine su tetto e cofano",
    damage2: "Danno da parcheggio posteriore sinistro",
  },
}
const PLATE = "ZH 123456"
const BASE_URL = "https://api.claims-system.example"
const TOKEN_URL = "https://login.claims-system.example/oauth/token"
const MAPPING_WIDTH = 1640
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

async function run(locale) {
  const A = M[locale].pages.insurer.api
  const D = DEMO[locale]
  const out = workDir("insurer-import", locale)
  const now = "2026-12-01T09:00:00Z"

  // --- what the organization has set up -----------------------------------------------------------------------
  const connection = {
    Id: "demo-conn-1",
    OrgId: "demo",
    Name: D.conn,
    ApiKind: "rest",
    BaseUrl: BASE_URL,
    DefaultHeadersJson: null,
    AuthKind: "oauth2_cc",
    AuthMaskedConfigJson: JSON.stringify({
      tokenEndpoint: TOKEN_URL,
      clientId: "claimity-import",
      clientSecret: "***",
      scope: "claims.read",
    }),
    Enabled: true,
    CreatedAt: now,
    UpdatedAt: now,
  }
  const query = {
    Id: "demo-q-1",
    OrgId: "demo",
    ConnectionId: connection.Id,
    Name: D.query,
    Category: "vehicle",
    Method: "GET",
    RouteTemplate: "/claims",
    QueryParamTemplatesJson: JSON.stringify({ plate: "{{plate}}" }),
    BodyTemplateJson: null,
    ResultRootPath: "$.items",
    Paging: null,
    Enabled: true,
    FilterPlaceholders: [{ Expression: "{{plate}}", Key: "plate", Sources: ["query"], SampleValue: PLATE }],
    CreatedAt: now,
    UpdatedAt: now,
  }
  const query2 = {
    ...query,
    Id: "demo-q-2",
    Name: D.query2,
    Category: "appraiser",
    RouteTemplate: "/property-claims",
    QueryParamTemplatesJson: JSON.stringify({ policy: "{{policyNumber}}" }),
    FilterPlaceholders: [
      { Expression: "{{policyNumber}}", Key: "policyNumber", Sources: ["query"], SampleValue: "P-88104" },
    ],
  }

  // --- what the external system answers (its own field names, the same in every language) ---------------------
  const hit = (claimNumber, lossDate, lossType, description, amount) => ({
    claimNumber,
    lossDate,
    lossType,
    coverage: "TK",
    description,
    policyHolder: {
      name: "Anna Beispiel",
      street: "Musterstrasse 12",
      zip: "8000",
      city: "Zürich",
      email: "anna.beispiel@example.ch",
      phone: "+41 44 000 00 00",
    },
    vehicle: { plate: PLATE, make: "VW", model: "Golf", vin: "WVWZZZ1KZ6W000001" },
    estimate: { amount, currency: "CHF" },
  })
  const hits = [
    hit("S-2026-104512", "2026-08-12", "HAIL", D.damage, 4200),
    hit("S-2025-087310", "2025-03-03", "PARKING", D.damage2, 1850),
  ]

  // --- the mapping: which value of the answer goes into which Claimity field ----------------------------------
  const get = (p) => ({ op: "get", args: { path: p } })
  const enumTable = "enum.vehicle.claimInsurance"
  const pipelines = {
    policyNumber: [get("$.claimNumber")],
    incidentDate: [get("$.lossDate")],
    claimInsurance: [get("$.coverage"), { op: "lookup", args: { table: enumTable } }],
    damageDescription: [get("$.description")],
    estimatedAmount: [get("$.estimate.amount")],
    estimatedCurrency: [get("$.estimate.currency")],
    // Fields of a group are stored as one object step; this is the form the mapping editor writes itself.
    insured: [
      {
        op: "object",
        args: {
          fields: {
            name: [get("$.policyHolder.name")],
            address: [get("$.policyHolder.street")],
            postalCode: [get("$.policyHolder.zip")],
            city: [get("$.policyHolder.city")],
            email: [get("$.policyHolder.email")],
            phone: [get("$.policyHolder.phone")],
            licensePlate: [get("$.vehicle.plate")],
            carMake: [get("$.vehicle.make"), { op: "lookup", args: { table: D.table } }],
            carModel: [get("$.vehicle.model")],
            vin: [get("$.vehicle.vin")],
          },
        },
      },
    ],
  }
  const mapping = {
    Id: "demo-map-1",
    OrgId: "demo",
    ConnectionId: connection.Id,
    QueryId: query.Id,
    Category: "vehicle",
    Version: 1,
    FieldPipelinesJson: JSON.stringify(pipelines),
    ErrorStrategiesJson: null,
    InternalLookupsJson: JSON.stringify({
      [D.table]: [
        { key: "VW", value: "Volkswagen" },
        { key: "MB", value: "Mercedes-Benz" },
        { key: "BMW", value: "BMW" },
      ],
      [enumTable]: { TK: "partial", VK: "comprehensive", HP: "liability" },
    }),
    IsDefault: true,
    CreatedAt: now,
    UpdatedAt: now,
  }
  const mapped = (h) => ({
    policyNumber: h.claimNumber,
    incidentDate: h.lossDate,
    claimInsurance: "partial",
    damageDescription: h.description,
    estimatedAmount: h.estimate.amount,
    estimatedCurrency: "CHF",
    insured: {
      name: h.policyHolder.name,
      address: h.policyHolder.street,
      postalCode: h.policyHolder.zip,
      city: h.policyHolder.city,
      email: h.policyHolder.email,
      phone: h.policyHolder.phone,
      licensePlate: h.vehicle.plate,
      carMake: "Volkswagen",
      carModel: h.vehicle.model,
      vin: h.vehicle.vin,
    },
  })
  const mappedAnswer = {
    items: hits.map((h) => ({ output: mapped(h), raw: h, warnings: [] })),
    total: hits.length,
    page: 1,
    size: 25,
    warnings: [],
  }
  const draft = {
    Id: "demo-draft",
    OrgId: "demo",
    Category: "vehicle",
    CanonicalPayloadJson: JSON.stringify(mapped(hits[0])),
    SourceMetaJson: null,
    ExpiresAt: "2026-12-08T18:00:00Z",
    CreatedAt: "2026-12-08T17:30:00Z",
  }

  const { browser, ctx, page, account } = await openSession({ authState: AUTH_STATE, locale, user: USER })
  const { shot, restore } = createShooter(page, { out, locale, user: USER, accountNames: ["E2E Ins"] })

  // Everything of the import is answered here. Whatever is not stubbed below only reads (field list, operators);
  // a write that is not stubbed is answered empty instead of reaching the backend.
  const ext = "**/api/insurers/*/external/"
  await ctx.route(ext + "**", (r) => (r.request().method() === "GET" ? r.continue() : r.fulfill(json({}))))
  await ctx.route(ext + "availability", (r) =>
    r.fulfill(json({ HasConnection: true, CategoriesWithQuery: ["vehicle"] })),
  )
  await ctx.route(ext + "connections", (r) => r.fulfill(json([connection])))
  await ctx.route(ext + "connections/*", (r) => r.fulfill(json(connection)))
  await ctx.route(ext + "connections:test-auth", (r) =>
    r.fulfill(
      json({
        UpstreamStatus: 200,
        DurationMs: 184,
        ContentType: "application/json",
        BodyJson: { access_token: "***", token_type: "Bearer", expires_in: 3600 },
      }),
    ),
  )
  await ctx.route(ext + "connections/*/queries*", (r) => {
    const category = new URL(r.request().url()).searchParams.get("category")
    return r.fulfill(json([query, query2].filter((q) => !category || q.Category === category)))
  })
  await ctx.route(ext + "queries/*", (r) => r.fulfill(json(query)))
  await ctx.route(ext + "connections/*/queries/*/mappings", (r) =>
    r.fulfill(json(r.request().url().includes(query.Id) ? [mapping] : [])),
  )
  await ctx.route(ext + "connections/*/queries/*/mappings/versions/*", (r) => r.fulfill(json(mapping)))
  await ctx.route(ext + "connections/*/queries/*/preview", (r) =>
    r.fulfill(json({ raw: hits, warnings: [], tookMs: 212 })),
  )
  for (const endpoint of ["preview-mapped", "preview-mapped-custom", "search"]) {
    await ctx.route(ext + "connections/*/queries/*/" + endpoint, (r) => r.fulfill(json(mappedAnswer)))
  }
  await ctx.route(ext + "lookups*", (r) => r.fulfill(json([])))
  await ctx.route(ext + "drafts", (r) => r.fulfill(json(draft)))
  await ctx.route(ext + "drafts/*", (r) => r.fulfill(json(draft)))
  // The organization's name, wherever a page shows it. The member list keeps its roles, and the signed-in admin is
  // found in it by e-mail: that entry must carry the demo address too.
  await ctx.route(
    (url) => /^\/api\/organizations\/[^/]+$/.test(url.pathname),
    (r) =>
      r.request().method() === "GET"
        ? passJson(r, (org) => {
            org.DisplayName = D.insurer
            for (const member of org.Users ?? []) {
              if (String(member.Email ?? "").toLowerCase() === account.email.toLowerCase()) member.Email = USER.email
            }
            return org
          })
        : r.continue(),
  )

  /** Bottom edge of the card (rounded border, at least `minWidth` wide) around the element with this text. */
  const cardBottom = (locator, minWidth) =>
    locator.first().evaluate((el, w) => window.__shot.card(el, w).getBoundingClientRect().bottom, minWidth)
  /** The content column from below the app header down to `bottom` (a margin is added). */
  const pageShot = (name, bottom) => shot(name, main(PAGE_TOP, Math.round(bottom) + 16 - PAGE_TOP))
  /** A card on its own, with a margin around it. */
  const cardShot = async (name, locator, minWidth) => {
    const box = await locator.first().evaluate((el, w) => {
      const r = window.__shot.card(el, w).getBoundingClientRect()
      return { x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height }
    }, minWidth)
    const pad = 12
    await shot(name, {
      x: Math.round(box.x) - pad,
      y: Math.round(box.y) - pad,
      width: Math.round(box.width) + 2 * pad,
      height: Math.round(box.height) + 2 * pad,
    })
  }
  let base = ""
  const open = async (url, height) => {
    await page.setViewportSize({ width: 1340, height })
    await page.goto(ORIGIN + base + url)
  }

  try {
    await page.goto(ORIGIN + "/insurer")
    await page.waitForURL(/\/insurer\/[^/]+/, { timeout: 30000 }).catch(() => {
      throw new Error("Not logged in: refresh the session with the web app's e2e auth setup (see README.md).")
    })
    base = new URL(page.url()).pathname.match(/\/insurer\/[^/]+/)[0]

    // 1 — settings tab "API import": the connection and its queries
    await open("/settings/?tab=import", 700)
    const tableTitle = page.getByText(D.query2, { exact: true })
    await tableTitle.waitFor({ timeout: 30000 })
    await page.waitForTimeout(800)
    const overviewBottom = await cardBottom(tableTitle, 600)
    await page.setViewportSize({ width: 1340, height: Math.round(overviewBottom) + 28 })
    await page.waitForTimeout(300)
    await shot("01-settings-import", { x: 0, y: 0, width: 1340, height: Math.round(overviewBottom) + 28 })

    // 2 — new connection: system, login and a successful connection test
    await open("/import/connections/new/", 1200)
    const F = A.connections.form
    await page.getByPlaceholder(F.namePlaceholder).first().waitFor({ timeout: 30000 })
    await page.getByPlaceholder(F.namePlaceholder).first().fill(D.conn)
    await page.getByPlaceholder(F.baseUrlPlaceholder).first().fill(BASE_URL)
    await page.getByText(A.connections.tiles.oauth2.title, { exact: true }).click()
    await page.getByPlaceholder("https://auth.example.com/oauth/token").fill(TOKEN_URL)
    await page.getByPlaceholder("client-id").fill("claimity-import")
    await page.locator('input[type="password"]').first().fill("demo-client-secret")
    await page.getByPlaceholder("read write").fill("claims.read")
    await page.getByRole("button", { name: A.connections.test.run, exact: true }).click()
    await page.getByText(A.connections.test.ok, { exact: false }).first().waitFor({ timeout: 15000 })
    await page.waitForTimeout(600)
    await pageShot(
      "02-connection",
      await cardBottom(page.getByText(A.connections.sections.system, { exact: true }), 900),
    )
    page.on("dialog", (d) => d.accept().catch(() => {}))

    // 3 — a query: basics, a trial run against the system, the advanced rows
    await open(`/import/queries/${query.Id}/`, 1500)
    const trial = page.getByRole("button", { name: A.queries.actions.preview })
    await trial.waitFor({ timeout: 30000 })
    await page.waitForTimeout(1000)
    await page.getByText(A.wizard.step3.applySample, { exact: true }).first().click()
    await trial.click()
    await page.getByText(A.queries.test.firstHit, { exact: true }).waitFor({ timeout: 15000 })
    await page.waitForTimeout(600)
    // The footer with the save button sticks to the window's lower edge: end the window just below the last card.
    const queryBottom = await cardBottom(page.getByText(A.queries.form.paging, { exact: true }), 600)
    await page.setViewportSize({ width: 1340, height: Math.round(queryBottom) + 20 + 60 })
    await page.waitForTimeout(400)
    await shot("03-query", main(PAGE_TOP, Math.round(queryBottom) + 20 + 60 - PAGE_TOP))

    // 4 — mapping: Claimity fields, the selected field with its steps, the system's answer
    // Wider than the other shots: the three columns and the steps of a field need the room.
    await page.setViewportSize({ width: MAPPING_WIDTH, height: 1040 })
    await page.goto(ORIGIN + base + `/import/queries/${query.Id}/mapping/`)
    const T = A.mappings.targets
    await page.getByText(T.title, { exact: true }).waitFor({ timeout: 30000 })
    await page.waitForTimeout(1500)
    await page.getByRole("button", { name: A.ruleBuilder.sampleRaw }).click()
    await page.getByText(A.ruleBuilder.otherSample, { exact: true }).waitFor({ timeout: 15000 })
    await page.getByRole("button", { name: new RegExp("^" + escapeRegExp(T.quick.mapped) + "\\s*\\d") }).click()
    await page.getByRole("button").filter({ hasText: "insured.carMake" }).first().click()
    await page.waitForTimeout(500)
    await page.locator("summary").filter({ hasText: A.mappings.ops.title }).first().click()
    await page.waitForTimeout(800)
    // An opened mapping with a value mapping of a choice field counts as changed although nothing was touched;
    // the guide shows the mapping as saved.
    await page
      .getByText(A.configurator.unsavedHint, { exact: true })
      .first()
      .evaluate((el) => {
        // the hint and the dot in front of it
        const group = el.parentElement.getBoundingClientRect().width < 400 ? el.parentElement : el
        window.__shot.hide(group, "blank")
      })
      .catch(() => {})
    await shot("04-mapping", { x: 240, y: PAGE_TOP, width: MAPPING_WIDTH - 240, height: 1040 - PAGE_TOP })

    // 5 — the value table the mapping reads with lookup()
    await restore()
    await page.setViewportSize({ width: 1340, height: 2600 })
    await page.waitForTimeout(600)
    await cardShot("05-value-table", page.locator("summary").filter({ hasText: A.lookups.title }), 900)

    // 6 — test: search like the assistant, the answer next to what Claimity makes of it
    await open(`/import/queries/${query.Id}/test/`, 1400)
    const runTest = page.getByRole("button", { name: A.testConsole.run.button, exact: true })
    await runTest.waitFor({ timeout: 30000 })
    await page.waitForTimeout(1000)
    await page
      .getByText(A.wizard.step3.applySample, { exact: true })
      .first()
      .click()
      .catch(() => {})
    await runTest.click()
    await page.getByText("Volkswagen").first().waitFor({ timeout: 15000 })
    await page.waitForTimeout(600)
    await pageShot("06-test", await cardBottom(page.getByText(A.testConsole.outputMapped, { exact: true }), 300))

    // 7 — "new case": the entry to the import
    const N = M[locale].pages.insurer.new
    await open("/claims/new/", 900)
    const apiCard = page.getByText(N.selector.options.api.description, { exact: true }).first()
    await apiCard.waitFor({ timeout: 30000 })
    await page.waitForTimeout(1200)
    // From just above the heading (the page centres its content) down to the two cards.
    const newCaseTop = (await page.getByText(N.selector.header.title, { exact: true }).first().boundingBox()).y - 36
    const newCaseBottom = await cardBottom(apiCard, 300)
    await shot("07-new-case", main(Math.round(newCaseTop), Math.round(newCaseBottom) + 28 - Math.round(newCaseTop)))

    // 8 — assistant: the search fields of the query
    await open("/claims/new/api/", 900)
    await page.getByRole("button", { name: A.actions.next, exact: true }).click()
    const search = page.getByRole("button", { name: A.actions.search, exact: true })
    await search.waitFor({ timeout: 30000 })
    await page.getByText(A.wizard.step3.applySample, { exact: true }).first().click()
    await page.waitForTimeout(500)
    await pageShot("08-assistant-search", await cardBottom(search, 600))

    // 9 — assistant: the hits
    // The list of hits fills the window down to its lower edge: a low window keeps the card short.
    await page.setViewportSize({ width: 1340, height: 520 })
    await search.click()
    const importButton = page.getByRole("button", { name: A.results.import, exact: true }).first()
    await importButton.waitFor({ timeout: 15000 })
    await page.waitForTimeout(800)
    await pageShot("09-assistant-results", await cardBottom(importButton, 900))

    // 10 — the case form, prefilled from the chosen hit
    await importButton.click()
    await page.waitForURL(/\/claims\/new\/manual\/vehicle/, { timeout: 30000 })
    await page.waitForTimeout(3000)
    await page.setViewportSize({ width: 1340, height: 1600 })
    await page.waitForTimeout(500)
    // The first step of the form down to the vehicle; what follows is taken out so the card ends there.
    const formBottom = await page.locator(`input[value="${hits[0].vehicle.vin}"]`).evaluate((vin, model) => {
      const card = window.__shot.card(vin, 900)
      let row = vin.parentElement
      while (!row.querySelector(`input[value="${model}"]`)) row = row.parentElement
      window.__shot.hideAfter(row, card)
      return card.getBoundingClientRect().bottom
    }, hits[0].vehicle.model)
    await pageShot("10-prefilled-form", formBottom)
    await restore()
  } catch (error) {
    // What the page showed when a step failed; never published (convert.mjs only takes numbered files).
    await page.screenshot({ path: path.join(out, "_error.png"), fullPage: true }).catch(() => {})
    throw error
  } finally {
    await browser.close()
  }
}

for (const locale of localesFromArgs()) await run(locale)
