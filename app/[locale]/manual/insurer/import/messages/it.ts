import type { UiLabels } from "../ui-labels"
import type { InsurerImportMessages } from "./de"

export const it = (ui: UiLabels): InsurerImportMessages => ({
  meta: {
    title: "Configurare e utilizzare l'import API",
    description:
      "Guida passo per passo per gli assicuratori: collegare il proprio sistema sinistri a Claimity, configurare le query e il mapping dei campi e riprendere i sinistri tramite ricerca invece di digitarli.",
    socialDescription: "Riprendere i sinistri dal proprio sistema sinistri invece di digitarli.",
  },
  breadcrumbManual: "Guide",
  eyebrow: "Guida per gli assicuratori",
  title: "Configurare e utilizzare l'import API",
  intro: `Con l'import API riprende un sinistro dal Suo sistema sinistri invece di digitarlo: cerca il sinistro, sceglie il risultato e ottiene il modulo di registrazione già compilato. Il collegamento si configura una sola volta. In seguito l'import è a disposizione di tutti i collaboratori sotto «${ui.navNewCase}».`,
  tocTitle: "In questa pagina",
  enlarge: "Ingrandire l'immagine",
  badges: {
    admin: "Per gli amministratori",
    everyone: "Per tutti i collaboratori",
    technical: "Con il supporto dell'informatica",
  },
  tableHead: {
    field: "Campo",
    meaning: "Significato",
    option: "Opzione",
    column: "Colonna",
    kind: "Autenticazione",
    result: "Risultato",
    step: "Passaggio",
    path: "Percorso nel risultato",
    target: "Campo in Claimity",
    problem: "Situazione",
    solution: "Causa e soluzione",
  },

  overview: {
    title: "Panoramica",
    blocksIntro: "La configurazione è composta da tre elementi che si basano l'uno sull'altro:",
    blocks: [
      "**Connessione** – l'indirizzo del Suo sistema sinistri e il modo in cui Claimity vi si autentica.",
      "**Query** – che cosa viene cercato nel sistema sinistri, ad esempio per targa o per numero di sinistro. Ogni query appartiene a una categoria di casi.",
      "**Mapping** – quale parte della risposta del Suo sistema va in quale campo di Claimity.",
    ],
    flow: "Non appena una query dispone di un mapping predefinito, i Suoi collaboratori possono utilizzarla durante la registrazione di un nuovo sinistro.",
    needsTitle: "Requisiti",
    needs: [
      `Solo gli amministratori della Sua assicurazione possono **configurare** l'import. Tutte le altre persone vedono in questo punto l'indicazione «${ui.adminOnly}».`,
      "Tutti i collaboratori della Sua organizzazione possono **importare**.",
      "Il Suo sistema sinistri offre un'interfaccia (REST) raggiungibile via Internet che fornisce i dati in formato JSON.",
      "Conosce i dati dell'interfaccia: indirizzo, tipo di autenticazione, dati di accesso, nonché i percorsi e i parametri di ricerca. Li riceve dal produttore del Suo sistema o dal Suo reparto informatico.",
    ],
  },

  open: {
    title: "Aprire l'import API",
    steps: [
      `Apra **${ui.navSettings}** nel menu a sinistra.`,
      `Passi alla scheda **${ui.tabImport}**. In una finestra larga si chiama **${ui.tabImportLong}**.`,
      `Se non è ancora configurato nulla, **${ui.newConnection}** La porta al primo passaggio. In seguito vede qui la connessione e, sotto, le sue query.`,
    ],
    figure: {
      alt: `Impostazioni, scheda ${ui.tabImport}: una connessione e due query`,
      caption:
        "In alto la connessione al sistema sinistri, sotto le query. La seconda query non ha ancora un mapping e quindi non può essere utilizzata nell'import.",
    },
    tableIntro: "Per ogni query la tabella mostra a che punto è la configurazione:",
    rows: [
      [
        ui.stepQuery,
        `Nome, metodo e percorso. **${ui.openQuery}** alla fine della riga apre la query. Una query disattivata riporta l'indicazione «${ui.queryInactive}».`,
      ],
      [ui.category, "La categoria di casi per la quale questa query viene proposta nell'import."],
      [
        ui.stepMapping,
        `La versione del mapping predefinito – oppure «${ui.mappingMissing}». Senza mapping predefinito la query non compare nell'import.`,
      ],
      [ui.wizFilter, "Il numero di campi di ricerca che i Suoi collaboratori compilano durante l'import."],
    ] as [string, string][],
    more: [
      "Sotto la tabella trova le categorie che non hanno ancora una query. Un clic crea una query per quella categoria.",
      `**${ui.addConnection}** collega un secondo sistema. Con più connessioni si cambia facendo clic sul nome della connessione.`,
      `**${ui.edit}** apre la connessione, **${ui.delete}** la rimuove. Le query e i mapping di questa connessione in seguito non funzionano più.`,
    ],
  },

  connection: {
    title: "Creare una connessione",
    intro:
      "La connessione descrive il Suo sistema sinistri. Nella maggior parte dei casi basta una sola connessione, anche se configura più query.",
    system: {
      title: ui.secSystem,
      rows: [
        [
          ui.connName,
          "Un nome a Sua scelta per il sistema. Compare con questo nome nell'import quando sono disponibili più sistemi.",
        ],
        [
          ui.baseUrl,
          "L'indirizzo di base dell'interfaccia senza percorso, ad esempio `https://api.il-suo-sistema.example`. I percorsi fanno parte delle query. L'indirizzo inizia con `https://` o `http://`.",
        ],
        [ui.active, "Con l'interruttore in alto a destra disattiva temporaneamente una connessione senza eliminarla."],
      ] as [string, string][],
    },
    auth: {
      title: ui.secAuth,
      intro:
        "Scelga il modo in cui Claimity si identifica presso il Suo sistema. Il tipo applicabile è indicato nella documentazione dell'interfaccia. I campi corrispondenti compaiono in base alla scelta.",
      rows: [
        [
          ui.tileApiKey,
          "Una chiave fissa inviata in un'intestazione a ogni richiesta. Indica la chiave, il nome dell'intestazione (comuni: `Authorization` o `X-API-Key`) e, se necessario, un prefisso (con `Authorization` di solito `Bearer`).",
        ],
        [ui.tileBasic, "Nome utente e password vengono inviati a ogni richiesta (Basic Auth)."],
        [
          ui.tileOauth,
          "Claimity ottiene un token all'indirizzo del token mediante ID client e segreto client e lo utilizza per le richieste (OAuth2 Client Credentials). Facoltativamente indica le autorizzazioni (scope).",
        ],
        [
          ui.tileJwt,
          "Claimity si autentica a un indirizzo di login con nome utente e password e utilizza il token contenuto nella risposta. I dati di accesso vengono inviati come JSON oppure come modulo.",
        ],
      ] as [string, string][],
      advanced: `Sotto **${ui.connAdvanced}** aggiunge intestazioni supplementari inviate a ogni richiesta e, se necessario, adatta i nomi tecnici dei campi dell'autenticazione – ad esempio quando il token si trova in un altro punto della risposta del Suo sistema.`,
      figure: {
        alt: `Modulo ${ui.newConnection} con il sistema, l'autenticazione ${ui.tileOauth} e un test della connessione riuscito`,
        caption: `Una nuova connessione con l'autenticazione «${ui.tileOauth}». A destra il risultato del test della connessione.`,
      },
    },
    test: {
      title: ui.testConnection,
      intro: `Verifichi l'autenticazione prima di salvare: **${ui.testConnection}** utilizza i valori presenti in quel momento nel modulo. Che cosa viene verificato dipende dal tipo di autenticazione.`,
      rows: [
        [
          `${ui.tileOauth}, ${ui.tileJwt}`,
          `Claimity ottiene un token. Il risultato è «${ui.tokenOk}» oppure «${ui.tokenNotOk}». **${ui.showResponse}** mostra che cosa ha risposto il Suo sistema.`,
        ],
        [
          `${ui.tileApiKey}, ${ui.tileBasic}`,
          `Claimity richiama una volta l'indirizzo di base. Sotto **${ui.testPath}** indichi preferibilmente un percorso che richiede un'autenticazione – un indirizzo aperto risponde indipendentemente dai dati di accesso. Il risultato è «${ui.requestOk}», «${ui.requestDenied}» oppure «${ui.requestOther}».`,
        ],
      ] as [string, string][],
      save: `**${ui.createConnection}** salva la connessione; per una connessione esistente il pulsante si chiama **${ui.save}**.`,
    },
    secretsTitle: "I dati di accesso sono protetti",
    secrets: `Chiavi, password e segreti vengono salvati cifrati e non vengono mai più visualizzati, nemmeno agli amministratori. In fase di modifica al loro posto compare «${ui.stored}»; con **${ui.replace}** inserisce un nuovo valore. Se modifica l'indirizzo di base oppure l'indirizzo del token o di login, deve inserire nuovamente i dati di accesso – i dati di accesso salvati non vengono mai inviati a un nuovo indirizzo.`,
  },

  query: {
    title: "Creare una query",
    intro: `Una query definisce come avviene la ricerca nel sistema sinistri. La crea nella panoramica con **${ui.newQuery}**. Ogni query ha tre passaggi, visualizzati in alto come schede: **${ui.stepQuery}**, **${ui.stepMapping}** e **${ui.stepTest}**.`,
    basics: {
      title: ui.qBasics,
      rows: [
        [
          ui.qName,
          "Indica che cosa viene cercato, ad esempio «Sinistri veicoli per targa». I Suoi collaboratori vedono il nome durante l'import.",
        ],
        [
          ui.category,
          `La categoria di casi a cui si applica la query: ${ui.catVehicle}, ${ui.catAppraiser}, ${ui.catFraud} o ${ui.catSpecial}. Determina quali campi sono disponibili nel mapping.`,
        ],
        [
          ui.method,
          "Il metodo HTTP dell'interfaccia, di solito `GET`, oppure `POST` per le ricerche con un corpo della richiesta.",
        ],
        [
          ui.path,
          "Viene aggiunto all'indirizzo di base della connessione, ad esempio `/claims`. Il percorso può contenere segnaposto, come `/claims/{{claimNumber}}`.",
        ],
      ] as [string, string][],
      placeholdersTitle: "I segnaposto diventano campi di ricerca",
      placeholders:
        "Un segnaposto tra doppie parentesi graffe, ad esempio `{{plate}}`, rappresenta un valore che i Suoi collaboratori inseriscono durante l'import. Ogni segnaposto vi compare come campo di ricerca a sé. I segnaposto sono ammessi nel percorso, nei parametri URL e nel corpo della richiesta. I valori di ricerca vengono inseriti nell'indirizzo in modo sicuro: non possono né modificare il percorso né aggiungere parametri.",
      figure: {
        alt: `Passaggio ${ui.stepQuery}: basi, una prova con due risultati e le righe sotto ${ui.qAdvanced}`,
        caption: "Una query per targa. La prova ha fornito due risultati e mostra il primo.",
      },
    },
    advanced: {
      title: ui.qAdvanced,
      intro:
        "Queste indicazioni sono facoltative. Ogni riga mostra il valore attuale e può essere modificata singolarmente.",
      rows: [
        [
          ui.resultRoot,
          "Il punto della risposta in cui si trovano i risultati, come JSONPath – ad esempio `$.items`. Se il campo resta vuoto, l'intera risposta è considerata l'elenco dei risultati.",
        ],
        [
          ui.queryParams,
          "Un elenco di nomi e valori che viene aggiunto al percorso come `?nome=valore`. Un valore può contenere un segnaposto, ad esempio `plate` con il valore `{{plate}}`.",
        ],
        [
          ui.body,
          "Per le interfacce che attendono la ricerca nel corpo di una richiesta `POST`: un oggetto JSON, anche con segnaposto.",
        ],
        [
          ui.paging,
          "Il modo in cui il Suo sistema attende le pagine (nome del parametro di pagina, dimensione della pagina). Necessario quando una ricerca può fornire molti risultati.",
        ],
      ] as [string, string][],
    },
    trial: {
      title: ui.trial,
      intro:
        "La prova interroga realmente il Suo sistema sinistri e mostra la risposta. Così vede subito se indirizzo, autenticazione e parametri di ricerca sono corretti.",
      steps: [
        `Salvi la query. La prova è disponibile dopo il primo salvataggio e utilizza sempre lo stato salvato; in presenza di modifiche non salvate il pulsante si chiama **${ui.saveAndTrial}**.`,
        `Compili i campi di ricerca con un valore esistente nel Suo sistema. **${ui.applySample}** inserisce il valore di esempio visualizzato.`,
        `Faccia clic su **${ui.trialRun}**. Claimity mostra il numero di risultati e il primo risultato; **${ui.allHits}** li mostra tutti.`,
      ],
      note: `Se la prova non segnala alcun risultato benché il Suo sistema fornisca dati, di solito l'impostazione **${ui.resultRoot}** non è corretta. La risposta della prova serve da esempio per il mapping nel passaggio successivo.`,
      requestTitle: "Esempio: richiesta al sistema sinistri",
      answerTitle: "Esempio: risposta del sistema sinistri (abbreviata)",
    },
  },

  mapping: {
    title: "Assegnare i campi (mapping)",
    intro: `Ogni sistema sinistri denomina i propri dati in modo diverso. Nel passaggio **${ui.stepMapping}** stabilisce quale parte di un risultato va in quale campo di Claimity. Ciò che non assegna resta vuoto nel modulo e viene completato a mano durante l'import.`,
    fields: {
      title: "Assegnare campo per campo",
      layout: `La pagina ha tre colonne: a sinistra i **${ui.claimityFields}** con l'avanzamento, al centro il campo selezionato, a destra la **${ui.answer}** – un risultato dell'ultima prova. Se manca un esempio, ne carichi uno con **${ui.loadSample}**; con **${ui.otherSample}** cerca un altro sinistro, e con le frecce sfoglia i risultati.`,
      steps: [
        `Selezioni un campo a sinistra. I filtri rapidi **${ui.quickMissing}**, **${ui.quickMapped}** e **${ui.quickAll}** e il campo di ricerca aiutano con gli elenchi lunghi. Claimity ha bisogno dei campi contrassegnati con «${ui.required}» per creare il sinistro.`,
        `A destra faccia clic sul valore corrispondente nella risposta e poi su **${ui.applyPath}**. Il percorso compare ora sotto **${ui.source}**; può anche digitarlo, ad esempio \`$.vehicle.make\`.`,
        `Se necessario, apra **${ui.transformations}** per trasformare il valore (vedere sotto).`,
        `**${ui.fieldPreview}** mostra che cosa fornisce l'esempio per questo campo.`,
        `Salvi il mapping con **${ui.save}**. L'indicazione «${ui.unsaved}» glielo ricorda finché qualcosa è in sospeso.`,
      ],
      figure: {
        alt: `Passaggio ${ui.stepMapping}: a sinistra i campi Claimity, al centro il campo della marca del veicolo con origine e passaggio di elaborazione, a destra la risposta del sistema`,
        caption:
          "Il campo della marca legge il valore «make» dal risultato e poi lo traduce con una tabella di valori.",
      },
      pathNote:
        "Un percorso si riferisce sempre a un singolo risultato, non all'intera risposta: `$.claimNumber` è il numero di sinistro di questo risultato.",
      exampleTitle: "Esempio di mapping",
      exampleRows: [
        ["$.claimNumber", "Numero di sinistro"],
        ["$.lossDate", "Data del sinistro"],
        ["$.policyHolder.name", "Contraente: nome"],
        ["$.vehicle.plate", "Contraente: targa"],
        ["$.vehicle.make", "Contraente: marca – con una tabella di valori «VW» diventa «Volkswagen»"],
        ["$.coverage", "Ramo – con un mapping dei valori di scelta «TK» diventa la casco parziale"],
      ] as [string, string][],
      kindTitle: ui.sourceKind,
      kindRows: [
        [ui.kindPath, "Il caso normale: un valore del risultato, indicato come percorso."],
        [
          ui.kindConstant,
          "Sempre lo stesso valore, qualunque sia il risultato – ad esempio la valuta quando il Suo sistema non la fornisce.",
        ],
        [
          ui.kindWizard,
          "Il valore proviene da una voce che i collaboratori scelgono da un elenco durante l'import (vedere «Scelta durante l'import»).",
        ],
      ] as [string, string][],
    },
    steps: {
      title: ui.transformations,
      intro: `I passaggi di elaborazione trasformano un valore letto. Li sceglie nella **${ui.palette}**; sotto **${ui.steps}** vengono eseguiti dall'alto verso il basso, e con le frecce ne modifica l'ordine. Usati spesso:`,
      rows: [
        ["trim · normalizeWhitespace", "Rimuove gli spazi all'inizio e alla fine, oppure gli spazi doppi."],
        ["toUpper · toLower", "Scrive in maiuscolo o in minuscolo."],
        ["parseDate · dateFormat", "Legge una data in un altro formato e la restituisce nel formato desiderato."],
        ["number · round", "Trasforma un testo in un numero, oppure lo arrotonda."],
        [
          "digitsOnly · regexReplace",
          "Mantiene solo le cifre, oppure sostituisce testo secondo un modello di ricerca.",
        ],
        ["concat", "Unisce più valori in un testo, ad esempio nome e cognome."],
        ["splitAddress", "Scompone un indirizzo in via, NPA e località."],
        [
          "default · coalesce",
          "Inserisce un valore sostitutivo quando il valore è vuoto, oppure prende il primo valore compilato.",
        ],
        ["lookup", "Traduce un codice con una tabella di valori (vedere sotto)."],
        ["if", "Sceglie un valore o un altro in base a una condizione."],
      ] as [string, string][],
    },
    values: {
      title: "Tradurre i codici",
      enumTitle: "Campi con valori di scelta fissi",
      enumText: `Campi come il ramo, la valuta o il tipo di ispezione conoscono in Claimity solo determinati valori. Per un campo di questo tipo, sotto l'origine compare il blocco **${ui.enumMapping}**: lì indica quale valore del Suo sistema corrisponde a quale valore di scelta – ad esempio «TK» per la casco parziale. Il valore dell'esempio corrente può essere ripreso con un clic. Se il valore di destinazione resta vuoto, il valore viene ripreso invariato.`,
      tablesTitle: ui.valueTables,
      tablesText:
        "Per tutti gli altri campi esistono le tabelle di valori: traducono un codice del Suo sistema nel valore che deve figurare in Claimity. Le tabelle si trovano sotto le tre colonne e appartengono alla rispettiva versione del mapping.",
      tableSteps: [
        `Crei una tabella con **${ui.newTable}** e le assegni un nome univoco.`,
        `Inserisca le righe: a sinistra **${ui.tableKey}**, a destra **${ui.tableValue}**. **${ui.addRow}** aggiunge un'altra riga.`,
        `Per il campo desiderato aggiunga il passaggio \`lookup\` sotto **${ui.transformations}** e indichi il nome della tabella.`,
      ],
      tablesNote:
        "Se rinomina una tabella, Claimity adatta i passaggi che la utilizzano. Se elimina una tabella ancora in uso, Claimity lo segnala prima.",
      figure: {
        alt: `Area ${ui.valueTables} con una tabella che traduce le sigle delle marche nei nomi delle marche`,
        caption: "Una tabella di valori: a sinistra il codice del sistema sinistri, a destra il valore per Claimity.",
      },
    },
    selection: {
      title: "Scelta durante l'import",
      text: `Se un risultato contiene più candidati – ad esempio più persone o veicoli coinvolti – Claimity può far scegliere i collaboratori durante l'import. Sotto **${ui.selection}** definisce un nome, il percorso dell'elenco nel risultato e il testo con cui viene visualizzata ogni voce. I campi con il tipo di origine **${ui.kindWizard}** leggono quindi il loro valore dalla voce scelta.`,
    },
    versions: {
      title: "Versioni e valore predefinito",
      text: `Un mapping è gestito in versioni. **${ui.newVersion}** crea un'ulteriore versione, ad esempio per preparare con calma una modifica. L'import utilizza sempre la versione contrassegnata come predefinita con **${ui.setDefault}**. Una versione eliminata non può essere ripristinata.`,
    },
  },

  test: {
    title: "Testare una query",
    intro: `Il passaggio **${ui.stepTest}** esegue la ricerca esattamente come farà in seguito l'import e mostra i due lati uno accanto all'altro. Non viene creato alcun sinistro.`,
    steps: [
      "Compili i campi di ricerca.",
      `Faccia clic su **${ui.run}**.`,
      `Confronti la **${ui.outputRaw}** a sinistra con il risultato a destra sotto **${ui.outputMapped}**. Lì i campi figurano così come arrivano nel modulo; **${ui.asJson}** mostra gli stessi dati in forma tecnica.`,
    ],
    note: "Se un valore non ha potuto essere assegnato correttamente – ad esempio perché un valore di scelta è sconosciuto – accanto al campo interessato compare un'avvertenza. Completi allora il mapping dei valori di scelta o la tabella di valori.",
    figure: {
      alt: `Passaggio ${ui.stepTest}: a sinistra la risposta del sistema, a destra i campi assegnati`,
      caption: "A sinistra i dati grezzi del sistema sinistri, a destra i campi così come Claimity li riprende.",
    },
  },

  importCase: {
    title: "Importare un sinistro",
    intro: "Una volta conclusa la configurazione, tutti i collaboratori riprendono i sinistri in pochi passaggi.",
    steps: [
      `Apra **${ui.navNewCase}** nel menu a sinistra e faccia clic su **${ui.select}** nella scheda **${ui.apiImport}**.`,
      `Scelga la categoria del sinistro. Le categorie senza query riportano l'indicazione «${ui.noQueryBadge}».`,
      `Se per la categoria esistono più sistemi o query, scelga quello giusto nel passaggio **${ui.wizConnection}**. Se ce n'è uno solo, Claimity salta questo passaggio.`,
      `Nel passaggio **${ui.wizFilter}** compili i campi di ricerca e faccia clic su **${ui.search}**.`,
      `Nel passaggio **${ui.wizResults}** vede i risultati con i dati principali. **${ui.showValues}** mostra tutto ciò che viene ripreso. Con **${ui.importHit}** sceglie il risultato.`,
      "Il modulo di registrazione si apre con i dati ripresi. Verifichi i valori, completi ciò che manca e crei il sinistro come di consueto.",
    ],
    figureNew: {
      alt: `Pagina ${ui.newCaseTitle} con le schede ${ui.manualEntry} e ${ui.apiImport}`,
      caption: `Il punto di accesso sotto «${ui.navNewCase}». Gli amministratori raggiungono la configurazione tramite la rotella.`,
    },
    figureSearch: {
      alt: `Import, passaggio ${ui.wizFilter}, con un campo di ricerca compilato`,
      caption: "I campi di ricerca derivano dai segnaposto della query.",
    },
    figureResults: {
      alt: `Import, passaggio ${ui.wizResults}, con due risultati`,
      caption: `Due risultati per la stessa targa. «${ui.importHit}» riprende il sinistro scelto.`,
    },
    figureForm: {
      alt: "Modulo di registrazione di un sinistro veicolo con i dati ripresi",
      caption: "Il modulo precompilato. Il tipo di sinistro non è stato assegnato e qui viene scelto a mano.",
    },
    notesTitle: "Buono a sapersi",
    notes: [
      "Se la ricerca fornisce esattamente un risultato, Claimity apre direttamente il modulo – a meno che prima non si debba scegliere una voce da un elenco.",
      "L'import non crea ancora un sinistro. Il sinistro esiste solo dopo l'invio del modulo. Fino ad allora può modificare ogni valore.",
      "I dati ripresi restano disponibili per 30 minuti. Se apre il modulo più tardi, cerchi nuovamente il sinistro.",
      "Claimity si limita a leggere dal Suo sistema sinistri. Lì non viene modificato nulla.",
      "Ogni ricerca viene registrata: quale connessione, quale query e quanti risultati.",
    ],
  },

  faq: {
    title: "Domande e problemi frequenti",
    rows: [
      [
        `Le impostazioni mostrano «${ui.adminOnly}».`,
        `La configurazione è riservata agli amministratori della Sua assicurazione. Può comunque utilizzare l'import stesso sotto «${ui.navNewCase}».`,
      ],
      [
        `La scheda «${ui.apiImport}» mostra «${ui.notSetUp}».`,
        "Non esiste ancora una connessione. Un amministratore la configura nelle impostazioni.",
      ],
      [
        `Una categoria riporta l'indicazione «${ui.noQueryBadge}».`,
        "Per questa categoria non esiste ancora una query. Affinché l'import riprenda i dati, la query necessita inoltre di un mapping predefinito. La tabella delle query mostra entrambe le cose.",
      ],
      [
        `Il test della connessione segnala «${ui.tokenNotOk}» oppure «${ui.requestDenied}».`,
        `Verifichi i dati di accesso e l'indirizzo del token o di login. **${ui.showResponse}** mostra la risposta del Suo sistema, che spesso ne indica il motivo.`,
      ],
      [
        "Un messaggio indica che il sistema esterno ha rifiutato la richiesta e riporta uno stato HTTP.",
        "Il Suo sistema sinistri ha respinto la richiesta. Il messaggio precisa se è interessata l'autenticazione o la query: con 401 o 403 verifichi i dati di accesso, con 404 l'indirizzo di base e il percorso, con 400 i parametri e il corpo della richiesta. Con 429 o 5xx riprovi più tardi.",
      ],
      [
        "La prova non trova alcun risultato.",
        `Verifichi il valore di ricerca e l'impostazione **${ui.resultRoot}**: deve indicare l'elenco dei risultati nella risposta.`,
      ],
      [
        "Al salvataggio della connessione vengono richiesti di nuovo i dati di accesso.",
        "È stato modificato l'indirizzo di base oppure l'indirizzo del token o di login. Inserisca nuovamente i dati di accesso.",
      ],
      [
        "Un campo resta vuoto dopo l'import.",
        `Il campo non è assegnato, il risultato non contiene un valore in quel punto, oppure la tabella di valori non conosce il codice. Il passaggio **${ui.stepTest}** mostra che cosa arriva.`,
      ],
      [
        "Un campo di scelta non mostra alcun valore dopo l'import.",
        `Il Suo sistema fornisce un valore che Claimity non conosce. Lo aggiunga per il campo sotto **${ui.enumMapping}**.`,
      ],
      [
        "Una modifica del mapping non ha effetto nell'import.",
        `L'import utilizza la versione predefinita. Verifichi che la modifica sia salvata e che la versione modificata sia contrassegnata con **${ui.setDefault}**.`,
      ],
    ] as [string, string][],
  },

  help: {
    title: "Ha altre domande?",
    text: "La assistiamo volentieri nel collegamento – anche insieme al produttore del Suo sistema sinistri.",
    contact: "Contatta il supporto",
    back: "Tutte le guide",
  },
})
