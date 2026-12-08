import type { UiLabels } from "../ui-labels"

// Guide texts. **…** marks a label of the web app (taken from ui-labels.ts so it always matches the screen),
// `…` a placeholder or technical value; see Rich in ../../_components/parts.tsx.
export const de = (ui: UiLabels) => ({
  meta: {
    title: "API-Import einrichten und nutzen",
    description:
      "Schritt-für-Schritt-Anleitung für Versicherer: das eigene Schadensystem an Claimity anbinden, Abfragen und Feldzuordnung einrichten und Fälle per Suche übernehmen statt abtippen.",
    socialDescription: "Fälle aus dem eigenen Schadensystem übernehmen statt abtippen.",
  },
  breadcrumbManual: "Anleitungen",
  eyebrow: "Anleitung für Versicherer",
  title: "API-Import einrichten und nutzen",
  intro: `Mit dem API-Import übernehmen Sie einen Fall aus Ihrem eigenen Schadensystem, statt ihn abzutippen: Sie suchen den Schaden, wählen den Treffer und erhalten das Erfassungsformular bereits ausgefüllt. Die Anbindung richten Sie einmal ein. Danach steht der Import allen Mitarbeitenden unter «${ui.navNewCase}» zur Verfügung.`,
  tocTitle: "Auf dieser Seite",
  enlarge: "Bild vergrössern",
  badges: {
    admin: "Für Administratoren",
    everyone: "Für alle Mitarbeitenden",
    technical: "Mit IT-Unterstützung",
  },
  tableHead: {
    field: "Feld",
    meaning: "Bedeutung",
    option: "Option",
    column: "Spalte",
    kind: "Anmeldung",
    result: "Ergebnis",
    step: "Schritt",
    path: "Pfad im Treffer",
    target: "Feld in Claimity",
    problem: "Beobachtung",
    solution: "Ursache und Lösung",
  },

  overview: {
    title: "Überblick",
    blocksIntro: "Die Einrichtung besteht aus drei Bausteinen, die aufeinander aufbauen:",
    blocks: [
      "**Verbindung** – die Adresse Ihres Schadensystems und wie sich Claimity dort anmeldet.",
      "**Abfrage** – wonach im Schadensystem gesucht wird, zum Beispiel nach Kennzeichen oder Schadensnummer. Jede Abfrage gehört zu einer Fallkategorie.",
      "**Mapping** – welche Angabe aus der Antwort Ihres Systems in welches Feld von Claimity gehört.",
    ],
    flow: "Sobald eine Abfrage ein Standard-Mapping hat, können Ihre Mitarbeitenden sie beim Erfassen eines neuen Falls verwenden.",
    needsTitle: "Voraussetzungen",
    needs: [
      `**Einrichten** können nur Administratoren Ihrer Versicherung. Alle anderen sehen an dieser Stelle den Hinweis «${ui.adminOnly}».`,
      "**Importieren** können alle Mitarbeitenden Ihrer Organisation.",
      "Ihr Schadensystem bietet eine Schnittstelle (REST), die über das Internet erreichbar ist und Daten im Format JSON liefert.",
      "Sie kennen die Angaben zur Schnittstelle: Adresse, Art der Anmeldung, Zugangsdaten sowie Pfade und Suchparameter. Sie erhalten sie vom Hersteller Ihres Systems oder von Ihrer IT.",
    ],
  },

  open: {
    title: "API-Import öffnen",
    steps: [
      `Öffnen Sie im Menü links **${ui.navSettings}**.`,
      `Wechseln Sie auf den Reiter **${ui.tabImport}**. In einem breiten Fenster heisst er **${ui.tabImportLong}**.`,
      `Ist noch nichts eingerichtet, führt **${ui.newConnection}** zum ersten Schritt. Danach sehen Sie hier die Verbindung und darunter ihre Abfragen.`,
    ],
    figure: {
      alt: `Einstellungen, Reiter ${ui.tabImport}: eine Verbindung und zwei Abfragen`,
      caption:
        "Oben die Verbindung zum Schadensystem, darunter die Abfragen. Die zweite Abfrage hat noch kein Mapping und ist deshalb im Import noch nicht nutzbar.",
    },
    tableIntro: "Die Tabelle zeigt für jede Abfrage, wie weit sie eingerichtet ist:",
    rows: [
      [
        ui.stepQuery,
        `Name, Methode und Pfad. **${ui.openQuery}** am Zeilenende öffnet die Abfrage. Eine ausgeschaltete Abfrage trägt den Vermerk «${ui.queryInactive}».`,
      ],
      [ui.category, "Die Fallkategorie, für die diese Abfrage im Import angeboten wird."],
      [
        ui.stepMapping,
        `Die Version des Standard-Mappings – oder «${ui.mappingMissing}». Ohne Standard-Mapping erscheint die Abfrage nicht im Import.`,
      ],
      [ui.wizFilter, "Anzahl der Suchfelder, die Ihre Mitarbeitenden beim Import ausfüllen."],
    ] as [string, string][],
    more: [
      `Unter der Tabelle stehen die Kategorien, für die es noch keine Abfrage gibt. Ein Klick legt eine Abfrage für diese Kategorie an.`,
      `**${ui.addConnection}** bindet ein zweites System an. Bei mehreren Verbindungen wechseln Sie über den Namen der Verbindung.`,
      `**${ui.edit}** öffnet die Verbindung, **${ui.delete}** entfernt sie. Abfragen und Mappings dieser Verbindung funktionieren danach nicht mehr.`,
    ],
  },

  connection: {
    title: "Verbindung anlegen",
    intro:
      "Die Verbindung beschreibt Ihr Schadensystem. In den meisten Fällen genügt eine einzige Verbindung, auch wenn Sie mehrere Abfragen einrichten.",
    system: {
      title: ui.secSystem,
      rows: [
        [
          ui.connName,
          "Frei wählbare Bezeichnung des Systems. Unter diesem Namen erscheint es beim Import, wenn mehrere Systeme zur Auswahl stehen.",
        ],
        [
          ui.baseUrl,
          "Die Grundadresse der Schnittstelle ohne Pfad, zum Beispiel `https://api.ihr-system.example`. Die Pfade stehen in den Abfragen. Die Adresse beginnt mit `https://` oder `http://`.",
        ],
        [
          ui.active,
          "Mit dem Schalter oben rechts schalten Sie eine Verbindung vorübergehend aus, ohne sie zu löschen.",
        ],
      ] as [string, string][],
    },
    auth: {
      title: ui.secAuth,
      intro:
        "Wählen Sie die Art, mit der sich Claimity bei Ihrem System ausweist. Welche zutrifft, steht in der Dokumentation der Schnittstelle. Je nach Auswahl erscheinen die passenden Felder.",
      rows: [
        [
          ui.tileApiKey,
          "Ein fester Schlüssel, der bei jeder Abfrage in einem Header mitgeschickt wird. Sie geben den Schlüssel, den Namen des Headers (üblich: `Authorization` oder `X-API-Key`) und bei Bedarf ein Präfix an (bei `Authorization` meist `Bearer`).",
        ],
        [ui.tileBasic, "Benutzername und Passwort werden bei jeder Abfrage mitgeschickt (Basic Auth)."],
        [
          ui.tileOauth,
          "Claimity holt mit Client-ID und Client-Secret an der Token-Adresse ein Token und verwendet es für die Abfragen (OAuth2 Client Credentials). Optional geben Sie Berechtigungen (Scope) an.",
        ],
        [
          ui.tileJwt,
          "Claimity meldet sich mit Benutzername und Passwort an einer Login-Adresse an und verwendet das Token aus der Antwort. Die Anmeldedaten gehen wahlweise als JSON oder als Formular.",
        ],
      ] as [string, string][],
      advanced: `Unter **${ui.connAdvanced}** hinterlegen Sie zusätzliche Header, die bei jeder Abfrage mitgehen, und passen bei Bedarf die technischen Feldnamen der Anmeldung an – zum Beispiel, wenn das Token in der Antwort Ihres Systems an einer anderen Stelle steht.`,
      figure: {
        alt: `Formular ${ui.newConnection} mit System, der Anmeldung ${ui.tileOauth} und einem erfolgreichen Verbindungstest`,
        caption: `Eine neue Verbindung mit der Anmeldung «${ui.tileOauth}». Rechts das Ergebnis des Verbindungstests.`,
      },
    },
    test: {
      title: ui.testConnection,
      intro: `Prüfen Sie die Anmeldung, bevor Sie speichern: **${ui.testConnection}** verwendet die Werte, die gerade im Formular stehen. Was geprüft wird, hängt von der Art der Anmeldung ab.`,
      rows: [
        [
          `${ui.tileOauth}, ${ui.tileJwt}`,
          `Claimity holt ein Token. Das Ergebnis lautet «${ui.tokenOk}» oder «${ui.tokenNotOk}». **${ui.showResponse}** zeigt, was Ihr System geantwortet hat.`,
        ],
        [
          `${ui.tileApiKey}, ${ui.tileBasic}`,
          `Claimity ruft die Basis-Adresse einmal ab. Unter **${ui.testPath}** geben Sie am besten einen Pfad an, der eine Anmeldung verlangt – eine offene Adresse antwortet unabhängig von den Zugangsdaten. Das Ergebnis lautet «${ui.requestOk}», «${ui.requestDenied}» oder «${ui.requestOther}».`,
        ],
      ] as [string, string][],
      save: `Mit **${ui.createConnection}** speichern Sie die Verbindung; bei einer bestehenden Verbindung heisst der Knopf **${ui.save}**.`,
    },
    secretsTitle: "Zugangsdaten sind geschützt",
    secrets: `Schlüssel, Passwörter und Secrets werden verschlüsselt gespeichert und danach nie wieder angezeigt, auch Administratoren nicht. Beim Bearbeiten steht an ihrer Stelle «${ui.stored}»; mit **${ui.replace}** geben Sie einen neuen Wert ein. Ändern Sie die Basis-Adresse oder die Token- bzw. Login-Adresse, müssen Sie die Zugangsdaten neu eingeben – gespeicherte Zugangsdaten gehen nie an eine neue Adresse.`,
  },

  query: {
    title: "Abfrage anlegen",
    intro: `Eine Abfrage legt fest, wie im Schadensystem gesucht wird. Sie legen sie in der Übersicht mit **${ui.newQuery}** an. Jede Abfrage hat drei Schritte, die oben als Reiter stehen: **${ui.stepQuery}**, **${ui.stepMapping}** und **${ui.stepTest}**.`,
    basics: {
      title: ui.qBasics,
      rows: [
        [
          ui.qName,
          "Sagt, wonach gesucht wird, zum Beispiel «Fahrzeugschäden nach Kennzeichen». Ihre Mitarbeitenden sehen den Namen beim Import.",
        ],
        [
          ui.category,
          `Die Fallkategorie, für die die Abfrage gilt: ${ui.catVehicle}, ${ui.catAppraiser}, ${ui.catFraud} oder ${ui.catSpecial}. Von ihr hängt ab, welche Felder im Mapping zur Verfügung stehen.`,
        ],
        [ui.method, "Die HTTP-Methode der Schnittstelle, meist `GET`, bei Suchen mit Anfrage-Inhalt `POST`."],
        [
          ui.path,
          "Wird an die Basis-Adresse der Verbindung angehängt, zum Beispiel `/claims`. Der Pfad darf Platzhalter enthalten, etwa `/claims/{{claimNumber}}`.",
        ],
      ] as [string, string][],
      placeholdersTitle: "Platzhalter werden zu Suchfeldern",
      placeholders:
        "Ein Platzhalter in doppelten geschweiften Klammern, zum Beispiel `{{plate}}`, steht für einen Wert, den Ihre Mitarbeitenden beim Import eingeben. Jeder Platzhalter erscheint dort als eigenes Suchfeld. Platzhalter sind im Pfad, in den URL-Parametern und im Anfrage-Inhalt erlaubt. Eingegebene Suchwerte werden sicher in die Adresse eingesetzt: Sie können weder den Pfad wechseln noch Parameter anhängen.",
      figure: {
        alt: `Schritt ${ui.stepQuery}: Grunddaten, Probelauf mit zwei Treffern und die Zeilen unter ${ui.qAdvanced}`,
        caption: "Eine Abfrage nach Kennzeichen. Der Probelauf hat zwei Treffer geliefert und zeigt den ersten.",
      },
    },
    advanced: {
      title: ui.qAdvanced,
      intro: "Diese Angaben sind optional. Jede Zeile zeigt den aktuellen Wert und lässt sich einzeln ändern.",
      rows: [
        [
          ui.resultRoot,
          "Die Stelle in der Antwort, an der die Treffer stehen, als JSONPath – zum Beispiel `$.items`. Bleibt das Feld leer, gilt die ganze Antwort als Trefferliste.",
        ],
        [
          ui.queryParams,
          "Liste aus Name und Wert, die als `?name=wert` an den Pfad angehängt wird. Ein Wert darf einen Platzhalter enthalten, zum Beispiel `plate` mit dem Wert `{{plate}}`.",
        ],
        [
          ui.body,
          "Für Schnittstellen, die die Suche als Inhalt einer `POST`-Anfrage erwarten: ein JSON-Objekt, ebenfalls mit Platzhaltern.",
        ],
        [
          ui.paging,
          "Wie Ihr System Seiten erwartet (Name des Seiten-Parameters, Seitengrösse). Nötig, wenn eine Suche viele Treffer liefern kann.",
        ],
      ] as [string, string][],
    },
    trial: {
      title: ui.trial,
      intro:
        "Der Probelauf fragt Ihr Schadensystem wirklich ab und zeigt die Antwort. So sehen Sie sofort, ob Adresse, Anmeldung und Suchparameter stimmen.",
      steps: [
        `Speichern Sie die Abfrage. Der Probelauf steht nach dem ersten Speichern zur Verfügung und verwendet immer den gespeicherten Stand; bei ungespeicherten Änderungen heisst der Knopf **${ui.saveAndTrial}**.`,
        `Füllen Sie die Suchfelder mit einem Wert, den es in Ihrem System gibt. **${ui.applySample}** setzt den angezeigten Beispielwert ein.`,
        `Klicken Sie auf **${ui.trialRun}**. Claimity zeigt die Anzahl der Treffer und den ersten Treffer; **${ui.allHits}** zeigt alle.`,
      ],
      note: `Meldet der Probelauf keine Treffer, obwohl Ihr System Daten liefert, stimmt meist die Angabe **${ui.resultRoot}** nicht. Die Antwort des Probelaufs dient im nächsten Schritt als Beispiel für das Mapping.`,
      requestTitle: "Beispiel: Anfrage an das Schadensystem",
      answerTitle: "Beispiel: Antwort des Schadensystems (gekürzt)",
    },
  },

  mapping: {
    title: "Felder zuordnen (Mapping)",
    intro: `Jedes Schadensystem benennt seine Angaben anders. Im Schritt **${ui.stepMapping}** legen Sie fest, welche Angabe eines Treffers in welches Feld von Claimity gehört. Was Sie nicht zuordnen, bleibt im Formular leer und wird beim Import von Hand ergänzt.`,
    fields: {
      title: "Feld für Feld zuordnen",
      layout: `Die Seite hat drei Spalten: links die **${ui.claimityFields}** mit dem Fortschritt, in der Mitte das gewählte Feld, rechts die **${ui.answer}** – ein Treffer aus dem letzten Probelauf. Fehlt ein Beispiel, laden Sie es mit **${ui.loadSample}**; mit **${ui.otherSample}** suchen Sie nach einem anderen Fall, und mit den Pfeilen blättern Sie durch die Treffer.`,
      steps: [
        `Wählen Sie links ein Feld. Die Schnellfilter **${ui.quickMissing}**, **${ui.quickMapped}** und **${ui.quickAll}** sowie das Suchfeld helfen bei langen Listen. Felder mit der Markierung «${ui.required}» braucht Claimity, um den Fall anzulegen.`,
        `Klicken Sie rechts in der Antwort auf den passenden Wert und dann auf **${ui.applyPath}**. Der Pfad steht nun unter **${ui.source}**; Sie können ihn auch von Hand eintragen, zum Beispiel \`$.vehicle.make\`.`,
        `Öffnen Sie bei Bedarf **${ui.transformations}**, um den Wert umzuformen (siehe unten).`,
        `**${ui.fieldPreview}** zeigt, was für dieses Feld aus dem Beispiel entsteht.`,
        `Sichern Sie die Zuordnung mit **${ui.save}**. Der Hinweis «${ui.unsaved}» erinnert daran, solange etwas offen ist.`,
      ],
      figure: {
        alt: `Schritt ${ui.stepMapping}: links die Claimity-Felder, in der Mitte das Feld Marke mit Quelle und Verarbeitungsschritt, rechts die Antwort des Systems`,
        caption:
          "Das Feld «Marke» liest den Wert «make» aus dem Treffer und übersetzt ihn danach mit einer Wertetabelle.",
      },
      pathNote:
        "Ein Pfad bezieht sich immer auf einen einzelnen Treffer, nicht auf die ganze Antwort: `$.claimNumber` ist die Schadensnummer dieses Treffers.",
      exampleTitle: "Beispiel einer Zuordnung",
      exampleRows: [
        ["$.claimNumber", "Schadensnummer"],
        ["$.lossDate", "Schadendatum"],
        ["$.policyHolder.name", "Versicherungsnehmer: Name"],
        ["$.vehicle.plate", "Versicherungsnehmer: Kennzeichen"],
        ["$.vehicle.make", "Versicherungsnehmer: Marke – mit Wertetabelle, aus «VW» wird «Volkswagen»"],
        ["$.coverage", "Sparte – mit Zuordnung der Auswahlwerte, aus «TK» wird «Teilkasko»"],
      ] as [string, string][],
      kindTitle: ui.sourceKind,
      kindRows: [
        [ui.kindPath, "Der Normalfall: ein Wert aus dem Treffer, angegeben als Pfad."],
        [
          ui.kindConstant,
          "Immer derselbe Wert, unabhängig vom Treffer – zum Beispiel die Währung, wenn Ihr System sie nicht mitliefert.",
        ],
        [
          ui.kindWizard,
          "Der Wert stammt aus einem Eintrag, den die Mitarbeitenden beim Import aus einer Liste wählen (siehe «Auswahl beim Import»).",
        ],
      ] as [string, string][],
    },
    steps: {
      title: ui.transformations,
      intro: `Verarbeitungsschritte formen einen gelesenen Wert um. Sie wählen sie in der **${ui.palette}** aus; unter **${ui.steps}** laufen sie von oben nach unten ab, und die Reihenfolge lässt sich mit den Pfeilen ändern. Häufig gebraucht:`,
      rows: [
        ["trim · normalizeWhitespace", "Entfernt Leerzeichen am Rand bzw. doppelte Leerzeichen."],
        ["toUpper · toLower", "Schreibt in Gross- bzw. Kleinbuchstaben."],
        [
          "parseDate · dateFormat",
          "Liest ein Datum in einem abweichenden Format und gibt es im gewünschten Format aus.",
        ],
        ["number · round", "Macht aus Text eine Zahl bzw. rundet sie."],
        ["digitsOnly · regexReplace", "Behält nur die Ziffern bzw. ersetzt Text nach einem Suchmuster."],
        ["concat", "Setzt mehrere Werte zu einem Text zusammen, zum Beispiel Vor- und Nachname."],
        ["splitAddress", "Zerlegt eine Adresse in Strasse, PLZ und Ort."],
        [
          "default · coalesce",
          "Setzt einen Ersatzwert ein, wenn der Wert leer ist, bzw. nimmt den ersten gefüllten Wert.",
        ],
        ["lookup", "Übersetzt einen Code mit einer Wertetabelle (siehe unten)."],
        ["if", "Wählt je nach Bedingung den einen oder anderen Wert."],
      ] as [string, string][],
    },
    values: {
      title: "Codes übersetzen",
      enumTitle: "Felder mit festen Auswahlwerten",
      enumText: `Felder wie Sparte, Währung oder Besichtigungsart kennen in Claimity nur bestimmte Werte. Bei einem solchen Feld erscheint unter der Quelle der Block **${ui.enumMapping}**: Dort tragen Sie ein, welcher Wert Ihres Systems welchem Auswahlwert entspricht – zum Beispiel «TK» für Teilkasko. Der Wert aus dem aktuellen Beispiel lässt sich mit einem Klick übernehmen. Bleibt der Zielwert leer, wird der Wert unverändert übernommen.`,
      tablesTitle: ui.valueTables,
      tablesText: `Für alle anderen Felder gibt es Wertetabellen: Sie übersetzen einen Code Ihres Systems in den Wert, der in Claimity stehen soll. Die Tabellen stehen unterhalb der drei Spalten und gehören zur jeweiligen Version des Mappings.`,
      tableSteps: [
        `Legen Sie mit **${ui.newTable}** eine Tabelle an und geben Sie ihr einen eindeutigen Namen.`,
        `Tragen Sie die Zeilen ein: links **${ui.tableKey}**, rechts **${ui.tableValue}**. **${ui.addRow}** ergänzt eine weitere Zeile.`,
        `Fügen Sie beim gewünschten Feld unter **${ui.transformations}** den Schritt \`lookup\` hinzu und tragen Sie den Namen der Tabelle ein.`,
      ],
      tablesNote:
        "Benennen Sie eine Tabelle um, passt Claimity die Schritte an, die sie verwenden. Löschen Sie eine Tabelle, die noch verwendet wird, weist Claimity vorher darauf hin.",
      figure: {
        alt: `Bereich ${ui.valueTables} mit einer Tabelle, die Markenkürzel in Markennamen übersetzt`,
        caption: "Eine Wertetabelle: links der Code aus dem Schadensystem, rechts der Wert für Claimity.",
      },
    },
    selection: {
      title: "Auswahl beim Import",
      text: `Enthält ein Treffer mehrere Kandidaten – zum Beispiel mehrere beteiligte Personen oder Fahrzeuge –, kann Claimity die Mitarbeitenden beim Import wählen lassen. Unter **${ui.selection}** legen Sie dafür einen Namen fest, den Pfad zur Liste im Treffer und den Text, mit dem jeder Eintrag angezeigt wird. Felder mit dem Quell-Typ **${ui.kindWizard}** lesen ihren Wert dann aus dem gewählten Eintrag.`,
    },
    versions: {
      title: "Versionen und Standard",
      text: `Ein Mapping wird in Versionen geführt. **${ui.newVersion}** legt eine weitere Version an, zum Beispiel um eine Änderung in Ruhe vorzubereiten. Der Import verwendet immer die Version, die mit **${ui.setDefault}** als Standard markiert ist. Eine gelöschte Version lässt sich nicht wiederherstellen.`,
    },
  },

  test: {
    title: "Abfrage testen",
    intro: `Der Schritt **${ui.stepTest}** sucht genau so, wie es später der Import tut, und zeigt beide Seiten nebeneinander. Es wird dabei kein Fall angelegt.`,
    steps: [
      "Füllen Sie die Suchfelder aus.",
      `Klicken Sie auf **${ui.run}**.`,
      `Vergleichen Sie links die **${ui.outputRaw}** mit dem Ergebnis rechts unter **${ui.outputMapped}**. Dort stehen die Felder so, wie sie im Formular ankommen; **${ui.asJson}** zeigt dieselben Daten technisch.`,
    ],
    note: "Konnte ein Wert nicht sauber zugeordnet werden – etwa weil ein Auswahlwert unbekannt ist –, steht beim betroffenen Feld ein Hinweis. Ergänzen Sie dann die Zuordnung der Auswahlwerte oder die Wertetabelle.",
    figure: {
      alt: `Schritt ${ui.stepTest}: links die Antwort des Systems, rechts die zugeordneten Felder`,
      caption: "Links die Rohdaten aus dem Schadensystem, rechts die Felder, wie sie Claimity übernimmt.",
    },
  },

  importCase: {
    title: "Fall importieren",
    intro: "Ist die Einrichtung abgeschlossen, übernehmen alle Mitarbeitenden Fälle in wenigen Schritten.",
    steps: [
      `Öffnen Sie im Menü links **${ui.navNewCase}** und klicken Sie auf der Karte **${ui.apiImport}** auf **${ui.select}**.`,
      `Wählen Sie die Kategorie des Falls. Kategorien ohne eingerichtete Abfrage tragen den Vermerk «${ui.noQueryBadge}».`,
      `Gibt es mehrere Systeme oder Abfragen für die Kategorie, wählen Sie im Schritt **${ui.wizConnection}** die passende. Gibt es nur eine, überspringt Claimity diesen Schritt.`,
      `Füllen Sie im Schritt **${ui.wizFilter}** die Suchfelder aus und klicken Sie auf **${ui.search}**.`,
      `Im Schritt **${ui.wizResults}** sehen Sie die Treffer mit den wichtigsten Angaben. **${ui.showValues}** zeigt alles, was übernommen wird. Mit **${ui.importHit}** wählen Sie den Treffer.`,
      "Das Erfassungsformular öffnet sich mit den übernommenen Angaben. Prüfen Sie die Werte, ergänzen Sie, was fehlt, und legen Sie den Fall wie gewohnt an.",
    ],
    figureNew: {
      alt: `Seite ${ui.newCaseTitle} mit den Karten ${ui.manualEntry} und ${ui.apiImport}`,
      caption: `Der Einstieg unter «${ui.navNewCase}». Administratoren gelangen über das Zahnrad zur Einrichtung.`,
    },
    figureSearch: {
      alt: `Import, Schritt ${ui.wizFilter}, mit einem ausgefüllten Suchfeld`,
      caption: "Die Suchfelder stammen aus den Platzhaltern der Abfrage.",
    },
    figureResults: {
      alt: `Import, Schritt ${ui.wizResults}, mit zwei Treffern`,
      caption: `Zwei Treffer zum selben Kennzeichen. «${ui.importHit}» übernimmt den gewählten Schaden.`,
    },
    figureForm: {
      alt: "Erfassungsformular für einen Fahrzeugschaden mit den übernommenen Angaben",
      caption:
        "Das vorbefüllte Formular. Die Schadensart war im Mapping nicht zugeordnet und wird hier von Hand gewählt.",
    },
    notesTitle: "Gut zu wissen",
    notes: [
      "Liefert die Suche genau einen Treffer, öffnet Claimity das Formular direkt – ausser wenn zuerst ein Eintrag aus einer Liste gewählt werden muss.",
      "Der Import legt noch keinen Fall an. Der Fall entsteht erst, wenn Sie das Formular einreichen. Bis dahin können Sie alle Werte ändern.",
      "Die übernommenen Daten stehen 30 Minuten bereit. Öffnen Sie das Formular später, suchen Sie den Schaden erneut.",
      "Claimity liest nur aus Ihrem Schadensystem. Dort wird nichts verändert.",
      "Jede Suche wird protokolliert: welche Verbindung, welche Abfrage und wie viele Treffer.",
    ],
  },

  faq: {
    title: "Häufige Fragen und Probleme",
    rows: [
      [
        `In den Einstellungen steht «${ui.adminOnly}».`,
        `Die Einrichtung ist Administratoren Ihrer Versicherung vorbehalten. Den Import selbst können Sie trotzdem unter «${ui.navNewCase}» nutzen.`,
      ],
      [
        `Die Karte «${ui.apiImport}» zeigt «${ui.notSetUp}».`,
        "Es gibt noch keine Verbindung. Ein Administrator richtet sie in den Einstellungen ein.",
      ],
      [
        `Eine Kategorie trägt den Vermerk «${ui.noQueryBadge}».`,
        "Für diese Kategorie gibt es noch keine Abfrage. Damit der Import Daten übernehmen kann, braucht die Abfrage zudem ein Standard-Mapping. Beides zeigt die Tabelle der Abfragen.",
      ],
      [
        `Der Verbindungstest meldet «${ui.tokenNotOk}» oder «${ui.requestDenied}».`,
        `Prüfen Sie die Zugangsdaten und die Token- bzw. Login-Adresse. **${ui.showResponse}** zeigt die Antwort Ihres Systems, die oft den Grund nennt.`,
      ],
      [
        "Eine Meldung beginnt mit «Das Fremdsystem …» und nennt einen HTTP-Status.",
        "Ihr Schadensystem hat die Anfrage abgelehnt. Die Meldung sagt, ob die Anmeldung oder die Abfrage betroffen ist: bei 401 oder 403 die Zugangsdaten prüfen, bei 404 Basis-Adresse und Pfad, bei 400 Parameter und Anfrage-Inhalt. Bei 429 oder 5xx später erneut versuchen.",
      ],
      [
        "Der Probelauf findet keine Treffer.",
        `Prüfen Sie den Suchwert und die Angabe **${ui.resultRoot}**: Sie muss auf die Liste der Treffer in der Antwort zeigen.`,
      ],
      [
        "Beim Speichern der Verbindung werden die Zugangsdaten erneut verlangt.",
        "Die Basis-Adresse oder die Token- bzw. Login-Adresse wurde geändert. Geben Sie die Zugangsdaten neu ein.",
      ],
      [
        "Ein Feld bleibt nach dem Import leer.",
        `Das Feld ist nicht zugeordnet, der Treffer enthält an dieser Stelle keinen Wert, oder die Wertetabelle kennt den Code nicht. Der Schritt **${ui.stepTest}** zeigt, was ankommt.`,
      ],
      [
        "Ein Auswahlfeld zeigt nach dem Import keinen Wert.",
        `Ihr System liefert einen Wert, den Claimity nicht kennt. Ergänzen Sie ihn beim Feld unter **${ui.enumMapping}**.`,
      ],
      [
        "Eine Änderung am Mapping wirkt im Import nicht.",
        `Der Import verwendet die Standard-Version. Prüfen Sie, ob Ihre Änderung gespeichert ist und ob die bearbeitete Version mit **${ui.setDefault}** markiert ist.`,
      ],
    ] as [string, string][],
  },

  help: {
    title: "Noch Fragen?",
    text: "Wir unterstützen Sie gerne bei der Anbindung – auch gemeinsam mit dem Hersteller Ihres Schadensystems.",
    contact: "Support kontaktieren",
    back: "Alle Anleitungen",
  },
})

export type InsurerImportMessages = ReturnType<typeof de>
