import type { UiLabels } from "../ui-labels"

// Guide texts. **…** marks a label of the web app (taken from ui-labels.ts so it always matches the screen),
// `…` a placeholder or technical value; see Rich in parts.tsx.
export const de = (ui: UiLabels) => ({
  meta: {
    title: "Experten-Export einrichten und nutzen",
    description:
      "Schritt-für-Schritt-Anleitung: Exportformulare in Claimity anlegen, Falldaten als Datei oder per API an das eigene Expertensystem übergeben und Gutachten zurückholen.",
    socialDescription: "Falldaten als Datei oder per API an das eigene Expertensystem übergeben.",
  },
  breadcrumbManual: "Anleitungen",
  eyebrow: "Anleitung für Experten",
  title: "Experten-Export einrichten und nutzen",
  intro:
    "Mit dem Experten-Export übergeben Sie die Daten eines Falls an Ihre eigene Software – als Datei zum Herunterladen oder direkt über eine Schnittstelle (API). Wie die Daten aussehen, legen Sie einmal in einem Exportformular fest. Danach genügt auf der Fallseite ein Klick.",
  tocTitle: "Auf dieser Seite",
  enlarge: "Bild vergrössern",
  badges: {
    admin: "Für Administratoren",
    everyone: "Für alle Mitglieder",
    technical: "Mit IT-Unterstützung",
  },
  tableHead: {
    field: "Feld",
    meaning: "Bedeutung",
    option: "Option",
    func: "Funktion",
    problem: "Beobachtung",
    solution: "Ursache und Lösung",
  },

  overview: {
    title: "Überblick",
    channelsIntro: "Ein Exportformular nutzt einen von zwei Wegen:",
    channels: [
      `**${ui.channelFile}** – Claimity erzeugt eine Datei im Format JSON, XML oder CSV, auf Wunsch als ZIP-Paket zusammen mit den Falldokumenten. Sie laden die Datei herunter und lesen sie in Ihre Software ein.`,
      `**${ui.channelApi}** – Claimity sendet die Daten direkt an die Schnittstelle Ihrer Software. Auf Wunsch merkt sich Claimity die Fallnummer, die Ihr System vergibt, und holt das fertige Gutachten später von dort zurück.`,
    ],
    needsTitle: "Voraussetzungen",
    needs: [
      `**Einrichten** können Administratoren Ihrer Expertenorganisation. Nur sie sehen in den Einstellungen den Reiter **${ui.tabExports}**.`,
      "**Exportieren** können alle Mitglieder Ihrer Organisation, sobald mindestens ein Exportformular besteht.",
      "Exportiert werden kann ein Fall, der Ihrer Organisation zugewiesen ist und den Sie angenommen haben.",
      "Mitgegeben werden nur die allgemeinen Falldokumente, die für alle Parteien sichtbar sind. Interne Dateien und Anhänge aus Nachrichten an einzelne Parteien bleiben in Claimity.",
    ],
  },

  forms: {
    title: "Exportformulare öffnen",
    steps: [
      `Öffnen Sie im Menü links **${ui.navSettings}**.`,
      `Wechseln Sie auf den Reiter **${ui.tabExports}**. Sie sehen alle Exportformulare Ihrer Organisation mit Kanal, Format und Ziel.`,
      `Ein Klick auf den Namen öffnet ein Formular zum Bearbeiten. Über das Menü **…** am Zeilenende erreichen Sie **${ui.edit}** und **${ui.delete}**.`,
      `Mit **${ui.create}** legen Sie ein neues Formular an.`,
    ],
    figure: {
      alt: `Einstellungen mit dem Reiter ${ui.tabExports} und zwei Exportformularen`,
      caption: `Der Reiter «${ui.tabExports}» in den Einstellungen. Das Formular mit der Markierung «${ui.badgeDefault}» ist beim Exportieren vorausgewählt.`,
    },
  },

  create: {
    title: "Exportformular anlegen",
    intro: `Das Exportformular ist eine einzige Seite mit mehreren Abschnitten. Die Liste **${ui.sections}** links führt zu jedem Abschnitt und zeigt, wo noch eine Angabe fehlt. Über dem Formular steht in einer Zeile, was das Formular tut (Kanal, Format, Dokumente). Die Knöpfe zum Speichern und Abbrechen bleiben beim Scrollen sichtbar.`,
    basics: {
      title: `1. ${ui.secBasics}`,
      rows: [
        [
          ui.name,
          "Frei wählbar, aber eindeutig innerhalb Ihrer Organisation. Unter diesem Namen wählen Ihre Mitarbeitenden das Formular beim Exportieren aus.",
        ],
        [
          ui.language,
          "Sprache, in der Auswahlwerte ausgegeben werden – zum Beispiel Sparte, Schadensart oder Status. Der Fall selbst wird nicht übersetzt.",
        ],
        [
          ui.isDefault,
          "Dieses Formular ist im Export-Dialog eines Falls vorausgewählt. Es kann nur ein Standardformular geben; um es zu wechseln, legen Sie ein anderes Formular als Standard fest.",
        ],
        [
          ui.exportTarget,
          `**${ui.channelFile}** erzeugt eine Datei. **${ui.channelApi}** überträgt die Daten an Ihre Software und blendet die zusätzlichen Abschnitte **${ui.secTarget}** und **${ui.secReadback}** ein (siehe «Anbindung an ein externes System»).`,
        ],
      ] as [string, string][],
      figure: {
        alt: `Neues Exportformular: Abschnittsliste, Name, Sprache, ${ui.isDefault} und ${ui.exportTarget}`,
        caption: "Kopf des Formulars mit Zusammenfassung, Abschnittsliste und Grundlagen.",
      },
    },
    format: {
      title: `2. ${ui.secFormat}`,
      rows: [
        [
          ui.fileFormat,
          `JSON, XML oder CSV. Bei CSV wählen Sie zusätzlich das **${ui.csvDelimiter}** (Semikolon, Komma, Tabulator oder Pipe).`,
        ],
        [
          ui.fileName,
          "Name der heruntergeladenen Datei. Platzhalter wie im Template sind erlaubt, zum Beispiel `claim-{{claim.externalKey}}`. Die Dateiendung ergänzt Claimity passend zum Format, unzulässige Zeichen werden ersetzt.",
        ],
        [ui.docStrategy, "Legt fest, ob und wie Falldokumente mitgegeben werden (siehe nächste Tabelle)."],
      ] as [string, string][],
      strategyRows: [
        [ui.docNone, "Der Export enthält nur die Falldaten."],
        [
          ui.docMeta,
          "Das Template kann die Angaben zu jedem Dokument ausgeben (Dateiname, Dateityp), aber nicht den Inhalt.",
        ],
        [
          ui.docInline,
          "Das Template kann zusätzlich den Inhalt jedes Dokuments als Base64-Text ausgeben. Geeignet, wenn Ihre Software alles in einer einzigen Datei erwartet.",
        ],
        [
          ui.docZip,
          "Sie erhalten ein ZIP-Paket mit der Exportdatei und den Dokumenten als einzelne Dateien. Für die meisten Büros die praktischste Variante.",
        ],
      ] as [string, string][],
      privacy:
        "Dateinamen sind sichtbarer als der Inhalt: Sie stehen im Download-Ordner und in E-Mail-Anhängen. Verwenden Sie Personendaten im Dateinamen nur bewusst.",
      figure: {
        alt: `Abschnitt ${ui.secFormat} mit Dateiname und den vier Dokumentstrategien`,
        caption: `Dateiname mit Platzhalter und die Dokumentstrategie «${ui.docZip}».`,
      },
    },
    template: {
      title: `3. ${ui.secTemplate}`,
      intro:
        "Das Template ist die Vorlage Ihrer Exportdatei. Sie schreiben die Struktur so, wie Ihre Software sie erwartet, und setzen an den Stellen, an denen Falldaten stehen sollen, Platzhalter in doppelten geschweiften Klammern ein. Beim Export ersetzt Claimity jeden Platzhalter durch den Wert des Falls.",
      steps: [
        `Links unter **${ui.placeholders}** finden Sie alle Felder, gruppiert nach Thema, mit Suchfeld. Welche Felder es gibt, richtet sich nach Ihrer Fachkategorie.`,
        `Setzen Sie den Cursor im **${ui.templateEditor}** an die gewünschte Stelle und klicken Sie auf ein Feld – der Platzhalter wird eingefügt.`,
        `Unter **${ui.functions}** stehen Funktionen bereit, mit denen Sie Werte umformen, zum Beispiel ein Datum formatieren.`,
        `**${ui.formatBtn}** rückt das Template sauber ein. Claimity prüft laufend, ob das Template gültiges JSON, XML bzw. CSV ist.`,
      ],
      exampleTitle: "Beispiel: Template (JSON)",
      resultTitle: "Ergebnis für einen Fall",
      placeholderRows: [
        [
          "{{claim.externalKey}}",
          "Angaben zum Fall: Schadenreferenz, Kategorie, Status, Erstelldatum, Versicherer und Ansprechperson.",
        ],
        [
          "{{payload.insured.name}}",
          "Angaben aus der Schadenmeldung: Versicherungsnehmer, Gegenpartei, Fahrzeug, Werkstatt, Schadenort, Besichtigung.",
        ],
        [
          "{{json(payload.remarks)}}",
          "Gibt den Wert als fertigen JSON-Wert samt Anführungszeichen aus. Sicher bei Texten mit Zeilenumbrüchen oder Anführungszeichen; den Platzhalter dann ohne eigene Anführungszeichen setzen.",
        ],
        [
          "{{documents[n].fileName}}",
          "Angaben zu den Dokumenten. `n` steht für jedes Dokument: Der Block wird beim Export automatisch für alle Dokumente wiederholt. Weitere Felder: `contentType`, `contentBase64`.",
        ],
      ] as [string, string][],
      functionsTitle: "Funktionen",
      functionsIntro:
        "Funktionen stehen innerhalb der geschweiften Klammern und lassen sich verschachteln. Datumsformate folgen dem Muster `dd.MM.yyyy HH:mm`.",
      functionRows: [
        ['dateFormat(dateParse(wert), "dd.MM.yyyy")', "Liest ein Datum und gibt es im gewünschten Format aus."],
        [
          'toTimezone(dateParse(wert), "Europe/Zurich", "yyyy-MM-dd HH:mm")',
          "Rechnet einen Zeitpunkt in eine Zeitzone um und formatiert ihn.",
        ],
        [
          'map(wert, {"Teilkasko":"TK"}, "UNK")',
          "Übersetzt einen Wert anhand einer Tabelle; der letzte Wert gilt, wenn nichts passt. `lookup` arbeitet identisch.",
        ],
        ['coalesce(a, b, "N/A")', "Nimmt den ersten Wert, der nicht leer ist."],
        ['defaultIfEmpty(wert, "Unbekannt")', "Setzt einen Ersatztext ein, wenn der Wert leer ist."],
        [
          "trim(wert) · upper(wert) · lower(wert) · proper(wert)",
          "Entfernt Leerzeichen am Rand bzw. schreibt in Grossbuchstaben, Kleinbuchstaben oder mit grossen Anfangsbuchstaben.",
        ],
        [
          'replace(wert, " ", "") · regexReplace(wert, "[^0-9+]", "")',
          "Ersetzt Text – entweder wörtlich oder nach einem Suchmuster (regulärer Ausdruck).",
        ],
        [
          'split(wert, "@", 1)',
          "Teilt einen Text am Trennzeichen und gibt den Teil mit der angegebenen Nummer zurück (Zählung ab 0).",
        ],
      ] as [string, string][],
      enumNoteTitle: "Auswahlwerte kommen in der Sprache des Formulars an",
      enumNote: `Felder mit festen Auswahlwerten – etwa Sparte, Schadensart oder Status – liefern im Template den Anzeigetext in der Sprache des Formulars, zum Beispiel «Teilkasko», nicht einen internen Schlüssel. Eine Übersetzungstabelle in \`map\` muss deshalb genau diese Texte verwenden. Wählen Sie links ein Feld aus: Unter **${ui.localizedValues}** zeigt Claimity die möglichen Werte, ein Klick fügt den Wert ein.`,
      figure: {
        alt: `Abschnitt ${ui.secTemplate}: links die verfügbaren Platzhalter, rechts der Template-Editor mit einem JSON-Template`,
        caption: "Links die Felder zum Einfügen, rechts das Template.",
      },
    },
    preview: {
      title: `4. ${ui.secPreview}`,
      intro: "Prüfen Sie das Formular mit einem echten Fall, bevor Sie es verwenden.",
      steps: [
        `Wählen Sie unter **${ui.sampleClaim}** einen Fall Ihrer Organisation.`,
        `**${ui.preview}** zeigt das Ergebnis direkt auf der Seite. Dabei wird nichts heruntergeladen und nichts versendet.`,
        `**${ui.testDownload}** lädt die Datei so herunter, wie sie beim echten Export entsteht – ideal, um das Einlesen in Ihre Software zu testen.`,
        `Ändern Sie danach das Formular, weist Claimity darauf hin («${ui.stale}»). Erzeugen Sie die Vorschau dann neu.`,
      ],
      figure: {
        alt: `Abschnitt ${ui.secPreview} mit ausgewähltem Beispielfall und dem erzeugten Inhalt`,
        caption: "Die Vorschau zeigt, was der Export für den gewählten Fall liefert.",
      },
    },
    save: {
      title: "5. Speichern",
      text: `Mit **${ui.saveCreate}** sichern Sie das Formular; bei einem bestehenden Formular heisst der Knopf **${ui.saveEdit}**. Fehlt noch eine Angabe, springt die Seite zum betroffenen Abschnitt und zeigt dort die Meldung. **${ui.cancel}** führt zurück zur Liste – bei ungespeicherten Änderungen fragt Claimity vorher nach.`,
    },
  },

  api: {
    title: "Anbindung an ein externes System (API)",
    intro: `Wenn Sie beim Exportziel **${ui.channelApi}** wählen, sendet Claimity die Falldaten direkt an die Schnittstelle Ihrer Software. Die nötigen Angaben – Adresse, Zugangsdaten, erwartetes Datenformat – erhalten Sie vom Hersteller oder Ihrer IT. Vorschau und Template funktionieren wie beim Datei-Export.`,
    target: {
      title: ui.secTarget,
      intro: `Ein Ziel beschreibt, wohin gesendet wird. Es wird getrennt vom Formular gespeichert: Mit **${ui.savedTarget}** verwenden Sie ein vorhandenes Ziel in weiteren Formularen wieder, mit **${ui.newTarget}** erfassen Sie ein neues. Änderungen an einem Ziel gelten für alle Formulare, die es verwenden.`,
      rows: [
        [
          ui.targetName,
          "Bezeichnung des Systems. Sie erscheint in der Formularliste, im Export-Dialog und bei den externen Referenzen.",
        ],
        [ui.baseUrl, "Grundadresse der Schnittstelle, zum Beispiel `https://api.ihr-system.example`."],
        [
          ui.auth,
          `Wie sich Claimity anmeldet: **${ui.authNone}**, API Key, Basic Auth, OAuth2 Client Credentials, Benutzername/Passwort mit Token (JWT) oder **${ui.authBody}**. Je nach Auswahl erscheinen die passenden Felder.`,
        ],
        [
          `${ui.method} / ${ui.route}`,
          "HTTP-Methode und Pfad unterhalb der Base URL, zum Beispiel `POST` und `/claims/import`. Die Route darf leer bleiben; eine vollständige Adresse zu einem anderen System wird abgelehnt.",
        ],
        [
          ui.contentType,
          "Reiner Medientyp, zum Beispiel `application/json` oder `text/xml` – ohne Zusatz wie `; charset=utf-8`.",
        ],
        [
          ui.responseIdPath,
          "Stelle in der Antwort Ihres Systems, an der die neu vergebene Fallnummer steht, zum Beispiel `$.data.caseId`. Claimity speichert sie als externe Referenz am Fall. Leer lassen, wenn keine Referenz gespeichert werden soll.",
        ],
      ] as [string, string][],
      secretsTitle: "Zugangsdaten sind geschützt",
      secrets:
        "Passwörter, Schlüssel und Secrets werden beim Speichern verschlüsselt und danach nie wieder angezeigt. Bleibt ein solches Feld beim Bearbeiten leer, behält Claimity den gespeicherten Wert. Ändern Sie Base URL, Token-Adresse oder die Art der Authentifizierung, müssen Sie die Zugangsdaten neu eingeben – gespeicherte Secrets gehen nie an eine neue Adresse.",
      moreTitle: "Weitere Einstellungen für besondere Zielsysteme",
      more: [
        `**${ui.payloadFormat}** – JSON oder XML; das Template folgt dem gewählten Format. Bei XML lassen sich leere Elemente weglassen, damit ein leerer Wert im Zielsystem nichts überschreibt.`,
        `**${ui.responseCheck}** – für Systeme, die auch im Fehlerfall «HTTP 200» antworten und das Ergebnis im Inhalt der Antwort mitteilen.`,
        `**${ui.followUp}** – für Systeme, die zuerst einen Auftrag anlegen und die Daten in einer zweiten Anfrage erwarten. Im Template der Folgeanfrage steht die vergebene Fallnummer als \`{{externalId}}\` bereit.`,
        `**${ui.authBody}** – für Systeme, die Benutzer und Schlüssel im Dateninhalt erwarten. Im Template stehen sie als \`[[auth.feldname]]\`; der echte Wert wird erst beim Senden eingesetzt und erscheint weder in der Vorschau noch im Protokoll.`,
        `**${ui.docStrategy}** – bei der API-Variante entweder **${ui.docNone}** oder **${ui.docApiInline}**; unter **${ui.docLimits}** begrenzen Sie Anzahl und Grösse der Dokumente.`,
      ],
      testTitle: "Testsendung",
      test: `Im Abschnitt **${ui.secPreview}** zeigt die Vorschau auch bei der API-Variante nur die erzeugten Daten und sendet nichts. **${ui.testApi}** dagegen überträgt den gewählten Fall wirklich an Ihr System und legt ihn dort an; Claimity fragt vorher nach.`,
      figure: {
        alt: `Abschnitt ${ui.secTarget} mit der Anfrage an das Ziel und dem Zugang zum Ziel`,
        caption: "Ein neues Ziel mit Adresse, Anmeldung per API Key und Antwortpfad zur externen ID.",
      },
    },
    readback: {
      title: `${ui.secReadback}: Gutachten automatisch übernehmen`,
      intro: `Entsteht das Gutachten in Ihrer Software, kann Claimity es von dort abholen und am Fall ablegen. Voraussetzung ist der **${ui.responseIdPath}** im Abschnitt **${ui.secTarget}** – ohne die Fallnummer Ihres Systems kann nichts zurückgelesen werden.`,
      rows: [
        [
          ui.rbAuto,
          "Eingeschaltet prüft Claimity im Hintergrund, ob das Gutachten fertig ist. Ausgeschaltet wird das Gutachten nur geholt, wenn jemand es auf der Fallseite abruft.",
        ],
        [
          ui.rbStatus,
          "Woran Claimity erkennt, dass das Gutachten fertig ist oder der Vorgang im Zielsystem abgebrochen wurde. Für die Automatik erforderlich.",
        ],
        [
          ui.rbDocument,
          "Woher das PDF kommt: direkt als Datei, als Base64-Feld oder über einen Download-Link in der Antwort.",
        ],
        [
          ui.rbComment,
          "Optional: Text, der als Kommentar zum Gutachten übernommen wird, sowie ein fester Standardkommentar.",
        ],
        [ui.rbAmounts, "Optional: Kostenvoranschlag und freigegebener Betrag aus der Antwort übernehmen."],
        [
          ui.rbResult,
          `**${ui.rbDraft}** – Sie prüfen das Gutachten und reichen es selbst ein. **${ui.rbSubmit}** – das Gutachten geht sofort in die Prüfung, wie bei einer manuellen Einreichung.`,
        ],
      ] as [string, string][],
      presets: `Die Knöpfe neben **${ui.rbPreset}** füllen die Felder für gängige Varianten vor; Sie passen danach nur noch Pfade und Werte an.`,
      scheduleTitle: "Zeitplan der Automatik",
      schedule:
        "Der Zeitplan ist fest vorgegeben: erste Prüfung 4 Stunden nach dem Export, danach alle 5 Stunden, nur Montag bis Freitag von 07 bis 19 Uhr (Schweizer Zeit). Solange ein Fall in Prüfung oder abgeschlossen ist, pausiert die Automatik. Nach 120 Tagen ohne Ergebnis endet sie; das Gutachten lässt sich weiterhin von Hand abrufen.",
      figure: {
        alt: `Abschnitt ${ui.secReadback} mit eingeschalteter Automatik, Vorlagen und der Status-Quelle`,
        caption: "Rücklesen mit eingeschalteter Automatik und der Vorlage für Statusabfrage und PDF-Download.",
      },
    },
  },

  exportCase: {
    title: "Fall exportieren",
    steps: [
      `Öffnen Sie den Fall, zum Beispiel über **${ui.navAllCases}**.`,
      `Klicken Sie im Reiter **${ui.tabOverview}** auf **${ui.exportBtn}**.`,
      `Wählen Sie unter **${ui.dialogForm}** das Exportformular. Das Standardformular ist vorausgewählt.`,
      `Klicken Sie auf **${ui.run}**.`,
    ],
    resultTitle: "Was danach passiert",
    results: [
      "**Datei:** Der Download startet sofort. Die Datei liegt im Download-Ordner Ihres Browsers.",
      "**Externes System:** Der Fall wird übertragen. Vergibt Ihr System eine Fallnummer, speichert Claimity sie als externe Referenz.",
      `In beiden Fällen bestätigt die Meldung «${ui.exportCreated}» den Export mit Kanal, Format und Anzahl Dokumente. Jeder Export wird protokolliert.`,
    ],
    hints: [
      `Der Knopf **${ui.pdfBtn}** daneben gehört nicht zum Experten-Export: Er erzeugt die Fallübersicht als PDF in der gewählten Sprache.`,
      `Administratoren gelangen im Dialog über **${ui.configure}** direkt zu den Exportformularen.`,
    ],
    againTitle: `Hinweis «${ui.already}»`,
    again: `Wurde der Fall bereits an dasselbe System übertragen, weist der Dialog darauf hin. Ein Zielsystem wird nie nachträglich aktualisiert – ein weiterer Export legt dort einen zweiten Datensatz an. Wenn das beabsichtigt ist, etwa nach korrigierten Daten, senden Sie mit **${ui.sendAgain}**.`,
    figureButton: {
      alt: `Fallseite, Reiter ${ui.tabOverview}, mit dem Knopf ${ui.exportBtn}`,
      caption: `Der Knopf «${ui.exportBtn}» im Reiter «${ui.tabOverview}» eines Falls.`,
    },
    figureDialog: {
      alt: `Dialog ${ui.dialogTitle} mit der Auswahl des Exportformulars`,
      caption: "Formular wählen und Export ausführen.",
    },
  },

  references: {
    title: ui.refs,
    intro: `Nach einem Export an ein externes System zeigt die Karte **${ui.refs}** unten im Reiter **${ui.tabOverview}**, unter welcher Nummer der Fall dort geführt wird.`,
    rows: [
      [ui.stActive, "Der Fall ist im Zielsystem offen; das Gutachten wird erwartet."],
      [ui.stCompleted, "Das Gutachten wurde aus dem Zielsystem übernommen."],
      [
        ui.stSuperseded,
        `Die Referenz ist stillgelegt, zum Beispiel nach einem erneuten Export. Mit **${ui.markSuperseded}** und **${ui.reactivate}** schalten Sie selbst um.`,
      ],
    ] as [string, string][],
    poll: "Ist das Rücklesen eingerichtet, sehen Sie hier auch, wann zuletzt geprüft wurde, mit welchem Ergebnis und wann die nächste Prüfung ansteht.",
    resendTitle: `Meldung «${ui.followUpFailed}»`,
    resend: `Bei Systemen mit Folgeanfrage kann es vorkommen, dass der Auftrag angelegt wurde, die Daten aber nicht ankamen. Starten Sie dann keinen neuen Export, sondern klicken Sie auf **${ui.resend}** – so entsteht im Zielsystem kein zweiter Auftrag.`,
    figure: {
      alt: `Karte ${ui.refs} mit System, Fallnummer, Stand und letzter Prüfung`,
      caption: "Eine aktive Referenz mit dem Ergebnis der letzten Prüfung.",
    },
  },

  fetchReport: {
    title: "Gutachten aus dem Zielsystem abrufen",
    intro: `Ist das Rücklesen eingerichtet, erscheint im Reiter **${ui.tabReport}** des Falls der Block **${ui.importTitle}**. Dort holen Sie das Gutachten jederzeit von Hand – unabhängig von der Automatik.`,
    rows: [
      [
        ui.fetch,
        "Holt das Gutachten zum ersten Mal. Ist es fertig, entsteht ein Berichtsentwurf mit dem PDF und dem Kommentar – oder das Gutachten wird direkt eingereicht, wenn das Formular so eingestellt ist.",
      ],
      [
        ui.fetchAgain,
        "Holt eine geänderte Fassung nach. Claimity fragt vorher nach, weil ein Kommentar aus dem Zielsystem den Kommentar im Entwurf ersetzt.",
      ],
      [
        ui.attach,
        "Erscheint, wenn das Gutachten bereitliegt, Sie aber schon an einem eigenen Entwurf arbeiten. Erst nach Ihrer Bestätigung wird das PDF diesem Entwurf hinzugefügt.",
      ],
    ] as [string, string][],
    rulesTitle: "Gut zu wissen",
    rules: [
      "Ein eigener Entwurf wird nie ungefragt verändert.",
      "Ist das PDF im Zielsystem unverändert, passiert bei einem erneuten Abruf nichts.",
      "Es gelten dieselben Grenzen wie beim Hochladen von Hand: nur die zugelassenen Dateitypen und dieselbe maximale Dateigrösse.",
      "Bei einem abgeschlossenen Fall muss der Fall zuerst wiedereröffnet werden.",
    ],
    figure: {
      alt: `Block ${ui.importTitle} mit dem Knopf ${ui.fetch}`,
      caption: `Der Block «${ui.importTitle}» im Reiter «${ui.tabReport}».`,
    },
  },

  faq: {
    title: "Häufige Fragen und Probleme",
    rows: [
      [
        `Der Reiter «${ui.tabExports}» fehlt in den Einstellungen.`,
        "Der Reiter ist Administratoren der Expertenorganisation vorbehalten. Bitten Sie einen Administrator Ihres Büros, das Formular einzurichten oder Ihnen die Rolle zu geben.",
      ],
      [
        `Auf der Fallseite gibt es keinen Knopf «${ui.exportBtn}».`,
        "Es ist noch kein Exportformular eingerichtet. Administratoren sehen den Knopf trotzdem und gelangen damit zu den Einstellungen.",
      ],
      [
        `Beim Beispielfall steht «${ui.noSample}».`,
        "Vorschau und Test brauchen einen Fall, der Ihrer Organisation zugewiesen ist. Sobald einer vorhanden ist, steht er zur Auswahl.",
      ],
      [
        "Das Formular lässt sich nicht speichern.",
        "Die Seite springt zum Abschnitt mit dem Problem. Häufige Ursachen: Der Name ist bereits vergeben, das Template ist kein gültiges JSON, XML oder CSV, oder beim Ziel fehlt eine Pflichtangabe.",
      ],
      [
        "`map` liefert immer den Ersatzwert.",
        `Die Tabelle verwendet vermutlich interne Schlüssel statt der Anzeigetexte. Verwenden Sie die Werte, die unter «${ui.localizedValues}» angezeigt werden, in der Sprache des Formulars.`,
      ],
      [
        `Beim Speichern erscheint «${ui.authReentry}».`,
        "Base URL, Token-Adresse oder Art der Authentifizierung wurden geändert. Füllen Sie die Secret-Felder neu aus.",
      ],
      [
        "Ein Dokument fehlt im Export.",
        "Exportiert werden nur allgemeine Falldokumente. Bei der API-Variante können zudem die eingestellten Limits für Anzahl und Grösse ein Dokument ausschliessen.",
      ],
      [
        "Das Gutachten wird nicht automatisch übernommen.",
        `Prüfen Sie, ob der «${ui.responseIdPath}» gesetzt, die Automatik eingeschaltet und eine Status-Quelle angegeben ist. Beachten Sie den Zeitplan (werktags 07–19 Uhr). Von Hand geht es jederzeit über **${ui.fetch}**.`,
      ],
    ] as [string, string][],
  },

  help: {
    title: "Noch Fragen?",
    text: "Wir unterstützen Sie gerne bei der Einrichtung – auch gemeinsam mit dem Hersteller Ihrer Software.",
    contact: "Support kontaktieren",
    back: "Alle Anleitungen",
  },
})

export type ExpertExportMessages = ReturnType<typeof de>
