import type { UiLabels } from "../ui-labels"
import type { ExpertExportMessages } from "./de"

export const it = (ui: UiLabels): ExpertExportMessages => ({
  meta: {
    title: "Configurare e utilizzare l'esportazione per periti",
    description:
      "Guida passo passo: creare profili di esportazione in Claimity, trasferire i dati di un sinistro al proprio sistema peritale come file o tramite API e recuperare la perizia conclusa.",
    socialDescription: "Trasferire i dati di un sinistro al proprio sistema peritale, come file o tramite API.",
  },
  breadcrumbManual: "Guide",
  eyebrow: "Guida per i periti",
  title: "Configurare e utilizzare l'esportazione per periti",
  intro:
    "L'esportazione per periti trasferisce i dati di un sinistro al Suo software – come file da scaricare oppure direttamente tramite un'interfaccia (API). L'aspetto dei dati si definisce una sola volta in un profilo di esportazione. In seguito basta un clic nella pagina del sinistro.",
  tocTitle: "In questa pagina",
  enlarge: "Ingrandire l'immagine",
  badges: {
    admin: "Per gli amministratori",
    everyone: "Per tutti i membri",
    technical: "Con il supporto dell'informatica",
  },
  tableHead: {
    field: "Campo",
    meaning: "Significato",
    option: "Opzione",
    func: "Funzione",
    problem: "Situazione",
    solution: "Causa e soluzione",
  },

  overview: {
    title: "Panoramica",
    channelsIntro: "Un profilo di esportazione utilizza una di queste due vie:",
    channels: [
      `**${ui.channelFile}** – Claimity genera un file in formato JSON, XML o CSV, se lo desidera come pacchetto ZIP insieme ai documenti del sinistro. Lei scarica il file e lo importa nel Suo software.`,
      `**${ui.channelApi}** – Claimity invia i dati direttamente all'interfaccia del Suo software. Se lo desidera, Claimity memorizza il numero di pratica assegnato dal Suo sistema e in seguito recupera da lì la perizia conclusa.`,
    ],
    needsTitle: "Requisiti",
    needs: [
      `La **configurazione** spetta agli amministratori della Sua organizzazione di periti. Solo loro vedono la scheda **${ui.tabExports}** nelle impostazioni.`,
      "Tutti i membri della Sua organizzazione possono **esportare** non appena esiste almeno un profilo di esportazione.",
      "È possibile esportare un sinistro assegnato alla Sua organizzazione e da Lei accettato.",
      "Vengono trasmessi solo i documenti generali del sinistro, visibili a tutte le parti. I file interni e gli allegati dei messaggi destinati a una sola parte restano in Claimity.",
    ],
  },

  forms: {
    title: "Aprire i profili di esportazione",
    steps: [
      `Apra **${ui.navSettings}** nel menu a sinistra.`,
      `Passi alla scheda **${ui.tabExports}**. Vede tutti i profili di esportazione della Sua organizzazione con canale, formato e destinazione.`,
      `Un clic sul nome apre il profilo per la modifica. Il menu **…** a fine riga offre **${ui.edit}** ed **${ui.delete}**.`,
      `Con **${ui.create}** crea un nuovo profilo.`,
    ],
    figure: {
      alt: `Impostazioni con la scheda ${ui.tabExports} e due profili di esportazione`,
      caption: `La scheda «${ui.tabExports}» nelle impostazioni. Il profilo contrassegnato con «${ui.badgeDefault}» è preselezionato al momento dell'esportazione.`,
    },
  },

  create: {
    title: "Creare un profilo di esportazione",
    intro: `Il profilo di esportazione è un'unica pagina suddivisa in sezioni. L'elenco **${ui.sections}** a sinistra porta a ogni sezione e mostra dove manca ancora un'indicazione. Una riga sopra il modulo riassume che cosa fa il profilo (canale, formato, documenti). I pulsanti per salvare e annullare restano visibili durante lo scorrimento.`,
    basics: {
      title: `1. ${ui.secBasics}`,
      rows: [
        [
          ui.name,
          "A scelta, ma univoco all'interno della Sua organizzazione. Con questo nome i Suoi collaboratori scelgono il profilo al momento dell'esportazione.",
        ],
        [
          ui.language,
          "Lingua in cui vengono scritti i valori di selezione – ad esempio ramo, tipo di danno o stato. Il sinistro in sé non viene tradotto.",
        ],
        [
          ui.isDefault,
          "Questo profilo è preselezionato nella finestra di esportazione di un sinistro. Può esistere un solo profilo predefinito; per cambiarlo, imposti un altro profilo come predefinito.",
        ],
        [
          ui.exportTarget,
          `**${ui.channelFile}** genera un file. **${ui.channelApi}** trasferisce i dati al Suo software e mostra le sezioni aggiuntive **${ui.secTarget}** e **${ui.secReadback}** (vedere «Collegamento a un sistema esterno»).`,
        ],
      ],
      figure: {
        alt: `Nuovo profilo di esportazione: elenco delle sezioni, nome, lingua, ${ui.isDefault} e ${ui.exportTarget}`,
        caption: "Parte superiore del modulo con riepilogo, elenco delle sezioni e dati di base.",
      },
    },
    format: {
      title: `2. ${ui.secFormat}`,
      rows: [
        [
          ui.fileFormat,
          `JSON, XML o CSV. Per il CSV sceglie inoltre il **${ui.csvDelimiter}** (punto e virgola, virgola, tabulazione o barra verticale).`,
        ],
        [
          ui.fileName,
          "Nome del file scaricato. I segnaposto funzionano come nel modello, ad esempio `claim-{{claim.externalKey}}`. Claimity aggiunge l'estensione adatta al formato e sostituisce i caratteri non ammessi.",
        ],
        [
          ui.docStrategy,
          "Stabilisce se e come vengono trasmessi i documenti del sinistro (vedere la tabella seguente).",
        ],
      ],
      strategyRows: [
        [ui.docNone, "L'esportazione contiene solo i dati del sinistro."],
        [
          ui.docMeta,
          "Il modello può riportare le informazioni di ogni documento (nome del file, tipo di file), ma non il contenuto.",
        ],
        [
          ui.docInline,
          "Il modello può riportare anche il contenuto di ogni documento come testo Base64. Adatto se il Suo software si aspetta tutto in un unico file.",
        ],
        [
          ui.docZip,
          "Riceve un pacchetto ZIP con il file di esportazione e i documenti come file separati. La variante più pratica per la maggior parte degli uffici.",
        ],
      ],
      privacy:
        "I nomi dei file sono più visibili del contenuto: compaiono nella cartella dei download e negli allegati delle e-mail. Utilizzi dati personali nel nome del file solo consapevolmente.",
      figure: {
        alt: `Sezione ${ui.secFormat} con il nome del file e le quattro strategie per i documenti`,
        caption: `Nome del file con un segnaposto e la strategia per i documenti «${ui.docZip}».`,
      },
    },
    template: {
      title: `3. ${ui.secTemplate}`,
      intro:
        "Il modello è lo schema del Suo file di esportazione. Scrive la struttura così come il Suo software la attende e inserisce, nei punti in cui devono comparire i dati del sinistro, dei segnaposto tra doppie parentesi graffe. Al momento dell'esportazione Claimity sostituisce ogni segnaposto con il valore del sinistro.",
      steps: [
        `A sinistra, **${ui.placeholders}** elenca tutti i campi, raggruppati per tema, con un campo di ricerca. I campi disponibili dipendono dal Suo ambito di specializzazione.`,
        `Posizioni il cursore in **${ui.templateEditor}** nel punto desiderato e faccia clic su un campo – il segnaposto viene inserito.`,
        `**${ui.functions}** offre funzioni per trasformare i valori, ad esempio per formattare una data.`,
        `**${ui.formatBtn}** rientra il modello in modo ordinato. Claimity verifica continuamente che il modello sia un JSON, XML o CSV valido.`,
      ],
      exampleTitle: "Esempio: modello (JSON)",
      resultTitle: "Risultato per un sinistro",
      placeholderRows: [
        [
          "{{claim.externalKey}}",
          "Informazioni sul sinistro: riferimento, categoria, stato, data di creazione, assicuratore e persona di contatto.",
        ],
        [
          "{{payload.insured.name}}",
          "Informazioni della notifica di sinistro: contraente, controparte, veicolo, officina, luogo del sinistro, ispezione.",
        ],
        [
          "{{json(payload.remarks)}}",
          "Scrive il valore come valore JSON completo, virgolette comprese. Sicuro per testi con ritorni a capo o virgolette; in tal caso non aggiunga virgolette proprie attorno al segnaposto.",
        ],
        [
          "{{documents[n].fileName}}",
          "Informazioni sui documenti. `n` indica ogni documento: al momento dell'esportazione il blocco viene ripetuto automaticamente per tutti i documenti. Altri campi: `contentType`, `contentBase64`.",
        ],
      ],
      functionsTitle: "Funzioni",
      functionsIntro:
        "Le funzioni si scrivono all'interno delle parentesi graffe e possono essere annidate. I formati di data seguono lo schema `dd.MM.yyyy HH:mm`.",
      functionRows: [
        ['dateFormat(dateParse(valore), "dd.MM.yyyy")', "Legge una data e la scrive nel formato desiderato."],
        [
          'toTimezone(dateParse(valore), "Europe/Zurich", "yyyy-MM-dd HH:mm")',
          "Converte un momento in un fuso orario e lo formatta.",
        ],
        [
          'map(valore, {"Parziale":"TK"}, "UNK")',
          "Traduce un valore in base a una tabella; l'ultimo valore vale se nulla corrisponde. `lookup` funziona allo stesso modo.",
        ],
        ['coalesce(a, b, "N/A")', "Prende il primo valore non vuoto."],
        ['defaultIfEmpty(valore, "Sconosciuto")', "Inserisce un testo sostitutivo quando il valore è vuoto."],
        [
          "trim(valore) · upper(valore) · lower(valore) · proper(valore)",
          "Rimuove gli spazi iniziali e finali, oppure scrive in maiuscolo, in minuscolo o con le iniziali maiuscole.",
        ],
        [
          'replace(valore, " ", "") · regexReplace(valore, "[^0-9+]", "")',
          "Sostituisce del testo – alla lettera oppure secondo un modello di ricerca (espressione regolare).",
        ],
        [
          'split(valore, "@", 1)',
          "Divide un testo in corrispondenza del separatore e restituisce la parte con il numero indicato (conteggio da 0).",
        ],
      ],
      enumNoteTitle: "I valori di selezione arrivano nella lingua del profilo",
      enumNote: `I campi con valori fissi – ad esempio ramo, tipo di danno o stato – forniscono al modello il testo visualizzato nella lingua del profilo, non una chiave interna. Una tabella di conversione in \`map\` deve quindi utilizzare esattamente questi testi. Selezioni un campo a sinistra: sotto **${ui.localizedValues}** Claimity mostra i valori possibili e un clic ne inserisce uno.`,
      figure: {
        alt: `Sezione ${ui.secTemplate}: a sinistra i segnaposto disponibili, a destra l'editor con un modello JSON`,
        caption: "A sinistra i campi da inserire, a destra il modello.",
      },
    },
    preview: {
      title: `4. ${ui.secPreview}`,
      intro: "Verifichi il profilo con un sinistro reale prima di utilizzarlo.",
      steps: [
        `Scelga un sinistro della Sua organizzazione sotto **${ui.sampleClaim}**.`,
        `**${ui.preview}** mostra il risultato direttamente nella pagina. Non viene scaricato né inviato nulla.`,
        `**${ui.testDownload}** scarica il file così come lo produce un'esportazione reale – ideale per provare l'importazione nel Suo software.`,
        `Se in seguito modifica il profilo, Claimity lo segnala («${ui.stale}»). Generi allora di nuovo l'anteprima.`,
      ],
      figure: {
        alt: `Sezione ${ui.secPreview} con un sinistro di esempio selezionato e il contenuto generato`,
        caption: "L'anteprima mostra che cosa fornisce l'esportazione per il sinistro scelto.",
      },
    },
    save: {
      title: "5. Salvare",
      text: `**${ui.saveCreate}** salva il profilo; per un profilo esistente il pulsante si chiama **${ui.saveEdit}**. Se manca un'indicazione, la pagina passa alla sezione interessata e vi mostra il messaggio. **${ui.cancel}** riporta all'elenco – in presenza di modifiche non salvate, Claimity chiede prima conferma.`,
    },
  },

  api: {
    title: "Collegamento a un sistema esterno (API)",
    intro: `Se come destinazione dell'esportazione sceglie **${ui.channelApi}**, Claimity invia i dati del sinistro direttamente all'interfaccia del Suo software. Le indicazioni necessarie – indirizzo, credenziali, formato dei dati atteso – Le vengono fornite dal produttore o dal Suo reparto informatico. Anteprima e modello funzionano come per l'esportazione su file.`,
    target: {
      title: ui.secTarget,
      intro: `Una destinazione descrive dove vengono inviati i dati. Viene salvata separatamente dal profilo: **${ui.savedTarget}** riutilizza una destinazione esistente in altri profili, **${ui.newTarget}** ne registra una nuova. Le modifiche a una destinazione valgono per tutti i profili che la utilizzano.`,
      rows: [
        [
          ui.targetName,
          "Denominazione del sistema. Compare nell'elenco dei profili, nella finestra di esportazione e nei riferimenti esterni.",
        ],
        [ui.baseUrl, "Indirizzo di base dell'interfaccia, ad esempio `https://api.suo-sistema.example`."],
        [
          ui.auth,
          `Come Claimity si autentica: **${ui.authNone}**, chiave API, Basic Auth, OAuth2 Client Credentials, nome utente/password con token (JWT) oppure **${ui.authBody}**. A seconda della scelta compaiono i campi corrispondenti.`,
        ],
        [
          `${ui.method} / ${ui.route}`,
          "Metodo HTTP e percorso sotto l'URL di base, ad esempio `POST` e `/claims/import`. La route può restare vuota; un indirizzo completo verso un altro sistema viene rifiutato.",
        ],
        [
          ui.contentType,
          "Solo il tipo di media, ad esempio `application/json` o `text/xml` – senza aggiunte come `; charset=utf-8`.",
        ],
        [
          ui.responseIdPath,
          "Punto della risposta del Suo sistema in cui si trova il numero di pratica appena assegnato, ad esempio `$.data.caseId`. Claimity lo salva come riferimento esterno del sinistro. Lasci vuoto se non deve essere salvato alcun riferimento.",
        ],
      ],
      secretsTitle: "Le credenziali sono protette",
      secrets:
        "Password, chiavi e secret vengono cifrati al salvataggio e non vengono più mostrati. Se durante la modifica un campo di questo tipo resta vuoto, Claimity mantiene il valore salvato. Se modifica l'URL di base, l'indirizzo del token o il tipo di autenticazione, deve inserire di nuovo le credenziali – i secret salvati non vengono mai inviati a un nuovo indirizzo.",
      moreTitle: "Ulteriori impostazioni per sistemi di destinazione particolari",
      more: [
        `**${ui.payloadFormat}** – JSON o XML; il modello segue il formato scelto. Con XML gli elementi vuoti possono essere omessi, affinché un valore vuoto non sovrascriva nulla nel sistema di destinazione.`,
        `**${ui.responseCheck}** – per i sistemi che rispondono «HTTP 200» anche in caso di errore e comunicano l'esito nel contenuto della risposta.`,
        `**${ui.followUp}** – per i sistemi che creano prima un incarico e attendono i dati in una seconda richiesta. Nel modello della richiesta successiva il numero di pratica assegnato è disponibile come \`{{externalId}}\`.`,
        `**${ui.authBody}** – per i sistemi che si aspettano utente e chiave all'interno dei dati. Nel modello compaiono come \`[[auth.nomecampo]]\`; il valore reale viene inserito solo all'invio e non compare né nell'anteprima né nel registro.`,
        `**${ui.docStrategy}** – per la variante API **${ui.docNone}** oppure **${ui.docApiInline}**; **${ui.docLimits}** limita numero e dimensione dei documenti.`,
      ],
      testTitle: "Invio di prova",
      test: `Nella sezione **${ui.secPreview}** l'anteprima, anche per la variante API, mostra soltanto i dati generati e non invia nulla. **${ui.testApi}**, invece, trasferisce realmente il sinistro scelto al Suo sistema e lo crea lì; Claimity chiede prima conferma.`,
      figure: {
        alt: `Sezione ${ui.secTarget} con la richiesta alla destinazione e l'accesso alla destinazione`,
        caption:
          "Una nuova destinazione con indirizzo, autenticazione tramite chiave API e percorso della risposta all'ID esterno.",
      },
    },
    readback: {
      title: `${ui.secReadback}: acquisire automaticamente la perizia`,
      intro: `Se la perizia viene redatta nel Suo software, Claimity può prelevarla da lì e depositarla nel sinistro. Il presupposto è il **${ui.responseIdPath}** nella sezione **${ui.secTarget}** – senza il numero di pratica del Suo sistema non è possibile rileggere nulla.`,
      rows: [
        [
          ui.rbAuto,
          "Se attivo, Claimity verifica in background se la perizia è pronta. Se disattivato, la perizia viene recuperata solo quando qualcuno la richiede nella pagina del sinistro.",
        ],
        [
          ui.rbStatus,
          "Da che cosa Claimity riconosce che la perizia è pronta o che l'operazione è stata annullata nel sistema di destinazione. Necessaria per l'interrogazione automatica.",
        ],
        [
          ui.rbDocument,
          "Da dove proviene il PDF: direttamente come file, in un campo Base64 oppure tramite un link di download nella risposta.",
        ],
        [
          ui.rbComment,
          "Facoltativo: testo acquisito come commento alla perizia, oltre a un commento predefinito fisso.",
        ],
        [ui.rbAmounts, "Facoltativo: acquisire dalla risposta il preventivo e l'importo approvato."],
        [
          ui.rbResult,
          `**${ui.rbDraft}** – Lei verifica la perizia e la inoltra personalmente. **${ui.rbSubmit}** – la perizia passa subito alla verifica, come in un inoltro manuale.`,
        ],
      ],
      presets: `I pulsanti accanto a **${ui.rbPreset}** precompilano i campi per le varianti più comuni; in seguito adatta soltanto percorsi e valori.`,
      scheduleTitle: "Calendario dell'interrogazione automatica",
      schedule:
        "Il calendario è fisso: prima verifica 4 ore dopo l'esportazione, poi ogni 5 ore, solo dal lunedì al venerdì dalle 7 alle 19 (ora svizzera). Finché un sinistro è in verifica o concluso, l'interrogazione è sospesa. Dopo 120 giorni senza esito termina; la perizia può comunque essere recuperata manualmente.",
      figure: {
        alt: `Sezione ${ui.secReadback} con l'interrogazione automatica attiva, i modelli e la fonte dello stato`,
        caption: "Rilettura con interrogazione automatica e il modello per richiesta di stato e download del PDF.",
      },
    },
  },

  exportCase: {
    title: "Esportare un sinistro",
    steps: [
      `Apra il sinistro, ad esempio tramite **${ui.navAllCases}**.`,
      `Nella scheda **${ui.tabOverview}** faccia clic su **${ui.exportBtn}**.`,
      `Scelga il profilo di esportazione sotto **${ui.dialogForm}**. Il profilo predefinito è preselezionato.`,
      `Faccia clic su **${ui.run}**.`,
    ],
    resultTitle: "Che cosa succede dopo",
    results: [
      "**File:** il download parte subito. Il file si trova nella cartella dei download del Suo browser.",
      "**Sistema esterno:** il sinistro viene trasmesso. Se il Suo sistema assegna un numero di pratica, Claimity lo salva come riferimento esterno.",
      `In entrambi i casi il messaggio «${ui.exportCreated}» conferma l'esportazione con canale, formato e numero di documenti. Ogni esportazione viene registrata.`,
    ],
    hints: [
      `Il pulsante **${ui.pdfBtn}** accanto non fa parte dell'esportazione per periti: genera la panoramica del sinistro in PDF nella lingua scelta.`,
      `Dalla finestra gli amministratori raggiungono direttamente i profili di esportazione tramite **${ui.configure}**.`,
    ],
    againTitle: `Avviso «${ui.already}»`,
    again: `Se il sinistro è già stato trasmesso allo stesso sistema, la finestra lo segnala. Un sistema di destinazione non viene mai aggiornato a posteriori – un'ulteriore esportazione vi crea un secondo record. Se è ciò che desidera, ad esempio dopo una correzione dei dati, invii con **${ui.sendAgain}**.`,
    figureButton: {
      alt: `Pagina del sinistro, scheda ${ui.tabOverview}, con il pulsante ${ui.exportBtn}`,
      caption: `Il pulsante «${ui.exportBtn}» nella scheda «${ui.tabOverview}» di un sinistro.`,
    },
    figureDialog: {
      alt: `Finestra ${ui.dialogTitle} con la scelta del profilo di esportazione`,
      caption: "Scegliere il profilo ed eseguire l'esportazione.",
    },
  },

  references: {
    title: ui.refs,
    intro: `Dopo un'esportazione verso un sistema esterno, la scheda **${ui.refs}**, in fondo alla scheda **${ui.tabOverview}**, indica con quale numero il sinistro è gestito in quel sistema.`,
    rows: [
      [ui.stActive, "Il sinistro è aperto nel sistema di destinazione; la perizia è attesa."],
      [ui.stCompleted, "La perizia è stata acquisita dal sistema di destinazione."],
      [
        ui.stSuperseded,
        `Il riferimento è stato messo a riposo, ad esempio dopo una nuova esportazione. Con **${ui.markSuperseded}** e **${ui.reactivate}** può cambiarlo personalmente.`,
      ],
    ],
    poll: "Se la rilettura è configurata, qui vede anche quando è avvenuta l'ultima verifica, con quale esito e quando è prevista la prossima.",
    resendTitle: `Messaggio «${ui.followUpFailed}»`,
    resend: `Con i sistemi che prevedono una richiesta successiva può accadere che l'incarico sia stato creato ma che i dati non siano arrivati. In tal caso non avvii una nuova esportazione: faccia clic su **${ui.resend}** – così nel sistema di destinazione non viene creato un secondo incarico.`,
    figure: {
      alt: `Scheda ${ui.refs} con sistema, numero di pratica, stato e ultima verifica`,
      caption: "Un riferimento attivo con l'esito dell'ultima verifica.",
    },
  },

  fetchReport: {
    title: "Recuperare la perizia dal sistema di destinazione",
    intro: `Se la rilettura è configurata, nella scheda **${ui.tabReport}** del sinistro compare il blocco **${ui.importTitle}**. Da lì può recuperare la perizia manualmente in qualsiasi momento – indipendentemente dall'interrogazione automatica.`,
    rows: [
      [
        ui.fetch,
        "Recupera la perizia per la prima volta. Se è pronta, viene creata una bozza di rapporto con il PDF e il commento – oppure la perizia viene inoltrata direttamente, se il profilo è impostato così.",
      ],
      [
        ui.fetchAgain,
        "Recupera una versione modificata. Claimity chiede prima conferma, perché un commento proveniente dal sistema di destinazione sostituisce quello della bozza.",
      ],
      [
        ui.attach,
        "Compare quando la perizia è disponibile ma Lei sta già lavorando a una propria bozza. Il PDF viene aggiunto a quella bozza solo dopo la Sua conferma.",
      ],
    ],
    rulesTitle: "Buono a sapersi",
    rules: [
      "Una Sua bozza non viene mai modificata senza chiedere.",
      "Se il PDF nel sistema di destinazione è invariato, un nuovo recupero non produce alcun effetto.",
      "Valgono gli stessi limiti del caricamento manuale: solo i tipi di file ammessi e la stessa dimensione massima.",
      "Un sinistro concluso deve prima essere riaperto.",
    ],
    figure: {
      alt: `Blocco ${ui.importTitle} con il pulsante ${ui.fetch}`,
      caption: `Il blocco «${ui.importTitle}» nella scheda «${ui.tabReport}».`,
    },
  },

  faq: {
    title: "Domande frequenti e problemi",
    rows: [
      [
        `Nelle impostazioni manca la scheda «${ui.tabExports}».`,
        "La scheda è riservata agli amministratori dell'organizzazione di periti. Chieda a un amministratore del Suo ufficio di configurare il profilo o di assegnarLe il ruolo.",
      ],
      [
        `Nella pagina del sinistro non c'è il pulsante «${ui.exportBtn}».`,
        "Non è ancora stato configurato alcun profilo di esportazione. Gli amministratori vedono comunque il pulsante, che li porta alle impostazioni.",
      ],
      [
        `Per il sinistro di esempio compare «${ui.noSample}».`,
        "Anteprima e test richiedono un sinistro assegnato alla Sua organizzazione. Non appena ne esiste uno, può selezionarlo.",
      ],
      [
        "Non è possibile salvare il profilo.",
        "La pagina passa alla sezione con il problema. Cause frequenti: il nome è già in uso, il modello non è un JSON, XML o CSV valido, oppure manca un'indicazione obbligatoria della destinazione.",
      ],
      [
        "`map` restituisce sempre il valore di riserva.",
        `La tabella utilizza probabilmente chiavi interne anziché i testi visualizzati. Utilizzi i valori mostrati sotto «${ui.localizedValues}», nella lingua del profilo.`,
      ],
      [
        `Al salvataggio compare «${ui.authReentry}».`,
        "L'URL di base, l'indirizzo del token o il tipo di autenticazione sono stati modificati. Compili di nuovo i campi dei secret.",
      ],
      [
        "Nell'esportazione manca un documento.",
        "Vengono esportati solo i documenti generali del sinistro. Per la variante API, inoltre, i limiti impostati per numero e dimensione possono escludere un documento.",
      ],
      [
        "La perizia non viene acquisita automaticamente.",
        `Verifichi che il «${ui.responseIdPath}» sia impostato, che l'interrogazione automatica sia attiva e che sia indicata una fonte dello stato. Tenga presente il calendario (giorni feriali, 7–19). Manualmente è sempre possibile tramite **${ui.fetch}**.`,
      ],
    ],
  },

  help: {
    title: "Ha altre domande?",
    text: "La assistiamo volentieri nella configurazione – anche insieme al produttore del Suo software.",
    contact: "Contatta il supporto",
    back: "Tutte le guide",
  },
})
