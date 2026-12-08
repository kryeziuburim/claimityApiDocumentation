import type { UiLabels } from "../ui-labels"
import type { InsurerImportMessages } from "./de"

export const fr = (ui: UiLabels): InsurerImportMessages => ({
  meta: {
    title: "Configurer et utiliser l'import API",
    description:
      "Guide pas à pas pour les assureurs : relier votre propre système de sinistres à Claimity, configurer les requêtes et le mapping des champs, et reprendre des sinistres par recherche au lieu de les saisir.",
    socialDescription: "Reprendre des sinistres depuis votre propre système au lieu de les saisir.",
  },
  breadcrumbManual: "Guides",
  eyebrow: "Guide pour les assureurs",
  title: "Configurer et utiliser l'import API",
  intro: `Avec l'import API, vous reprenez un sinistre depuis votre propre système de sinistres au lieu de le saisir : vous recherchez le sinistre, choisissez le résultat et obtenez le formulaire de saisie déjà rempli. Vous configurez la liaison une seule fois. L'import est ensuite à la disposition de tous les collaborateurs sous « ${ui.navNewCase} ».`,
  tocTitle: "Sur cette page",
  enlarge: "Agrandir l'image",
  badges: {
    admin: "Pour les administrateurs",
    everyone: "Pour tous les collaborateurs",
    technical: "Avec l'appui de l'informatique",
  },
  tableHead: {
    field: "Champ",
    meaning: "Signification",
    option: "Option",
    column: "Colonne",
    kind: "Authentification",
    result: "Résultat",
    step: "Étape",
    path: "Chemin dans le résultat",
    target: "Champ dans Claimity",
    problem: "Constat",
    solution: "Cause et solution",
  },

  overview: {
    title: "Vue d'ensemble",
    blocksIntro: "La configuration comprend trois éléments qui s'appuient l'un sur l'autre :",
    blocks: [
      "**Connexion** – l'adresse de votre système de sinistres et la manière dont Claimity s'y authentifie.",
      "**Requête** – ce qui est recherché dans le système de sinistres, par exemple par plaque d'immatriculation ou par numéro de sinistre. Chaque requête appartient à une catégorie de cas.",
      "**Mapping** – quelle partie de la réponse de votre système va dans quel champ de Claimity.",
    ],
    flow: "Dès qu'une requête possède un mapping par défaut, vos collaborateurs peuvent l'utiliser lors de la saisie d'un nouveau sinistre.",
    needsTitle: "Conditions préalables",
    needs: [
      `Seuls les administrateurs de votre assurance peuvent **configurer** l'import. Toutes les autres personnes voient à cet endroit la mention « ${ui.adminOnly} ».`,
      "Tous les collaborateurs de votre organisation peuvent **importer**.",
      "Votre système de sinistres propose une interface (REST) accessible par Internet qui fournit les données au format JSON.",
      "Vous connaissez les indications relatives à l'interface : adresse, type d'authentification, données d'accès, ainsi que les chemins et les paramètres de recherche. Vous les obtenez auprès de l'éditeur de votre système ou de votre service informatique.",
    ],
  },

  open: {
    title: "Ouvrir l'import API",
    steps: [
      `Ouvrez **${ui.navSettings}** dans le menu de gauche.`,
      `Passez à l'onglet **${ui.tabImport}**. Dans une fenêtre large, il s'appelle **${ui.tabImportLong}**.`,
      `Si rien n'est encore configuré, **${ui.newConnection}** vous mène à la première étape. Vous voyez ensuite ici la connexion et, en dessous, ses requêtes.`,
    ],
    figure: {
      alt: `Paramètres, onglet ${ui.tabImport} : une connexion et deux requêtes`,
      caption:
        "En haut la connexion au système de sinistres, en dessous les requêtes. La deuxième requête n'a pas encore de mapping et ne peut donc pas être utilisée dans l'import.",
    },
    tableIntro: "Pour chaque requête, le tableau indique où en est sa configuration :",
    rows: [
      [
        ui.stepQuery,
        `Nom, méthode et chemin. **${ui.openQuery}** en fin de ligne ouvre la requête. Une requête désactivée porte la mention « ${ui.queryInactive} ».`,
      ],
      [ui.category, "La catégorie de cas pour laquelle cette requête est proposée dans l'import."],
      [
        ui.stepMapping,
        `La version du mapping par défaut – ou « ${ui.mappingMissing} ». Sans mapping par défaut, la requête n'apparaît pas dans l'import.`,
      ],
      [ui.wizFilter, "Le nombre de champs de recherche que vos collaborateurs remplissent lors de l'import."],
    ] as [string, string][],
    more: [
      "Sous le tableau figurent les catégories qui n'ont pas encore de requête. Un clic crée une requête pour cette catégorie.",
      `**${ui.addConnection}** relie un deuxième système. S'il y a plusieurs connexions, vous changez en cliquant sur le nom de la connexion.`,
      `**${ui.edit}** ouvre la connexion, **${ui.delete}** la supprime. Les requêtes et les mappings de cette connexion ne fonctionnent alors plus.`,
    ],
  },

  connection: {
    title: "Créer une connexion",
    intro:
      "La connexion décrit votre système de sinistres. Une seule connexion suffit le plus souvent, même si vous configurez plusieurs requêtes.",
    system: {
      title: ui.secSystem,
      rows: [
        [
          ui.connName,
          "Un nom de votre choix pour le système. Il apparaît sous ce nom dans l'import lorsque plusieurs systèmes sont disponibles.",
        ],
        [
          ui.baseUrl,
          "L'adresse de base de l'interface sans chemin, par exemple `https://api.votre-systeme.example`. Les chemins font partie des requêtes. L'adresse commence par `https://` ou `http://`.",
        ],
        [
          ui.active,
          "Avec l'interrupteur en haut à droite, vous désactivez une connexion pour un temps sans la supprimer.",
        ],
      ] as [string, string][],
    },
    auth: {
      title: ui.secAuth,
      intro:
        "Choisissez la manière dont Claimity s'identifie auprès de votre système. La documentation de l'interface indique le type applicable. Les champs correspondants s'affichent selon votre choix.",
      rows: [
        [
          ui.tileApiKey,
          "Une clé fixe envoyée dans un en-tête à chaque requête. Vous indiquez la clé, le nom de l'en-tête (courant : `Authorization` ou `X-API-Key`) et, au besoin, un préfixe (avec `Authorization`, le plus souvent `Bearer`).",
        ],
        [ui.tileBasic, "Le nom d'utilisateur et le mot de passe sont envoyés à chaque requête (Basic Auth)."],
        [
          ui.tileOauth,
          "Claimity obtient un jeton à l'adresse du jeton au moyen de l'identifiant client et du secret client, puis l'utilise pour les requêtes (OAuth2 Client Credentials). Vous pouvez indiquer des autorisations (scope).",
        ],
        [
          ui.tileJwt,
          "Claimity s'authentifie à une adresse de connexion avec un nom d'utilisateur et un mot de passe et utilise le jeton contenu dans la réponse. Les données de connexion sont envoyées soit en JSON, soit sous forme de formulaire.",
        ],
      ] as [string, string][],
      advanced: `Sous **${ui.connAdvanced}**, vous ajoutez des en-têtes supplémentaires envoyés à chaque requête et adaptez au besoin les noms de champs techniques de l'authentification – par exemple lorsque le jeton se trouve à un autre endroit dans la réponse de votre système.`,
      figure: {
        alt: `Formulaire ${ui.newConnection} avec le système, l'authentification ${ui.tileOauth} et un test de connexion réussi`,
        caption: `Une nouvelle connexion avec l'authentification « ${ui.tileOauth} ». À droite, le résultat du test de connexion.`,
      },
    },
    test: {
      title: ui.testConnection,
      intro: `Vérifiez l'authentification avant d'enregistrer : **${ui.testConnection}** utilise les valeurs qui figurent actuellement dans le formulaire. Ce qui est vérifié dépend du type d'authentification.`,
      rows: [
        [
          `${ui.tileOauth}, ${ui.tileJwt}`,
          `Claimity obtient un jeton. Le résultat est « ${ui.tokenOk} » ou « ${ui.tokenNotOk} ». **${ui.showResponse}** montre ce que votre système a répondu.`,
        ],
        [
          `${ui.tileApiKey}, ${ui.tileBasic}`,
          `Claimity appelle une fois l'adresse de base. Sous **${ui.testPath}**, indiquez de préférence un chemin qui exige une authentification – une adresse ouverte répond quelles que soient les données d'accès. Le résultat est « ${ui.requestOk} », « ${ui.requestDenied} » ou « ${ui.requestOther} ».`,
        ],
      ] as [string, string][],
      save: `**${ui.createConnection}** enregistre la connexion ; pour une connexion existante, le bouton s'appelle **${ui.save}**.`,
    },
    secretsTitle: "Les données d'accès sont protégées",
    secrets: `Les clés, mots de passe et secrets sont enregistrés chiffrés et ne sont plus jamais affichés, pas même aux administrateurs. Lors de la modification, « ${ui.stored} » figure à leur place ; avec **${ui.replace}**, vous saisissez une nouvelle valeur. Si vous modifiez l'adresse de base ou l'adresse du jeton ou de connexion, vous devez saisir de nouveau les données d'accès – des données d'accès enregistrées ne sont jamais envoyées à une nouvelle adresse.`,
  },

  query: {
    title: "Créer une requête",
    intro: `Une requête définit la manière dont la recherche s'effectue dans le système de sinistres. Vous la créez dans la vue d'ensemble avec **${ui.newQuery}**. Chaque requête comprend trois étapes, affichées en haut sous forme d'onglets : **${ui.stepQuery}**, **${ui.stepMapping}** et **${ui.stepTest}**.`,
    basics: {
      title: ui.qBasics,
      rows: [
        [
          ui.qName,
          "Indique ce qui est recherché, par exemple « Sinistres véhicules par plaque ». Vos collaborateurs voient ce nom lors de l'import.",
        ],
        [
          ui.category,
          `La catégorie de cas à laquelle la requête s'applique : ${ui.catVehicle}, ${ui.catAppraiser}, ${ui.catFraud} ou ${ui.catSpecial}. Elle détermine les champs disponibles dans le mapping.`,
        ],
        [
          ui.method,
          "La méthode HTTP de l'interface, le plus souvent `GET`, ou `POST` pour les recherches avec un corps de requête.",
        ],
        [
          ui.path,
          "Est ajouté à l'adresse de base de la connexion, par exemple `/claims`. Le chemin peut contenir des espaces réservés, comme `/claims/{{claimNumber}}`.",
        ],
      ] as [string, string][],
      placeholdersTitle: "Les espaces réservés deviennent des champs de recherche",
      placeholders:
        "Un espace réservé entre doubles accolades, par exemple `{{plate}}`, représente une valeur que vos collaborateurs saisissent lors de l'import. Chaque espace réservé y apparaît comme un champ de recherche distinct. Les espaces réservés sont admis dans le chemin, dans les paramètres d'URL et dans le corps de la requête. Les valeurs de recherche sont insérées dans l'adresse de manière sûre : elles ne peuvent ni modifier le chemin ni ajouter des paramètres.",
      figure: {
        alt: `Étape ${ui.stepQuery} : bases, un essai avec deux résultats et les lignes sous ${ui.qAdvanced}`,
        caption: "Une requête par plaque d'immatriculation. L'essai a fourni deux résultats et montre le premier.",
      },
    },
    advanced: {
      title: ui.qAdvanced,
      intro:
        "Ces indications sont facultatives. Chaque ligne affiche la valeur actuelle et peut être modifiée séparément.",
      rows: [
        [
          ui.resultRoot,
          "L'endroit de la réponse où se trouvent les résultats, sous forme de JSONPath – par exemple `$.items`. Si le champ reste vide, la réponse entière est considérée comme la liste des résultats.",
        ],
        [
          ui.queryParams,
          "Une liste de noms et de valeurs ajoutée au chemin sous la forme `?nom=valeur`. Une valeur peut contenir un espace réservé, par exemple `plate` avec la valeur `{{plate}}`.",
        ],
        [
          ui.body,
          "Pour les interfaces qui attendent la recherche dans le corps d'une requête `POST` : un objet JSON, également avec des espaces réservés.",
        ],
        [
          ui.paging,
          "La manière dont votre système attend les pages (nom du paramètre de page, taille de page). Nécessaire lorsqu'une recherche peut fournir de nombreux résultats.",
        ],
      ] as [string, string][],
    },
    trial: {
      title: ui.trial,
      intro:
        "L'essai interroge réellement votre système de sinistres et affiche la réponse. Vous voyez ainsi immédiatement si l'adresse, l'authentification et les paramètres de recherche sont corrects.",
      steps: [
        `Enregistrez la requête. L'essai est disponible après le premier enregistrement et utilise toujours l'état enregistré ; s'il y a des modifications non enregistrées, le bouton s'appelle **${ui.saveAndTrial}**.`,
        `Remplissez les champs de recherche avec une valeur qui existe dans votre système. **${ui.applySample}** insère la valeur d'exemple affichée.`,
        `Cliquez sur **${ui.trialRun}**. Claimity affiche le nombre de résultats et le premier résultat ; **${ui.allHits}** les montre tous.`,
      ],
      note: `Si l'essai ne signale aucun résultat alors que votre système fournit des données, le réglage **${ui.resultRoot}** est le plus souvent incorrect. La réponse de l'essai sert d'exemple pour le mapping à l'étape suivante.`,
      requestTitle: "Exemple : requête adressée au système de sinistres",
      answerTitle: "Exemple : réponse du système de sinistres (abrégée)",
    },
  },

  mapping: {
    title: "Faire correspondre les champs (mapping)",
    intro: `Chaque système de sinistres nomme ses données différemment. À l'étape **${ui.stepMapping}**, vous définissez quelle partie d'un résultat va dans quel champ de Claimity. Ce que vous n'attribuez pas reste vide dans le formulaire et est complété à la main lors de l'import.`,
    fields: {
      title: "Attribuer champ par champ",
      layout: `La page comporte trois colonnes : à gauche les **${ui.claimityFields}** avec la progression, au milieu le champ sélectionné, à droite la **${ui.answer}** – un résultat du dernier essai. S'il n'y a pas d'exemple, chargez-en un avec **${ui.loadSample}** ; avec **${ui.otherSample}**, vous recherchez un autre sinistre, et les flèches permettent de parcourir les résultats.`,
      steps: [
        `Sélectionnez un champ à gauche. Les filtres rapides **${ui.quickMissing}**, **${ui.quickMapped}** et **${ui.quickAll}** ainsi que le champ de recherche aident lorsque la liste est longue. Claimity a besoin des champs marqués « ${ui.required} » pour créer le sinistre.`,
        `À droite, cliquez sur la valeur correspondante dans la réponse, puis sur **${ui.applyPath}**. Le chemin figure alors sous **${ui.source}** ; vous pouvez aussi le saisir, par exemple \`$.vehicle.make\`.`,
        `Au besoin, ouvrez **${ui.transformations}** pour transformer la valeur (voir ci-dessous).`,
        `**${ui.fieldPreview}** montre ce que l'exemple donne pour ce champ.`,
        `Enregistrez le mapping avec **${ui.save}**. La mention « ${ui.unsaved} » vous le rappelle tant que quelque chose est en suspens.`,
      ],
      figure: {
        alt: `Étape ${ui.stepMapping} : à gauche les champs Claimity, au milieu le champ de la marque du véhicule avec la source et l'étape de traitement, à droite la réponse du système`,
        caption:
          "Le champ de la marque lit la valeur « make » dans le résultat, puis la traduit au moyen d'une table de valeurs.",
      },
      pathNote:
        "Un chemin se rapporte toujours à un seul résultat, et non à la réponse entière : `$.claimNumber` est le numéro de sinistre de ce résultat.",
      exampleTitle: "Exemple de mapping",
      exampleRows: [
        ["$.claimNumber", "Numéro de sinistre"],
        ["$.lossDate", "Date du sinistre"],
        ["$.policyHolder.name", "Preneur d'assurance : nom"],
        ["$.vehicle.plate", "Preneur d'assurance : plaque d'immatriculation"],
        ["$.vehicle.make", "Preneur d'assurance : marque – avec une table de valeurs, « VW » devient « Volkswagen »"],
        ["$.coverage", "Branche – avec un mapping des valeurs de choix, « TK » devient la casco partielle"],
      ] as [string, string][],
      kindTitle: ui.sourceKind,
      kindRows: [
        [ui.kindPath, "Le cas normal : une valeur du résultat, indiquée sous forme de chemin."],
        [
          ui.kindConstant,
          "Toujours la même valeur, quel que soit le résultat – par exemple la monnaie lorsque votre système ne la fournit pas.",
        ],
        [
          ui.kindWizard,
          "La valeur provient d'une entrée que les collaborateurs choisissent dans une liste lors de l'import (voir « Choix lors de l'import »).",
        ],
      ] as [string, string][],
    },
    steps: {
      title: ui.transformations,
      intro: `Les étapes de traitement transforment une valeur lue. Vous les choisissez dans la **${ui.palette}** ; sous **${ui.steps}**, elles s'exécutent de haut en bas, et les flèches modifient leur ordre. Souvent utilisées :`,
      rows: [
        ["trim · normalizeWhitespace", "Supprime les espaces au début et à la fin, ou les espaces doubles."],
        ["toUpper · toLower", "Écrit en majuscules ou en minuscules."],
        ["parseDate · dateFormat", "Lit une date dans un autre format et la restitue dans le format souhaité."],
        ["number · round", "Transforme un texte en nombre, ou l'arrondit."],
        [
          "digitsOnly · regexReplace",
          "Ne conserve que les chiffres, ou remplace du texte selon un motif de recherche.",
        ],
        ["concat", "Réunit plusieurs valeurs en un texte, par exemple le prénom et le nom."],
        ["splitAddress", "Décompose une adresse en rue, NPA et localité."],
        [
          "default · coalesce",
          "Insère une valeur de remplacement lorsque la valeur est vide, ou prend la première valeur renseignée.",
        ],
        ["lookup", "Traduit un code au moyen d'une table de valeurs (voir ci-dessous)."],
        ["if", "Choisit une valeur ou une autre selon une condition."],
      ] as [string, string][],
    },
    values: {
      title: "Traduire des codes",
      enumTitle: "Champs à valeurs de choix fixes",
      enumText: `Des champs comme la branche, la monnaie ou le type d'inspection ne connaissent dans Claimity que certaines valeurs. Pour un tel champ, le bloc **${ui.enumMapping}** apparaît sous la source : vous y indiquez quelle valeur de votre système correspond à quelle valeur de choix – par exemple « TK » pour la casco partielle. La valeur de l'exemple en cours peut être reprise d'un clic. Si la valeur cible reste vide, la valeur est reprise telle quelle.`,
      tablesTitle: ui.valueTables,
      tablesText:
        "Pour tous les autres champs, il existe des tables de valeurs : elles traduisent un code de votre système en la valeur qui doit figurer dans Claimity. Les tables se trouvent sous les trois colonnes et appartiennent à la version concernée du mapping.",
      tableSteps: [
        `Créez une table avec **${ui.newTable}** et donnez-lui un nom unique.`,
        `Saisissez les lignes : à gauche **${ui.tableKey}**, à droite **${ui.tableValue}**. **${ui.addRow}** ajoute une ligne.`,
        `Pour le champ souhaité, ajoutez l'étape \`lookup\` sous **${ui.transformations}** et indiquez le nom de la table.`,
      ],
      tablesNote:
        "Si vous renommez une table, Claimity adapte les étapes qui l'utilisent. Si vous supprimez une table encore utilisée, Claimity vous le signale au préalable.",
      figure: {
        alt: `Zone ${ui.valueTables} avec une table qui traduit des abréviations de marques en noms de marques`,
        caption: "Une table de valeurs : à gauche le code du système de sinistres, à droite la valeur pour Claimity.",
      },
    },
    selection: {
      title: "Choix lors de l'import",
      text: `Si un résultat contient plusieurs candidats – par exemple plusieurs personnes ou véhicules impliqués –, Claimity peut laisser les collaborateurs choisir lors de l'import. Sous **${ui.selection}**, vous définissez un nom, le chemin vers la liste dans le résultat et le texte avec lequel chaque entrée est affichée. Les champs dont le type de source est **${ui.kindWizard}** lisent alors leur valeur dans l'entrée choisie.`,
    },
    versions: {
      title: "Versions et valeur par défaut",
      text: `Un mapping est géré par versions. **${ui.newVersion}** crée une version supplémentaire, par exemple pour préparer tranquillement une modification. L'import utilise toujours la version marquée comme version par défaut avec **${ui.setDefault}**. Une version supprimée ne peut pas être restaurée.`,
    },
  },

  test: {
    title: "Tester une requête",
    intro: `L'étape **${ui.stepTest}** effectue la recherche exactement comme l'import le fera plus tard et affiche les deux côtés l'un à côté de l'autre. Aucun sinistre n'est créé.`,
    steps: [
      "Remplissez les champs de recherche.",
      `Cliquez sur **${ui.run}**.`,
      `Comparez la **${ui.outputRaw}** à gauche avec le résultat à droite sous **${ui.outputMapped}**. Les champs y figurent tels qu'ils arrivent dans le formulaire ; **${ui.asJson}** montre les mêmes données sous forme technique.`,
    ],
    note: "Si une valeur n'a pas pu être attribuée proprement – par exemple parce qu'une valeur de choix est inconnue –, une remarque figure à côté du champ concerné. Complétez alors le mapping des valeurs de choix ou la table de valeurs.",
    figure: {
      alt: `Étape ${ui.stepTest} : à gauche la réponse du système, à droite les champs attribués`,
      caption:
        "À gauche les données brutes du système de sinistres, à droite les champs tels que Claimity les reprend.",
    },
  },

  importCase: {
    title: "Importer un sinistre",
    intro: "Une fois la configuration terminée, tous les collaborateurs reprennent des sinistres en quelques étapes.",
    steps: [
      `Ouvrez **${ui.navNewCase}** dans le menu de gauche et cliquez sur **${ui.select}** dans la carte **${ui.apiImport}**.`,
      `Choisissez la catégorie du sinistre. Les catégories sans requête portent la mention « ${ui.noQueryBadge} ».`,
      `S'il existe plusieurs systèmes ou requêtes pour la catégorie, choisissez le bon à l'étape **${ui.wizConnection}**. S'il n'y en a qu'un, Claimity saute cette étape.`,
      `À l'étape **${ui.wizFilter}**, remplissez les champs de recherche et cliquez sur **${ui.search}**.`,
      `À l'étape **${ui.wizResults}**, vous voyez les résultats avec leurs indications principales. **${ui.showValues}** montre tout ce qui est repris. Avec **${ui.importHit}**, vous choisissez le résultat.`,
      "Le formulaire de saisie s'ouvre avec les données reprises. Vérifiez les valeurs, complétez ce qui manque et créez le sinistre comme d'habitude.",
    ],
    figureNew: {
      alt: `Page ${ui.newCaseTitle} avec les cartes ${ui.manualEntry} et ${ui.apiImport}`,
      caption: `Le point d'entrée sous « ${ui.navNewCase} ». Les administrateurs accèdent à la configuration par la roue dentée.`,
    },
    figureSearch: {
      alt: `Import, étape ${ui.wizFilter}, avec un champ de recherche rempli`,
      caption: "Les champs de recherche proviennent des espaces réservés de la requête.",
    },
    figureResults: {
      alt: `Import, étape ${ui.wizResults}, avec deux résultats`,
      caption: `Deux résultats pour la même plaque. « ${ui.importHit} » reprend le sinistre choisi.`,
    },
    figureForm: {
      alt: "Formulaire de saisie d'un sinistre véhicule avec les données reprises",
      caption: "Le formulaire prérempli. Le type de sinistre n'a pas été attribué et est choisi ici à la main.",
    },
    notesTitle: "Bon à savoir",
    notes: [
      "Si la recherche fournit exactement un résultat, Claimity ouvre directement le formulaire – sauf si une entrée doit d'abord être choisie dans une liste.",
      "L'import ne crée pas encore de sinistre. Le sinistre n'existe qu'une fois le formulaire envoyé. Jusque-là, vous pouvez modifier chaque valeur.",
      "Les données reprises restent disponibles pendant 30 minutes. Si vous ouvrez le formulaire plus tard, recherchez de nouveau le sinistre.",
      "Claimity ne fait que lire dans votre système de sinistres. Rien n'y est modifié.",
      "Chaque recherche est consignée : quelle connexion, quelle requête et combien de résultats.",
    ],
  },

  faq: {
    title: "Questions et problèmes fréquents",
    rows: [
      [
        `Les paramètres affichent « ${ui.adminOnly} ».`,
        `La configuration est réservée aux administrateurs de votre assurance. Vous pouvez néanmoins utiliser l'import lui-même sous « ${ui.navNewCase} ».`,
      ],
      [
        `La carte « ${ui.apiImport} » affiche « ${ui.notSetUp} ».`,
        "Il n'existe pas encore de connexion. Un administrateur la configure dans les paramètres.",
      ],
      [
        `Une catégorie porte la mention « ${ui.noQueryBadge} ».`,
        "Il n'existe pas encore de requête pour cette catégorie. Pour que l'import reprenne des données, la requête a en outre besoin d'un mapping par défaut. Le tableau des requêtes indique les deux.",
      ],
      [
        `Le test de connexion signale « ${ui.tokenNotOk} » ou « ${ui.requestDenied} ».`,
        `Vérifiez les données d'accès ainsi que l'adresse du jeton ou de connexion. **${ui.showResponse}** montre la réponse de votre système, qui en indique souvent la raison.`,
      ],
      [
        "Un message indique que le système externe a refusé la requête et mentionne un statut HTTP.",
        "Votre système de sinistres a rejeté la requête. Le message précise si l'authentification ou la requête est concernée : avec 401 ou 403, vérifiez les données d'accès ; avec 404, l'adresse de base et le chemin ; avec 400, les paramètres et le corps de la requête. Avec 429 ou 5xx, réessayez plus tard.",
      ],
      [
        "L'essai ne trouve aucun résultat.",
        `Vérifiez la valeur de recherche et le réglage **${ui.resultRoot}** : il doit désigner la liste des résultats dans la réponse.`,
      ],
      [
        "Les données d'accès sont redemandées lors de l'enregistrement de la connexion.",
        "L'adresse de base ou l'adresse du jeton ou de connexion a été modifiée. Saisissez de nouveau les données d'accès.",
      ],
      [
        "Un champ reste vide après l'import.",
        `Le champ n'est pas attribué, le résultat ne contient pas de valeur à cet endroit, ou la table de valeurs ne connaît pas le code. L'étape **${ui.stepTest}** montre ce qui arrive.`,
      ],
      [
        "Un champ de choix n'affiche aucune valeur après l'import.",
        `Votre système fournit une valeur que Claimity ne connaît pas. Complétez-la pour le champ sous **${ui.enumMapping}**.`,
      ],
      [
        "Une modification du mapping reste sans effet dans l'import.",
        `L'import utilise la version par défaut. Vérifiez que votre modification est enregistrée et que la version modifiée est marquée avec **${ui.setDefault}**.`,
      ],
    ] as [string, string][],
  },

  help: {
    title: "Encore des questions ?",
    text: "Nous vous accompagnons volontiers dans la mise en place de la liaison – également avec l'éditeur de votre système de sinistres.",
    contact: "Contacter l'assistance",
    back: "Tous les guides",
  },
})
