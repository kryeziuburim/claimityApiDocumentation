import type { UiLabels } from "../ui-labels"
import type { ExpertExportMessages } from "./de"

export const en = (ui: UiLabels): ExpertExportMessages => ({
  meta: {
    title: "Setting up and using the expert export",
    description:
      "Step-by-step guide: create export profiles in Claimity, hand case data to your own expert system as a file or via API, and fetch the finished report back.",
    socialDescription: "Hand case data to your own expert system as a file or via API.",
  },
  breadcrumbManual: "Guides",
  eyebrow: "Guide for experts",
  title: "Setting up and using the expert export",
  intro:
    "The expert export hands the data of a case to your own software – as a file to download or directly through an interface (API). You define once, in an export profile, what the data looks like. After that, one click on the case page is enough.",
  tocTitle: "On this page",
  enlarge: "Enlarge image",
  badges: {
    admin: "For administrators",
    everyone: "For all members",
    technical: "With IT support",
  },
  tableHead: {
    field: "Field",
    meaning: "Meaning",
    option: "Option",
    func: "Function",
    problem: "What you see",
    solution: "Cause and solution",
  },

  overview: {
    title: "Overview",
    channelsIntro: "An export profile uses one of two channels:",
    channels: [
      `**${ui.channelFile}** – Claimity creates a file in JSON, XML or CSV format, optionally as a ZIP package together with the case documents. You download the file and import it into your software.`,
      `**${ui.channelApi}** – Claimity sends the data straight to the interface of your software. If you wish, Claimity remembers the case number your system assigns and later fetches the finished report from there.`,
    ],
    needsTitle: "Requirements",
    needs: [
      `Administrators of your expert organization can **set up** the export. Only they see the **${ui.tabExports}** tab in the settings.`,
      "All members of your organization can **export** as soon as at least one export profile exists.",
      "A case can be exported once it is assigned to your organization and you have accepted it.",
      "Only the general case documents that are visible to all parties are included. Internal files and attachments from messages to individual parties stay in Claimity.",
    ],
  },

  forms: {
    title: "Opening the export profiles",
    steps: [
      `Open **${ui.navSettings}** in the menu on the left.`,
      `Switch to the **${ui.tabExports}** tab. You see all export profiles of your organization with channel, format and target.`,
      `Click a name to open that profile for editing. The **…** menu at the end of the row offers **${ui.edit}** and **${ui.delete}**.`,
      `Use **${ui.create}** to add a new profile.`,
    ],
    figure: {
      alt: `Settings with the ${ui.tabExports} tab and two export profiles`,
      caption: `The “${ui.tabExports}” tab in the settings. The profile marked “${ui.badgeDefault}” is preselected when exporting.`,
    },
  },

  create: {
    title: "Creating an export profile",
    intro: `The export profile is a single page with several sections. The **${ui.sections}** list on the left leads to each section and shows where something is still missing. A line above the form sums up what the profile does (channel, format, documents). The buttons for saving and cancelling stay visible while you scroll.`,
    basics: {
      title: `1. ${ui.secBasics}`,
      rows: [
        [
          ui.name,
          "Free text, but unique within your organization. Your staff pick the profile by this name when exporting.",
        ],
        [
          ui.language,
          "Language in which selection values are written – for example line of insurance, claim type or status. The case itself is not translated.",
        ],
        [
          ui.isDefault,
          "This profile is preselected in the export dialog of a case. There can be only one default; to change it, mark another profile as default.",
        ],
        [
          ui.exportTarget,
          `**${ui.channelFile}** creates a file. **${ui.channelApi}** transfers the data to your software and adds the sections **${ui.secTarget}** and **${ui.secReadback}** (see “Connecting an external system”).`,
        ],
      ],
      figure: {
        alt: `New export profile: section list, name, language, ${ui.isDefault} and ${ui.exportTarget}`,
        caption: "Top of the form with summary, section list and basics.",
      },
    },
    format: {
      title: `2. ${ui.secFormat}`,
      rows: [
        [
          ui.fileFormat,
          `JSON, XML or CSV. For CSV you also choose the **${ui.csvDelimiter}** (semicolon, comma, tab or pipe).`,
        ],
        [
          ui.fileName,
          "Name of the downloaded file. Placeholders work as in the template, for example `claim-{{claim.externalKey}}`. Claimity adds the extension that matches the format and replaces characters that are not allowed.",
        ],
        [ui.docStrategy, "Decides whether and how case documents are included (see the next table)."],
      ],
      strategyRows: [
        [ui.docNone, "The export contains the case data only."],
        [
          ui.docMeta,
          "The template can output the details of each document (file name, file type), but not its content.",
        ],
        [
          ui.docInline,
          "The template can also output the content of each document as Base64 text. Suitable if your software expects everything in one file.",
        ],
        [
          ui.docZip,
          "You receive a ZIP package with the export file and the documents as separate files. The most practical option for most offices.",
        ],
      ],
      privacy:
        "File names are more visible than file content: they show up in the download folder and in e-mail attachments. Use personal data in a file name only deliberately.",
      figure: {
        alt: `Section ${ui.secFormat} with the file name and the four document strategies`,
        caption: `File name with a placeholder and the document strategy “${ui.docZip}”.`,
      },
    },
    template: {
      title: `3. ${ui.secTemplate}`,
      intro:
        "The template is the blueprint of your export file. You write the structure the way your software expects it and put placeholders in double curly braces wherever case data should appear. On export, Claimity replaces every placeholder with the value of the case.",
      steps: [
        `On the left, **${ui.placeholders}** lists all fields, grouped by topic, with a search box. Which fields exist depends on your area of expertise.`,
        `Place the cursor in the **${ui.templateEditor}** where you want the value and click a field – the placeholder is inserted.`,
        `**${ui.functions}** offers functions that transform values, for example to format a date.`,
        `**${ui.formatBtn}** indents the template neatly. Claimity continuously checks that the template is valid JSON, XML or CSV.`,
      ],
      exampleTitle: "Example: template (JSON)",
      resultTitle: "Result for one case",
      placeholderRows: [
        [
          "{{claim.externalKey}}",
          "Details of the case: claim reference, category, status, creation date, insurer and contact person.",
        ],
        [
          "{{payload.insured.name}}",
          "Details from the claim report: policyholder, counterparty, vehicle, workshop, place of loss, inspection.",
        ],
        [
          "{{json(payload.remarks)}}",
          "Writes the value as a complete JSON value including the quotation marks. Safe for texts with line breaks or quotation marks; do not add your own quotation marks around this placeholder.",
        ],
        [
          "{{documents[n].fileName}}",
          "Details of the documents. `n` stands for every document: the block is repeated automatically for all documents on export. Further fields: `contentType`, `contentBase64`.",
        ],
      ],
      functionsTitle: "Functions",
      functionsIntro:
        "Functions are written inside the curly braces and can be nested. Date formats follow the pattern `dd.MM.yyyy HH:mm`.",
      functionRows: [
        ['dateFormat(dateParse(value), "dd.MM.yyyy")', "Reads a date and writes it in the format you want."],
        [
          'toTimezone(dateParse(value), "Europe/Zurich", "yyyy-MM-dd HH:mm")',
          "Converts a point in time to a time zone and formats it.",
        ],
        [
          'map(value, {"Partial":"TK"}, "UNK")',
          "Translates a value using a table; the last value applies when nothing matches. `lookup` works identically.",
        ],
        ['coalesce(a, b, "N/A")', "Takes the first value that is not empty."],
        ['defaultIfEmpty(value, "Unknown")', "Inserts a replacement text when the value is empty."],
        [
          "trim(value) · upper(value) · lower(value) · proper(value)",
          "Removes surrounding spaces, or writes in upper case, lower case or with capitalized words.",
        ],
        [
          'replace(value, " ", "") · regexReplace(value, "[^0-9+]", "")',
          "Replaces text – either literally or by a search pattern (regular expression).",
        ],
        [
          'split(value, "@", 1)',
          "Splits a text at the separator and returns the part with the given number (counting from 0).",
        ],
      ],
      enumNoteTitle: "Selection values arrive in the language of the profile",
      enumNote: `Fields with fixed selection values – such as line of insurance, claim type or status – deliver the display text in the language of the profile to the template, not an internal key. A translation table in \`map\` therefore has to use exactly these texts. Select a field on the left: under **${ui.localizedValues}** Claimity shows the possible values, and a click inserts one.`,
      figure: {
        alt: `Section ${ui.secTemplate}: the available placeholders on the left, the template editor with a JSON template on the right`,
        caption: "Fields to insert on the left, the template on the right.",
      },
    },
    preview: {
      title: `4. ${ui.secPreview}`,
      intro: "Check the profile with a real case before you use it.",
      steps: [
        `Choose a case of your organization under **${ui.sampleClaim}**.`,
        `**${ui.preview}** shows the result right on the page. Nothing is downloaded and nothing is sent.`,
        `**${ui.testDownload}** downloads the file exactly as a real export produces it – ideal for testing the import into your software.`,
        `If you change the profile afterwards, Claimity points this out (“${ui.stale}”). Generate the preview again.`,
      ],
      figure: {
        alt: `Section ${ui.secPreview} with a selected sample case and the generated content`,
        caption: "The preview shows what the export delivers for the selected case.",
      },
    },
    save: {
      title: "5. Save",
      text: `**${ui.saveCreate}** stores the profile; for an existing profile the button reads **${ui.saveEdit}**. If something is missing, the page jumps to the section concerned and shows the message there. **${ui.cancel}** returns to the list – Claimity asks first if there are unsaved changes.`,
    },
  },

  api: {
    title: "Connecting an external system (API)",
    intro: `If you choose **${ui.channelApi}** as the export target, Claimity sends the case data directly to the interface of your software. You get the details you need – address, credentials, expected data format – from the vendor or your IT. Preview and template work as for the file export.`,
    target: {
      title: ui.secTarget,
      intro: `A target describes where the data is sent. It is stored separately from the profile: **${ui.savedTarget}** reuses an existing target in further profiles, **${ui.newTarget}** adds a new one. Changes to a target apply to every profile that uses it.`,
      rows: [
        [
          ui.targetName,
          "Name of the system. It appears in the list of profiles, in the export dialog and with the external references.",
        ],
        [ui.baseUrl, "Base address of the interface, for example `https://api.your-system.example`."],
        [
          ui.auth,
          `How Claimity signs in: **${ui.authNone}**, API key, Basic Auth, OAuth2 client credentials, username/password with token (JWT) or **${ui.authBody}**. The matching fields appear depending on your choice.`,
        ],
        [
          `${ui.method} / ${ui.route}`,
          "HTTP method and path below the base URL, for example `POST` and `/claims/import`. The route may stay empty; a full address pointing to another system is rejected.",
        ],
        [
          ui.contentType,
          "Plain media type, for example `application/json` or `text/xml` – without an addition such as `; charset=utf-8`.",
        ],
        [
          ui.responseIdPath,
          "Place in your system's response that holds the newly assigned case number, for example `$.data.caseId`. Claimity stores it as an external reference on the case. Leave empty if no reference should be stored.",
        ],
      ],
      secretsTitle: "Credentials are protected",
      secrets:
        "Passwords, keys and secrets are encrypted when you save and are never displayed again. If such a field stays empty while editing, Claimity keeps the stored value. If you change the base URL, the token address or the type of authentication, you have to enter the credentials again – stored secrets are never sent to a new address.",
      moreTitle: "Further settings for special target systems",
      more: [
        `**${ui.payloadFormat}** – JSON or XML; the template follows the selected format. With XML, empty elements can be left out so that an empty value does not overwrite anything in the target system.`,
        `**${ui.responseCheck}** – for systems that answer “HTTP 200” even when something failed and report the outcome inside the response.`,
        `**${ui.followUp}** – for systems that first create an order and expect the data in a second request. In the template of the follow-up request, the assigned case number is available as \`{{externalId}}\`.`,
        `**${ui.authBody}** – for systems that expect user and key inside the data. In the template they appear as \`[[auth.fieldname]]\`; the real value is inserted only when sending and shows up neither in the preview nor in the log.`,
        `**${ui.docStrategy}** – for the API channel either **${ui.docNone}** or **${ui.docApiInline}**; **${ui.docLimits}** restricts the number and size of documents.`,
      ],
      testTitle: "Test transmission",
      test: `In the **${ui.secPreview}** section, the preview only shows the generated data for the API channel as well and sends nothing. **${ui.testApi}**, by contrast, really transfers the selected case to your system and creates it there; Claimity asks for confirmation first.`,
      figure: {
        alt: `Section ${ui.secTarget} with the request to the target and the access to the target`,
        caption: "A new target with address, sign-in by API key and the response path to the external ID.",
      },
    },
    readback: {
      title: `${ui.secReadback}: importing the report automatically`,
      intro: `If the report is written in your software, Claimity can collect it from there and file it on the case. This requires the **${ui.responseIdPath}** in the **${ui.secTarget}** section – without your system's case number nothing can be read back.`,
      rows: [
        [
          ui.rbAuto,
          "When switched on, Claimity checks in the background whether the report is ready. When switched off, the report is only fetched when someone requests it on the case page.",
        ],
        [
          ui.rbStatus,
          "How Claimity recognizes that the report is ready or that the job was cancelled in the target system. Required for automatic polling.",
        ],
        [
          ui.rbDocument,
          "Where the PDF comes from: directly as a file, as a Base64 field or through a download link in the response.",
        ],
        [ui.rbComment, "Optional: text that is taken over as the comment on the report, plus a fixed default comment."],
        [ui.rbAmounts, "Optional: take over the cost estimate and the approved amount from the response."],
        [
          ui.rbResult,
          `**${ui.rbDraft}** – you check the report and submit it yourself. **${ui.rbSubmit}** – the report goes into review immediately, as with a manual submission.`,
        ],
      ],
      presets: `The buttons next to **${ui.rbPreset}** prefill the fields for common variants; afterwards you only adjust paths and values.`,
      scheduleTitle: "Schedule of automatic polling",
      schedule:
        "The schedule is fixed: first check 4 hours after the export, then every 5 hours, Monday to Friday from 07:00 to 19:00 only (Swiss time). While a case is under review or closed, polling pauses. After 120 days without a result it stops; the report can still be fetched manually.",
      figure: {
        alt: `Section ${ui.secReadback} with automatic polling switched on, presets and the status source`,
        caption: "Read-back with automatic polling and the preset for status query and PDF download.",
      },
    },
  },

  exportCase: {
    title: "Exporting a case",
    steps: [
      `Open the case, for example via **${ui.navAllCases}**.`,
      `On the **${ui.tabOverview}** tab, click **${ui.exportBtn}**.`,
      `Choose the export profile under **${ui.dialogForm}**. The default profile is preselected.`,
      `Click **${ui.run}**.`,
    ],
    resultTitle: "What happens next",
    results: [
      "**File:** the download starts immediately. The file is in the download folder of your browser.",
      "**External system:** the case is transferred. If your system assigns a case number, Claimity stores it as an external reference.",
      `In both cases the message “${ui.exportCreated}” confirms the export with channel, format and number of documents. Every export is logged.`,
    ],
    hints: [
      `The **${ui.pdfBtn}** button next to it is not part of the expert export: it creates the case overview as a PDF in the selected language.`,
      `Administrators reach the export profiles directly from the dialog via **${ui.configure}**.`,
    ],
    againTitle: `Notice “${ui.already}”`,
    again: `If the case has already been transferred to the same system, the dialog says so. A target system is never updated afterwards – another export creates a second record there. If that is intended, for example after correcting data, send with **${ui.sendAgain}**.`,
    figureButton: {
      alt: `Case page, ${ui.tabOverview} tab, with the ${ui.exportBtn} button`,
      caption: `The “${ui.exportBtn}” button on the “${ui.tabOverview}” tab of a case.`,
    },
    figureDialog: {
      alt: `Dialog ${ui.dialogTitle} with the selection of the export profile`,
      caption: "Choose the profile and run the export.",
    },
  },

  references: {
    title: ui.refs,
    intro: `After an export to an external system, the **${ui.refs}** card at the bottom of the **${ui.tabOverview}** tab shows the number under which the case is kept there.`,
    rows: [
      [ui.stActive, "The case is open in the target system; the report is expected."],
      [ui.stCompleted, "The report has been imported from the target system."],
      [
        ui.stSuperseded,
        `The reference is retired, for example after a repeated export. You switch it yourself with **${ui.markSuperseded}** and **${ui.reactivate}**.`,
      ],
    ],
    poll: "If read-back is set up, you also see here when the last check took place, with which result, and when the next check is due.",
    resendTitle: `Message “${ui.followUpFailed}”`,
    resend: `With systems that use a follow-up request, the order may have been created while the data did not arrive. Do not start a new export in that case; click **${ui.resend}** instead – this way no second order is created in the target system.`,
    figure: {
      alt: `Card ${ui.refs} with system, case number, state and last check`,
      caption: "An active reference with the result of the last check.",
    },
  },

  fetchReport: {
    title: "Fetching the report from the target system",
    intro: `If read-back is set up, the **${ui.tabReport}** tab of the case shows the block **${ui.importTitle}**. There you can fetch the report manually at any time – independently of automatic polling.`,
    rows: [
      [
        ui.fetch,
        "Fetches the report for the first time. If it is ready, a report draft with the PDF and the comment is created – or the report is submitted directly if the profile is set that way.",
      ],
      [
        ui.fetchAgain,
        "Fetches a changed version. Claimity asks first, because a comment from the target system replaces the comment in the draft.",
      ],
      [
        ui.attach,
        "Appears when the report is ready but you are already working on a draft of your own. The PDF is added to that draft only after you confirm.",
      ],
    ],
    rulesTitle: "Good to know",
    rules: [
      "A draft of your own is never changed without asking.",
      "If the PDF in the target system is unchanged, fetching again does nothing.",
      "The same limits apply as for a manual upload: only the permitted file types and the same maximum file size.",
      "A closed case has to be reopened first.",
    ],
    figure: {
      alt: `Block ${ui.importTitle} with the ${ui.fetch} button`,
      caption: `The block “${ui.importTitle}” on the “${ui.tabReport}” tab.`,
    },
  },

  faq: {
    title: "Frequent questions and problems",
    rows: [
      [
        `The “${ui.tabExports}” tab is missing in the settings.`,
        "The tab is reserved for administrators of the expert organization. Ask an administrator of your office to set up the profile or to give you the role.",
      ],
      [
        `There is no “${ui.exportBtn}” button on the case page.`,
        "No export profile has been set up yet. Administrators see the button anyway and use it to get to the settings.",
      ],
      [
        `The sample case shows “${ui.noSample}”.`,
        "Preview and test need a case that is assigned to your organization. As soon as one exists, you can select it.",
      ],
      [
        "The profile cannot be saved.",
        "The page jumps to the section with the problem. Frequent causes: the name is already taken, the template is not valid JSON, XML or CSV, or a required field of the target is missing.",
      ],
      [
        "`map` always returns the fallback value.",
        `The table probably uses internal keys instead of the display texts. Use the values shown under “${ui.localizedValues}”, in the language of the profile.`,
      ],
      [
        `Saving shows “${ui.authReentry}”.`,
        "The base URL, the token address or the type of authentication was changed. Fill in the secret fields again.",
      ],
      [
        "A document is missing from the export.",
        "Only general case documents are exported. For the API channel, the limits set for number and size can also exclude a document.",
      ],
      [
        "The report is not imported automatically.",
        `Check that the “${ui.responseIdPath}” is set, automatic polling is switched on and a status source is given. Mind the schedule (working days 07:00–19:00). Manually it always works via **${ui.fetch}**.`,
      ],
    ],
  },

  help: {
    title: "Any questions left?",
    text: "We are happy to support you with the setup – also together with the vendor of your software.",
    contact: "Contact support",
    back: "All guides",
  },
})
