import type { UiLabels } from "../ui-labels"
import type { ExpertExportMessages } from "./de"

export const fr = (ui: UiLabels): ExpertExportMessages => ({
  meta: {
    title: "Configurer et utiliser l'export pour experts",
    description:
      "Guide pas à pas : créer des profils d'export dans Claimity, transmettre les données d'un dossier à votre propre système d'expertise sous forme de fichier ou par API et récupérer l'expertise terminée.",
    socialDescription: "Transmettre les données d'un dossier à votre système d'expertise, par fichier ou par API.",
  },
  breadcrumbManual: "Guides",
  eyebrow: "Guide pour les experts",
  title: "Configurer et utiliser l'export pour experts",
  intro:
    "L'export pour experts transmet les données d'un dossier à votre propre logiciel – sous forme de fichier à télécharger ou directement via une interface (API). Vous définissez une seule fois, dans un profil d'export, la forme que prennent les données. Ensuite, un clic sur la page du dossier suffit.",
  tocTitle: "Sur cette page",
  enlarge: "Agrandir l'image",
  badges: {
    admin: "Pour les administrateurs",
    everyone: "Pour tous les membres",
    technical: "Avec l'appui de l'informatique",
  },
  tableHead: {
    field: "Champ",
    meaning: "Signification",
    option: "Option",
    func: "Fonction",
    problem: "Constat",
    solution: "Cause et solution",
  },

  overview: {
    title: "Vue d'ensemble",
    channelsIntro: "Un profil d'export utilise l'une des deux voies suivantes :",
    channels: [
      `**${ui.channelFile}** – Claimity génère un fichier au format JSON, XML ou CSV, au besoin sous forme d'archive ZIP avec les documents du dossier. Vous téléchargez le fichier et l'importez dans votre logiciel.`,
      `**${ui.channelApi}** – Claimity envoie les données directement à l'interface de votre logiciel. Si vous le souhaitez, Claimity retient le numéro de dossier attribué par votre système et y récupère plus tard l'expertise terminée.`,
    ],
    needsTitle: "Conditions préalables",
    needs: [
      `La **configuration** est réservée aux administrateurs de votre organisation d'experts. Eux seuls voient l'onglet **${ui.tabExports}** dans les paramètres.`,
      "Tous les membres de votre organisation peuvent **exporter** dès qu'au moins un profil d'export existe.",
      "Un dossier peut être exporté lorsqu'il est attribué à votre organisation et que vous l'avez accepté.",
      "Seuls les documents généraux du dossier, visibles par toutes les parties, sont transmis. Les fichiers internes et les pièces jointes des messages adressés à une seule partie restent dans Claimity.",
    ],
  },

  forms: {
    title: "Ouvrir les profils d'export",
    steps: [
      `Ouvrez **${ui.navSettings}** dans le menu de gauche.`,
      `Passez à l'onglet **${ui.tabExports}**. Vous y voyez tous les profils d'export de votre organisation avec le canal, le format et la cible.`,
      `Un clic sur le nom ouvre le profil pour le modifier. Le menu **…** en fin de ligne donne accès à **${ui.edit}** et **${ui.delete}**.`,
      `**${ui.create}** crée un nouveau profil.`,
    ],
    figure: {
      alt: `Paramètres avec l'onglet ${ui.tabExports} et deux profils d'export`,
      caption: `L'onglet « ${ui.tabExports} » dans les paramètres. Le profil marqué « ${ui.badgeDefault} » est présélectionné lors de l'export.`,
    },
  },

  create: {
    title: "Créer un profil d'export",
    intro: `Le profil d'export tient sur une seule page divisée en sections. La liste **${ui.sections}** à gauche mène à chaque section et indique où une information manque encore. Une ligne au-dessus du formulaire résume ce que fait le profil (canal, format, documents). Les boutons pour enregistrer et annuler restent visibles pendant le défilement.`,
    basics: {
      title: `1. ${ui.secBasics}`,
      rows: [
        [
          ui.name,
          "Libre, mais unique au sein de votre organisation. C'est sous ce nom que vos collaborateurs choisissent le profil lors de l'export.",
        ],
        [
          ui.language,
          "Langue dans laquelle les valeurs de sélection sont écrites – par exemple la branche, le type de sinistre ou le statut. Le dossier lui-même n'est pas traduit.",
        ],
        [
          ui.isDefault,
          "Ce profil est présélectionné dans la fenêtre d'export d'un dossier. Il ne peut y avoir qu'un seul profil par défaut ; pour en changer, définissez un autre profil par défaut.",
        ],
        [
          ui.exportTarget,
          `**${ui.channelFile}** génère un fichier. **${ui.channelApi}** transmet les données à votre logiciel et affiche les sections supplémentaires **${ui.secTarget}** et **${ui.secReadback}** (voir « Connexion à un système externe »).`,
        ],
      ],
      figure: {
        alt: `Nouveau profil d'export : liste des sections, nom, langue, ${ui.isDefault} et ${ui.exportTarget}`,
        caption: "En-tête du formulaire avec le résumé, la liste des sections et les bases.",
      },
    },
    format: {
      title: `2. ${ui.secFormat}`,
      rows: [
        [
          ui.fileFormat,
          `JSON, XML ou CSV. Pour le CSV, vous choisissez en plus le **${ui.csvDelimiter}** (point-virgule, virgule, tabulation ou barre verticale).`,
        ],
        [
          ui.fileName,
          "Nom du fichier téléchargé. Les espaces réservés fonctionnent comme dans le modèle, par exemple `claim-{{claim.externalKey}}`. Claimity ajoute l'extension correspondant au format et remplace les caractères non autorisés.",
        ],
        [ui.docStrategy, "Détermine si et comment les documents du dossier sont transmis (voir le tableau suivant)."],
      ],
      strategyRows: [
        [ui.docNone, "L'export ne contient que les données du dossier."],
        [
          ui.docMeta,
          "Le modèle peut restituer les informations de chaque document (nom de fichier, type de fichier), mais pas son contenu.",
        ],
        [
          ui.docInline,
          "Le modèle peut en outre restituer le contenu de chaque document sous forme de texte Base64. Adapté si votre logiciel attend tout dans un seul fichier.",
        ],
        [
          ui.docZip,
          "Vous recevez une archive ZIP contenant le fichier d'export et les documents en fichiers séparés. La variante la plus pratique pour la plupart des bureaux.",
        ],
      ],
      privacy:
        "Les noms de fichier sont plus visibles que le contenu : ils apparaissent dans le dossier de téléchargement et dans les pièces jointes des e-mails. N'utilisez des données personnelles dans un nom de fichier qu'en connaissance de cause.",
      figure: {
        alt: `Section ${ui.secFormat} avec le nom du fichier et les quatre stratégies de documents`,
        caption: `Nom de fichier avec un espace réservé et la stratégie de documents « ${ui.docZip} ».`,
      },
    },
    template: {
      title: `3. ${ui.secTemplate}`,
      intro:
        "Le modèle est le gabarit de votre fichier d'export. Vous écrivez la structure telle que votre logiciel l'attend et placez, aux endroits où doivent figurer les données du dossier, des espaces réservés entre doubles accolades. Lors de l'export, Claimity remplace chaque espace réservé par la valeur du dossier.",
      steps: [
        `À gauche, **${ui.placeholders}** présente tous les champs, regroupés par thème, avec un champ de recherche. Les champs disponibles dépendent de votre domaine d'expertise.`,
        `Placez le curseur dans **${ui.templateEditor}** à l'endroit voulu et cliquez sur un champ – l'espace réservé est inséré.`,
        `**${ui.functions}** propose des fonctions pour transformer les valeurs, par exemple mettre en forme une date.`,
        `**${ui.formatBtn}** indente proprement le modèle. Claimity vérifie en continu que le modèle est un JSON, XML ou CSV valide.`,
      ],
      exampleTitle: "Exemple : modèle (JSON)",
      resultTitle: "Résultat pour un dossier",
      placeholderRows: [
        [
          "{{claim.externalKey}}",
          "Informations sur le dossier : référence du sinistre, catégorie, statut, date de création, assureur et interlocuteur.",
        ],
        [
          "{{payload.insured.name}}",
          "Informations de la déclaration de sinistre : preneur d'assurance, partie adverse, véhicule, garage, lieu du sinistre, inspection.",
        ],
        [
          "{{json(payload.remarks)}}",
          "Écrit la valeur comme valeur JSON complète, guillemets compris. Sûr pour les textes contenant des retours à la ligne ou des guillemets ; n'ajoutez alors pas vos propres guillemets autour de l'espace réservé.",
        ],
        [
          "{{documents[n].fileName}}",
          "Informations sur les documents. `n` représente chaque document : le bloc est répété automatiquement pour tous les documents lors de l'export. Autres champs : `contentType`, `contentBase64`.",
        ],
      ],
      functionsTitle: "Fonctions",
      functionsIntro:
        "Les fonctions s'écrivent à l'intérieur des accolades et peuvent être imbriquées. Les formats de date suivent le schéma `dd.MM.yyyy HH:mm`.",
      functionRows: [
        ['dateFormat(dateParse(valeur), "dd.MM.yyyy")', "Lit une date et l'écrit dans le format souhaité."],
        [
          'toTimezone(dateParse(valeur), "Europe/Zurich", "yyyy-MM-dd HH:mm")',
          "Convertit un instant dans un fuseau horaire et le met en forme.",
        ],
        [
          'map(valeur, {"Partielle (RC partielle)":"TK"}, "UNK")',
          "Traduit une valeur à l'aide d'une table ; la dernière valeur s'applique si rien ne correspond. `lookup` fonctionne de la même manière.",
        ],
        ['coalesce(a, b, "N/A")', "Prend la première valeur non vide."],
        ['defaultIfEmpty(valeur, "Inconnu")', "Insère un texte de remplacement lorsque la valeur est vide."],
        [
          "trim(valeur) · upper(valeur) · lower(valeur) · proper(valeur)",
          "Supprime les espaces en début et en fin, ou écrit en majuscules, en minuscules ou avec une majuscule à chaque mot.",
        ],
        [
          'replace(valeur, " ", "") · regexReplace(valeur, "[^0-9+]", "")',
          "Remplace du texte – littéralement ou selon un motif de recherche (expression régulière).",
        ],
        [
          'split(valeur, "@", 1)',
          "Découpe un texte au séparateur et renvoie la partie portant le numéro indiqué (numérotation à partir de 0).",
        ],
      ],
      enumNoteTitle: "Les valeurs de sélection arrivent dans la langue du profil",
      enumNote: `Les champs à valeurs fixes – branche, type de sinistre ou statut, par exemple – fournissent au modèle le libellé dans la langue du profil, et non une clé interne. Une table de correspondance dans \`map\` doit donc utiliser exactement ces libellés. Sélectionnez un champ à gauche : sous **${ui.localizedValues}**, Claimity affiche les valeurs possibles, et un clic en insère une.`,
      figure: {
        alt: `Section ${ui.secTemplate} : à gauche les espaces réservés disponibles, à droite l'éditeur avec un modèle JSON`,
        caption: "À gauche les champs à insérer, à droite le modèle.",
      },
    },
    preview: {
      title: `4. ${ui.secPreview}`,
      intro: "Vérifiez le profil avec un dossier réel avant de l'utiliser.",
      steps: [
        `Choisissez un dossier de votre organisation sous **${ui.sampleClaim}**.`,
        `**${ui.preview}** affiche le résultat directement sur la page. Rien n'est téléchargé ni envoyé.`,
        `**${ui.testDownload}** télécharge le fichier tel qu'un export réel le produit – idéal pour tester l'import dans votre logiciel.`,
        `Si vous modifiez ensuite le profil, Claimity le signale (« ${ui.stale} »). Générez alors de nouveau l'aperçu.`,
      ],
      figure: {
        alt: `Section ${ui.secPreview} avec un dossier exemple sélectionné et le contenu généré`,
        caption: "L'aperçu montre ce que l'export fournit pour le dossier choisi.",
      },
    },
    save: {
      title: "5. Enregistrer",
      text: `**${ui.saveCreate}** enregistre le profil ; pour un profil existant, le bouton s'intitule **${ui.saveEdit}**. S'il manque une information, la page passe à la section concernée et y affiche le message. **${ui.cancel}** ramène à la liste – en cas de modifications non enregistrées, Claimity demande confirmation.`,
    },
  },

  api: {
    title: "Connexion à un système externe (API)",
    intro: `Si vous choisissez **${ui.channelApi}** comme cible d'export, Claimity envoie les données du dossier directement à l'interface de votre logiciel. Les informations nécessaires – adresse, identifiants, format de données attendu – vous sont fournies par l'éditeur ou par votre service informatique. L'aperçu et le modèle fonctionnent comme pour l'export par fichier.`,
    target: {
      title: ui.secTarget,
      intro: `Une cible décrit la destination de l'envoi. Elle est enregistrée séparément du profil : **${ui.savedTarget}** réutilise une cible existante dans d'autres profils, **${ui.newTarget}** en saisit une nouvelle. Les modifications d'une cible s'appliquent à tous les profils qui l'utilisent.`,
      rows: [
        [
          ui.targetName,
          "Désignation du système. Elle apparaît dans la liste des profils, dans la fenêtre d'export et dans les références externes.",
        ],
        [ui.baseUrl, "Adresse de base de l'interface, par exemple `https://api.votre-systeme.example`."],
        [
          ui.auth,
          `Manière dont Claimity s'authentifie : **${ui.authNone}**, clé API, Basic Auth, OAuth2 Client Credentials, nom d'utilisateur/mot de passe avec jeton (JWT) ou **${ui.authBody}**. Les champs correspondants s'affichent selon votre choix.`,
        ],
        [
          `${ui.method} / ${ui.route}`,
          "Méthode HTTP et chemin sous l'URL de base, par exemple `POST` et `/claims/import`. La route peut rester vide ; une adresse complète vers un autre système est refusée.",
        ],
        [
          ui.contentType,
          "Type de média seul, par exemple `application/json` ou `text/xml` – sans ajout tel que `; charset=utf-8`.",
        ],
        [
          ui.responseIdPath,
          "Emplacement, dans la réponse de votre système, du numéro de dossier nouvellement attribué, par exemple `$.data.caseId`. Claimity l'enregistre comme référence externe du dossier. Laissez vide si aucune référence ne doit être enregistrée.",
        ],
      ],
      secretsTitle: "Les identifiants sont protégés",
      secrets:
        "Les mots de passe, clés et secrets sont chiffrés à l'enregistrement et ne sont plus jamais affichés. Si un tel champ reste vide lors d'une modification, Claimity conserve la valeur enregistrée. Si vous modifiez l'URL de base, l'adresse du jeton ou le type d'authentification, vous devez saisir à nouveau les identifiants – les secrets enregistrés ne sont jamais envoyés à une nouvelle adresse.",
      moreTitle: "Autres réglages pour des systèmes cibles particuliers",
      more: [
        `**${ui.payloadFormat}** – JSON ou XML ; le modèle suit le format choisi. En XML, les éléments vides peuvent être omis afin qu'une valeur vide n'écrase rien dans le système cible.`,
        `**${ui.responseCheck}** – pour les systèmes qui répondent « HTTP 200 » même en cas d'erreur et communiquent le résultat dans le contenu de la réponse.`,
        `**${ui.followUp}** – pour les systèmes qui créent d'abord un mandat et attendent les données dans une seconde requête. Dans le modèle de la requête de suivi, le numéro de dossier attribué est disponible sous \`{{externalId}}\`.`,
        `**${ui.authBody}** – pour les systèmes qui attendent l'utilisateur et la clé dans les données. Dans le modèle, ils figurent sous la forme \`[[auth.nomduchamp]]\` ; la valeur réelle n'est insérée qu'à l'envoi et n'apparaît ni dans l'aperçu ni dans le journal.`,
        `**${ui.docStrategy}** – pour la variante API, soit **${ui.docNone}**, soit **${ui.docApiInline}** ; **${ui.docLimits}** limite le nombre et la taille des documents.`,
      ],
      testTitle: "Envoi de test",
      test: `Dans la section **${ui.secPreview}**, l'aperçu se contente, pour la variante API également, d'afficher les données générées et n'envoie rien. **${ui.testApi}**, en revanche, transmet réellement le dossier choisi à votre système et l'y crée ; Claimity demande confirmation au préalable.`,
      figure: {
        alt: `Section ${ui.secTarget} avec la requête vers la cible et l'accès à la cible`,
        caption:
          "Une nouvelle cible avec l'adresse, l'authentification par clé API et le chemin de réponse vers l'ID externe.",
      },
    },
    readback: {
      title: `${ui.secReadback} : reprendre l'expertise automatiquement`,
      intro: `Si l'expertise est rédigée dans votre logiciel, Claimity peut aller l'y chercher et la déposer dans le dossier. La condition est le **${ui.responseIdPath}** dans la section **${ui.secTarget}** – sans le numéro de dossier de votre système, rien ne peut être relu.`,
      rows: [
        [
          ui.rbAuto,
          "Activé, Claimity vérifie en arrière-plan si l'expertise est prête. Désactivé, l'expertise n'est récupérée que lorsque quelqu'un la demande sur la page du dossier.",
        ],
        [
          ui.rbStatus,
          "Ce qui permet à Claimity de reconnaître que l'expertise est prête ou que l'opération a été annulée dans le système cible. Nécessaire pour l'interrogation automatique.",
        ],
        [
          ui.rbDocument,
          "D'où vient le PDF : directement sous forme de fichier, dans un champ Base64 ou via un lien de téléchargement dans la réponse.",
        ],
        [
          ui.rbComment,
          "Facultatif : texte repris comme commentaire de l'expertise, ainsi qu'un commentaire par défaut fixe.",
        ],
        [ui.rbAmounts, "Facultatif : reprendre le devis et le montant validé depuis la réponse."],
        [
          ui.rbResult,
          `**${ui.rbDraft}** – vous vérifiez l'expertise et la soumettez vous-même. **${ui.rbSubmit}** – l'expertise part immédiatement en contrôle, comme lors d'une soumission manuelle.`,
        ],
      ],
      presets: `Les boutons à côté de **${ui.rbPreset}** préremplissent les champs pour les variantes courantes ; il ne vous reste qu'à adapter les chemins et les valeurs.`,
      scheduleTitle: "Calendrier de l'interrogation automatique",
      schedule:
        "Le calendrier est fixe : première vérification 4 heures après l'export, puis toutes les 5 heures, uniquement du lundi au vendredi de 7 h à 19 h (heure suisse). Tant qu'un dossier est en contrôle ou clos, l'interrogation est suspendue. Après 120 jours sans résultat, elle s'arrête ; l'expertise peut toujours être récupérée manuellement.",
      figure: {
        alt: `Section ${ui.secReadback} avec l'interrogation automatique activée, les modèles et la source du statut`,
        caption:
          "Relecture avec interrogation automatique et le modèle pour la requête de statut et le téléchargement du PDF.",
      },
    },
  },

  exportCase: {
    title: "Exporter un dossier",
    steps: [
      `Ouvrez le dossier, par exemple via **${ui.navAllCases}**.`,
      `Dans l'onglet **${ui.tabOverview}**, cliquez sur **${ui.exportBtn}**.`,
      `Choisissez le profil d'export sous **${ui.dialogForm}**. Le profil par défaut est présélectionné.`,
      `Cliquez sur **${ui.run}**.`,
    ],
    resultTitle: "Ce qui se passe ensuite",
    results: [
      "**Fichier :** le téléchargement démarre aussitôt. Le fichier se trouve dans le dossier de téléchargement de votre navigateur.",
      "**Système externe :** le dossier est transmis. Si votre système attribue un numéro de dossier, Claimity l'enregistre comme référence externe.",
      `Dans les deux cas, le message « ${ui.exportCreated} » confirme l'export avec le canal, le format et le nombre de documents. Chaque export est journalisé.`,
    ],
    hints: [
      `Le bouton **${ui.pdfBtn}** situé à côté ne fait pas partie de l'export pour experts : il génère la vue d'ensemble du dossier en PDF dans la langue choisie.`,
      `Depuis la fenêtre, les administrateurs accèdent directement aux profils d'export via **${ui.configure}**.`,
    ],
    againTitle: `Avertissement « ${ui.already} »`,
    again: `Si le dossier a déjà été transmis au même système, la fenêtre le signale. Un système cible n'est jamais mis à jour après coup – un nouvel export y crée un second enregistrement. Si c'est voulu, par exemple après une correction des données, envoyez avec **${ui.sendAgain}**.`,
    figureButton: {
      alt: `Page du dossier, onglet ${ui.tabOverview}, avec le bouton ${ui.exportBtn}`,
      caption: `Le bouton « ${ui.exportBtn} » dans l'onglet « ${ui.tabOverview} » d'un dossier.`,
    },
    figureDialog: {
      alt: `Fenêtre ${ui.dialogTitle} avec le choix du profil d'export`,
      caption: "Choisir le profil et lancer l'export.",
    },
  },

  references: {
    title: ui.refs,
    intro: `Après un export vers un système externe, la carte **${ui.refs}**, en bas de l'onglet **${ui.tabOverview}**, indique sous quel numéro le dossier y est géré.`,
    rows: [
      [ui.stActive, "Le dossier est ouvert dans le système cible ; l'expertise est attendue."],
      [ui.stCompleted, "L'expertise a été reprise depuis le système cible."],
      [
        ui.stSuperseded,
        `La référence est mise hors service, par exemple après un nouvel export. **${ui.markSuperseded}** et **${ui.reactivate}** vous permettent de basculer vous-même.`,
      ],
    ],
    poll: "Si la relecture est configurée, vous voyez aussi ici la date de la dernière vérification, son résultat et la date de la prochaine.",
    resendTitle: `Message « ${ui.followUpFailed} »`,
    resend: `Avec les systèmes à requête de suivi, il peut arriver que le mandat ait été créé mais que les données ne soient pas arrivées. Ne lancez alors pas de nouvel export : cliquez sur **${ui.resend}** – ainsi, aucun second mandat n'est créé dans le système cible.`,
    figure: {
      alt: `Carte ${ui.refs} avec le système, le numéro de dossier, l'état et la dernière vérification`,
      caption: "Une référence active avec le résultat de la dernière vérification.",
    },
  },

  fetchReport: {
    title: "Récupérer l'expertise depuis le système cible",
    intro: `Si la relecture est configurée, l'onglet **${ui.tabReport}** du dossier affiche le bloc **${ui.importTitle}**. Vous pouvez y récupérer l'expertise manuellement à tout moment – indépendamment de l'interrogation automatique.`,
    rows: [
      [
        ui.fetch,
        "Récupère l'expertise pour la première fois. Si elle est prête, un brouillon de rapport est créé avec le PDF et le commentaire – ou l'expertise est soumise directement si le profil est réglé ainsi.",
      ],
      [
        ui.fetchAgain,
        "Récupère une version modifiée. Claimity demande confirmation, car un commentaire provenant du système cible remplace celui du brouillon.",
      ],
      [
        ui.attach,
        "Apparaît lorsque l'expertise est disponible alors que vous travaillez déjà sur votre propre brouillon. Le PDF n'est ajouté à ce brouillon qu'après votre confirmation.",
      ],
    ],
    rulesTitle: "Bon à savoir",
    rules: [
      "Votre propre brouillon n'est jamais modifié sans votre accord.",
      "Si le PDF est inchangé dans le système cible, une nouvelle récupération ne fait rien.",
      "Les mêmes limites que pour un dépôt manuel s'appliquent : uniquement les types de fichier autorisés et la même taille maximale.",
      "Un dossier clos doit d'abord être rouvert.",
    ],
    figure: {
      alt: `Bloc ${ui.importTitle} avec le bouton ${ui.fetch}`,
      caption: `Le bloc « ${ui.importTitle} » dans l'onglet « ${ui.tabReport} ».`,
    },
  },

  faq: {
    title: "Questions fréquentes et problèmes",
    rows: [
      [
        `L'onglet « ${ui.tabExports} » manque dans les paramètres.`,
        "L'onglet est réservé aux administrateurs de l'organisation d'experts. Demandez à un administrateur de votre bureau de configurer le profil ou de vous attribuer ce rôle.",
      ],
      [
        `Il n'y a pas de bouton « ${ui.exportBtn} » sur la page du dossier.`,
        "Aucun profil d'export n'est encore configuré. Les administrateurs voient tout de même le bouton, qui les mène aux paramètres.",
      ],
      [
        `Le dossier exemple indique « ${ui.noSample} ».`,
        "L'aperçu et le test nécessitent un dossier attribué à votre organisation. Dès qu'il en existe un, il est proposé.",
      ],
      [
        "Le profil ne peut pas être enregistré.",
        "La page passe à la section qui pose problème. Causes fréquentes : le nom est déjà utilisé, le modèle n'est pas un JSON, XML ou CSV valide, ou une information obligatoire de la cible manque.",
      ],
      [
        "`map` renvoie toujours la valeur de repli.",
        `La table utilise probablement des clés internes au lieu des libellés. Utilisez les valeurs affichées sous « ${ui.localizedValues} », dans la langue du profil.`,
      ],
      [
        `À l'enregistrement apparaît « ${ui.authReentry} ».`,
        "L'URL de base, l'adresse du jeton ou le type d'authentification ont été modifiés. Remplissez à nouveau les champs secrets.",
      ],
      [
        "Un document manque dans l'export.",
        "Seuls les documents généraux du dossier sont exportés. Pour la variante API, les limites définies pour le nombre et la taille peuvent aussi exclure un document.",
      ],
      [
        "L'expertise n'est pas reprise automatiquement.",
        `Vérifiez que le « ${ui.responseIdPath} » est renseigné, que l'interrogation automatique est activée et qu'une source du statut est indiquée. Tenez compte du calendrier (jours ouvrables, 7 h–19 h). Manuellement, c'est toujours possible via **${ui.fetch}**.`,
      ],
    ],
  },

  help: {
    title: "Encore des questions ?",
    text: "Nous vous accompagnons volontiers dans la configuration – également avec l'éditeur de votre logiciel.",
    contact: "Contacter l'assistance",
    back: "Tous les guides",
  },
})
