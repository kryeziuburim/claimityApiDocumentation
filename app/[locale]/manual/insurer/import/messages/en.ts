import type { UiLabels } from "../ui-labels"
import type { InsurerImportMessages } from "./de"

export const en = (ui: UiLabels): InsurerImportMessages => ({
  meta: {
    title: "Setting up and using the API import",
    description:
      "Step-by-step guide for insurers: connect your own claims system to Claimity, set up queries and the field mapping, and take over claims by search instead of typing them in.",
    socialDescription: "Take over claims from your own claims system instead of typing them in.",
  },
  breadcrumbManual: "Guides",
  eyebrow: "Guide for insurers",
  title: "Setting up and using the API import",
  intro: `With the API import you take over a claim from your own claims system instead of typing it in: you search for the claim, pick the hit and get the entry form already filled in. You set up the connection once. After that, the import is available to all staff under “${ui.navNewCase}”.`,
  tocTitle: "On this page",
  enlarge: "Enlarge image",
  badges: {
    admin: "For administrators",
    everyone: "For all staff",
    technical: "With IT support",
  },
  tableHead: {
    field: "Field",
    meaning: "Meaning",
    option: "Option",
    column: "Column",
    kind: "Login",
    result: "Result",
    step: "Step",
    path: "Path in the hit",
    target: "Field in Claimity",
    problem: "What you see",
    solution: "Cause and solution",
  },

  overview: {
    title: "Overview",
    blocksIntro: "The setup consists of three building blocks that build on each other:",
    blocks: [
      "**Connection** – the address of your claims system and how Claimity logs in there.",
      "**Query** – what is searched for in the claims system, for example by licence plate or claim number. Every query belongs to one case category.",
      "**Mapping** – which piece of your system's answer belongs in which field of Claimity.",
    ],
    flow: "As soon as a query has a default mapping, your staff can use it when entering a new claim.",
    needsTitle: "Requirements",
    needs: [
      `Only administrators of your insurance company can **set up** the import. Everyone else sees the notice “${ui.adminOnly}” in this place.`,
      "All staff of your organization can **import**.",
      "Your claims system offers an interface (REST) that can be reached over the internet and returns data as JSON.",
      "You know the details of the interface: address, kind of login, credentials, and the paths and search parameters. You get them from the vendor of your system or from your IT department.",
    ],
  },

  open: {
    title: "Opening the API import",
    steps: [
      `Open **${ui.navSettings}** in the menu on the left.`,
      `Switch to the **${ui.tabImport}** tab. In a wide window it is called **${ui.tabImportLong}**.`,
      `If nothing is set up yet, **${ui.newConnection}** takes you to the first step. Afterwards you see the connection here, and its queries below it.`,
    ],
    figure: {
      alt: `Settings, ${ui.tabImport} tab: one connection and two queries`,
      caption:
        "At the top the connection to the claims system, below it the queries. The second query has no mapping yet and therefore cannot be used in the import.",
    },
    tableIntro: "For every query the table shows how far it is set up:",
    rows: [
      [
        ui.stepQuery,
        `Name, method and path. **${ui.openQuery}** at the end of the row opens the query. A query that is switched off carries the note “${ui.queryInactive}”.`,
      ],
      [ui.category, "The case category this query is offered for in the import."],
      [
        ui.stepMapping,
        `The version of the default mapping – or “${ui.mappingMissing}”. Without a default mapping the query does not appear in the import.`,
      ],
      [ui.wizFilter, "The number of search fields your staff fill in during the import."],
    ] as [string, string][],
    more: [
      "Below the table you find the categories that have no query yet. A click creates a query for that category.",
      `**${ui.addConnection}** connects a second system. With several connections you switch by clicking the connection's name.`,
      `**${ui.edit}** opens the connection, **${ui.delete}** removes it. Queries and mappings of this connection no longer work afterwards.`,
    ],
  },

  connection: {
    title: "Creating a connection",
    intro:
      "The connection describes your claims system. In most cases one connection is enough, even if you set up several queries.",
    system: {
      title: ui.secSystem,
      rows: [
        [
          ui.connName,
          "A name of your choice for the system. It appears under this name in the import when several systems are available.",
        ],
        [
          ui.baseUrl,
          "The base address of the interface without a path, for example `https://api.your-system.example`. The paths are part of the queries. The address starts with `https://` or `http://`.",
        ],
        [ui.active, "With the switch at the top right you turn a connection off for a while without deleting it."],
      ] as [string, string][],
    },
    auth: {
      title: ui.secAuth,
      intro:
        "Choose how Claimity identifies itself to your system. Which kind applies is stated in the documentation of the interface. The matching fields appear depending on your choice.",
      rows: [
        [
          ui.tileApiKey,
          "A fixed key that is sent in a header with every query. You enter the key, the name of the header (common: `Authorization` or `X-API-Key`) and, if needed, a prefix (with `Authorization` usually `Bearer`).",
        ],
        [ui.tileBasic, "User name and password are sent with every query (Basic Auth)."],
        [
          ui.tileOauth,
          "Claimity uses the client ID and client secret to fetch a token at the token address and uses it for the queries (OAuth2 client credentials). Optionally you state permissions (scope).",
        ],
        [
          ui.tileJwt,
          "Claimity logs in at a login address with user name and password and uses the token from the answer. The login data is sent either as JSON or as a form.",
        ],
      ] as [string, string][],
      advanced: `Under **${ui.connAdvanced}** you add extra headers that go with every query and, if needed, adjust the technical field names of the login – for example when the token is in a different place in your system's answer.`,
      figure: {
        alt: `${ui.newConnection} form with the system, the login ${ui.tileOauth} and a successful connection test`,
        caption: `A new connection with the login “${ui.tileOauth}”. On the right the result of the connection test.`,
      },
    },
    test: {
      title: ui.testConnection,
      intro: `Check the login before you save: **${ui.testConnection}** uses the values currently in the form. What is checked depends on the kind of login.`,
      rows: [
        [
          `${ui.tileOauth}, ${ui.tileJwt}`,
          `Claimity fetches a token. The result is “${ui.tokenOk}” or “${ui.tokenNotOk}”. **${ui.showResponse}** shows what your system answered.`,
        ],
        [
          `${ui.tileApiKey}, ${ui.tileBasic}`,
          `Claimity calls the base address once. Under **${ui.testPath}** it is best to enter a path that requires a login – an open address answers regardless of the credentials. The result is “${ui.requestOk}”, “${ui.requestDenied}” or “${ui.requestOther}”.`,
        ],
      ] as [string, string][],
      save: `**${ui.createConnection}** saves the connection; for an existing connection the button is called **${ui.save}**.`,
    },
    secretsTitle: "Credentials are protected",
    secrets: `Keys, passwords and secrets are stored encrypted and never shown again, not even to administrators. When editing, “${ui.stored}” stands in their place; with **${ui.replace}** you enter a new value. If you change the base address or the token or login address, you have to enter the credentials again – stored credentials are never sent to a new address.`,
  },

  query: {
    title: "Creating a query",
    intro: `A query defines how the claims system is searched. You create it in the overview with **${ui.newQuery}**. Every query has three steps, shown as tabs at the top: **${ui.stepQuery}**, **${ui.stepMapping}** and **${ui.stepTest}**.`,
    basics: {
      title: ui.qBasics,
      rows: [
        [
          ui.qName,
          "Says what is searched for, for example “Vehicle claims by licence plate”. Your staff see the name during the import.",
        ],
        [
          ui.category,
          `The case category the query applies to: ${ui.catVehicle}, ${ui.catAppraiser}, ${ui.catFraud} or ${ui.catSpecial}. It determines which fields are available in the mapping.`,
        ],
        [ui.method, "The HTTP method of the interface, usually `GET`, or `POST` for searches with a request body."],
        [
          ui.path,
          "Is appended to the base address of the connection, for example `/claims`. The path may contain placeholders, such as `/claims/{{claimNumber}}`.",
        ],
      ] as [string, string][],
      placeholdersTitle: "Placeholders become search fields",
      placeholders:
        "A placeholder in double curly braces, for example `{{plate}}`, stands for a value your staff enter during the import. Every placeholder appears there as a search field of its own. Placeholders are allowed in the path, in the URL parameters and in the request body. Search values are inserted into the address safely: they can neither change the path nor add parameters.",
      figure: {
        alt: `${ui.stepQuery} step: basics, a trial run with two hits and the rows under ${ui.qAdvanced}`,
        caption: "A query by licence plate. The trial run returned two hits and shows the first one.",
      },
    },
    advanced: {
      title: ui.qAdvanced,
      intro: "These details are optional. Every row shows the current value and can be changed on its own.",
      rows: [
        [
          ui.resultRoot,
          "The place in the answer where the hits are, as a JSONPath – for example `$.items`. If the field stays empty, the whole answer counts as the list of hits.",
        ],
        [
          ui.queryParams,
          "A list of names and values that is appended to the path as `?name=value`. A value may contain a placeholder, for example `plate` with the value `{{plate}}`.",
        ],
        [
          ui.body,
          "For interfaces that expect the search as the body of a `POST` request: a JSON object, also with placeholders.",
        ],
        [
          ui.paging,
          "How your system expects pages (name of the page parameter, page size). Needed when a search can return many hits.",
        ],
      ] as [string, string][],
    },
    trial: {
      title: ui.trial,
      intro:
        "The trial run really queries your claims system and shows the answer. This tells you at once whether address, login and search parameters are right.",
      steps: [
        `Save the query. The trial run is available after the first save and always uses the saved state; with unsaved changes the button is called **${ui.saveAndTrial}**.`,
        `Fill the search fields with a value that exists in your system. **${ui.applySample}** inserts the sample value shown.`,
        `Click **${ui.trialRun}**. Claimity shows the number of hits and the first hit; **${ui.allHits}** shows all of them.`,
      ],
      note: `If the trial run reports no hits although your system returns data, the setting **${ui.resultRoot}** is usually wrong. The answer of the trial run serves as the example for the mapping in the next step.`,
      requestTitle: "Example: request to the claims system",
      answerTitle: "Example: answer of the claims system (shortened)",
    },
  },

  mapping: {
    title: "Mapping the fields",
    intro: `Every claims system names its data differently. In the **${ui.stepMapping}** step you define which piece of a hit belongs in which field of Claimity. Whatever you do not map stays empty in the form and is added by hand during the import.`,
    fields: {
      title: "Mapping field by field",
      layout: `The page has three columns: on the left the **${ui.claimityFields}** with the progress, in the middle the selected field, on the right the **${ui.answer}** – one hit from the last trial run. If there is no example, load one with **${ui.loadSample}**; with **${ui.otherSample}** you search for another claim, and the arrows page through the hits.`,
      steps: [
        `Select a field on the left. The quick filters **${ui.quickMissing}**, **${ui.quickMapped}** and **${ui.quickAll}** and the search field help with long lists. Claimity needs the fields marked “${ui.required}” to create the claim.`,
        `On the right, click the matching value in the answer and then **${ui.applyPath}**. The path now stands under **${ui.source}**; you can also type it, for example \`$.vehicle.make\`.`,
        `If needed, open **${ui.transformations}** to reshape the value (see below).`,
        `**${ui.fieldPreview}** shows what the example yields for this field.`,
        `Save the mapping with **${ui.save}**. The note “${ui.unsaved}” reminds you as long as something is open.`,
      ],
      figure: {
        alt: `${ui.stepMapping} step: the Claimity fields on the left, the field for the vehicle make with source and processing step in the middle, the system's answer on the right`,
        caption:
          "The field for the make reads the value “make” from the hit and then translates it with a value table.",
      },
      pathNote:
        "A path always refers to a single hit, not to the whole answer: `$.claimNumber` is the claim number of this hit.",
      exampleTitle: "Example of a mapping",
      exampleRows: [
        ["$.claimNumber", "Claim number"],
        ["$.lossDate", "Date of loss"],
        ["$.policyHolder.name", "Policyholder: name"],
        ["$.vehicle.plate", "Policyholder: licence plate"],
        ["$.vehicle.make", "Policyholder: make – with a value table, “VW” becomes “Volkswagen”"],
        ["$.coverage", "Line of business – with a mapping of the choice values, “TK” becomes partial cover"],
      ] as [string, string][],
      kindTitle: ui.sourceKind,
      kindRows: [
        [ui.kindPath, "The normal case: a value from the hit, given as a path."],
        [
          ui.kindConstant,
          "Always the same value, whatever the hit – for example the currency when your system does not supply it.",
        ],
        [
          ui.kindWizard,
          "The value comes from an entry that staff pick from a list during the import (see “Choice during the import”).",
        ],
      ] as [string, string][],
    },
    steps: {
      title: ui.transformations,
      intro: `Processing steps reshape a value that was read. You pick them in the **${ui.palette}**; under **${ui.steps}** they run from top to bottom, and the arrows change their order. Often used:`,
      rows: [
        ["trim · normalizeWhitespace", "Removes spaces at the edges, or double spaces."],
        ["toUpper · toLower", "Writes in upper or lower case."],
        ["parseDate · dateFormat", "Reads a date in a different format and outputs it in the format you want."],
        ["number · round", "Turns text into a number, or rounds it."],
        ["digitsOnly · regexReplace", "Keeps only the digits, or replaces text by a search pattern."],
        ["concat", "Joins several values into one text, for example first and last name."],
        ["splitAddress", "Splits an address into street, postal code and town."],
        ["default · coalesce", "Inserts a fallback when the value is empty, or takes the first value that is filled."],
        ["lookup", "Translates a code with a value table (see below)."],
        ["if", "Picks one value or another depending on a condition."],
      ] as [string, string][],
    },
    values: {
      title: "Translating codes",
      enumTitle: "Fields with fixed choice values",
      enumText: `Fields such as line of business, currency or kind of inspection only know certain values in Claimity. For such a field the block **${ui.enumMapping}** appears below the source: there you enter which value of your system corresponds to which choice value – for example “TK” for partial cover. The value from the current example can be taken over with one click. If the target value stays empty, the value is taken over unchanged.`,
      tablesTitle: ui.valueTables,
      tablesText:
        "For all other fields there are value tables: they translate a code of your system into the value that should stand in Claimity. The tables are below the three columns and belong to the respective version of the mapping.",
      tableSteps: [
        `Create a table with **${ui.newTable}** and give it a unique name.`,
        `Enter the rows: on the left **${ui.tableKey}**, on the right **${ui.tableValue}**. **${ui.addRow}** adds another row.`,
        `For the field in question, add the step \`lookup\` under **${ui.transformations}** and enter the name of the table.`,
      ],
      tablesNote:
        "If you rename a table, Claimity adjusts the steps that use it. If you delete a table that is still in use, Claimity points this out first.",
      figure: {
        alt: `${ui.valueTables} area with a table that translates make abbreviations into make names`,
        caption: "A value table: on the left the code from the claims system, on the right the value for Claimity.",
      },
    },
    selection: {
      title: "Choice during the import",
      text: `If a hit contains several candidates – for example several persons or vehicles involved – Claimity can let staff choose during the import. Under **${ui.selection}** you define a name for it, the path to the list in the hit and the text each entry is shown with. Fields with the source type **${ui.kindWizard}** then read their value from the chosen entry.`,
    },
    versions: {
      title: "Versions and default",
      text: `A mapping is kept in versions. **${ui.newVersion}** creates another version, for example to prepare a change without hurry. The import always uses the version marked as default with **${ui.setDefault}**. A deleted version cannot be restored.`,
    },
  },

  test: {
    title: "Testing a query",
    intro: `The **${ui.stepTest}** step searches exactly as the import will later and shows both sides next to each other. No claim is created in the process.`,
    steps: [
      "Fill in the search fields.",
      `Click **${ui.run}**.`,
      `Compare the **${ui.outputRaw}** on the left with the result on the right under **${ui.outputMapped}**. There the fields stand as they arrive in the form; **${ui.asJson}** shows the same data in technical form.`,
    ],
    note: "If a value could not be mapped cleanly – for instance because a choice value is unknown – a note stands next to the field concerned. In that case add to the mapping of the choice values or to the value table.",
    figure: {
      alt: `${ui.stepTest} step: the system's answer on the left, the mapped fields on the right`,
      caption: "On the left the raw data from the claims system, on the right the fields as Claimity takes them over.",
    },
  },

  importCase: {
    title: "Importing a claim",
    intro: "Once the setup is complete, all staff take over claims in a few steps.",
    steps: [
      `Open **${ui.navNewCase}** in the menu on the left and click **${ui.select}** on the **${ui.apiImport}** card.`,
      `Choose the category of the claim. Categories without a query carry the note “${ui.noQueryBadge}”.`,
      `If there are several systems or queries for the category, choose the right one in the **${ui.wizConnection}** step. If there is only one, Claimity skips this step.`,
      `In the **${ui.wizFilter}** step, fill in the search fields and click **${ui.search}**.`,
      `In the **${ui.wizResults}** step you see the hits with their most important details. **${ui.showValues}** shows everything that is taken over. With **${ui.importHit}** you choose the hit.`,
      "The entry form opens with the data taken over. Check the values, add what is missing and create the claim as usual.",
    ],
    figureNew: {
      alt: `${ui.newCaseTitle} page with the cards ${ui.manualEntry} and ${ui.apiImport}`,
      caption: `The entry point under “${ui.navNewCase}”. Administrators reach the setup through the cog wheel.`,
    },
    figureSearch: {
      alt: `Import, ${ui.wizFilter} step, with a search field filled in`,
      caption: "The search fields come from the placeholders of the query.",
    },
    figureResults: {
      alt: `Import, ${ui.wizResults} step, with two hits`,
      caption: `Two hits for the same licence plate. “${ui.importHit}” takes over the chosen claim.`,
    },
    figureForm: {
      alt: "Entry form for a vehicle claim with the data taken over",
      caption: "The prefilled form. The type of loss was not mapped and is chosen by hand here.",
    },
    notesTitle: "Good to know",
    notes: [
      "If the search returns exactly one hit, Claimity opens the form directly – unless an entry has to be chosen from a list first.",
      "The import does not create a claim yet. The claim only exists once you submit the form. Until then you can change every value.",
      "The data taken over stays available for 30 minutes. If you open the form later, search for the claim again.",
      "Claimity only reads from your claims system. Nothing is changed there.",
      "Every search is logged: which connection, which query and how many hits.",
    ],
  },

  faq: {
    title: "Frequent questions and problems",
    rows: [
      [
        `The settings show “${ui.adminOnly}”.`,
        `The setup is reserved for administrators of your insurance company. You can still use the import itself under “${ui.navNewCase}”.`,
      ],
      [
        `The “${ui.apiImport}” card shows “${ui.notSetUp}”.`,
        "There is no connection yet. An administrator sets it up in the settings.",
      ],
      [
        `A category carries the note “${ui.noQueryBadge}”.`,
        "There is no query for this category yet. For the import to take over data, the query also needs a default mapping. The table of queries shows both.",
      ],
      [
        `The connection test reports “${ui.tokenNotOk}” or “${ui.requestDenied}”.`,
        `Check the credentials and the token or login address. **${ui.showResponse}** shows the answer of your system, which often names the reason.`,
      ],
      [
        "A message says that the external system rejected the request and names an HTTP status.",
        "Your claims system refused the request. The message says whether the login or the query is affected: with 401 or 403 check the credentials, with 404 the base address and path, with 400 the parameters and the request body. With 429 or 5xx try again later.",
      ],
      [
        "The trial run finds no hits.",
        `Check the search value and the setting **${ui.resultRoot}**: it has to point to the list of hits in the answer.`,
      ],
      [
        "The credentials are asked for again when saving the connection.",
        "The base address or the token or login address was changed. Enter the credentials again.",
      ],
      [
        "A field stays empty after the import.",
        `The field is not mapped, the hit has no value in that place, or the value table does not know the code. The **${ui.stepTest}** step shows what arrives.`,
      ],
      [
        "A choice field shows no value after the import.",
        `Your system supplies a value Claimity does not know. Add it for the field under **${ui.enumMapping}**.`,
      ],
      [
        "A change to the mapping has no effect in the import.",
        `The import uses the default version. Check whether your change is saved and whether the version you edited is marked with **${ui.setDefault}**.`,
      ],
    ] as [string, string][],
  },

  help: {
    title: "Any questions left?",
    text: "We are happy to support you with the connection – also together with the vendor of your claims system.",
    contact: "Contact support",
    back: "All guides",
  },
})
