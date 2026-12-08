import type { Locale } from "@/lib/i18n"

const de = {
  meta: {
    title: "Bedienungsanleitung",
    description: "Anleitungen und Hilfen zur Nutzung der Claimity Plattform.",
  },
  badge: "Claimity Bedienungsanleitung",
  eyebrow: "Claimity Anleitungen",
  furtherTitle: "Weiterführend",
  title: "Unterstützung und Anleitungen",
  intro: "Schrittweise Anleitungen und Best Practices zur Nutzung von Claimity.",
  downloadTitle: "Bedienungsanleitungen herunterladen",
  downloadText: "Hier finden Sie die vollständigen PDF-Handbücher für Experten und Versicherer.",
  downloadButton: "PDF herunterladen",
  experts: {
    title: "Für Experten",
    description: "Claimity Bedienungsanleitung (PDF) – Rollen, Workflows und Best Practices für Experten.",
    pdf: "/assets/de/claimity-anleitung-experten.pdf",
  },
  insurers: {
    title: "Für Versicherer",
    description: "Claimity Bedienungsanleitung (PDF) – Rollen, Workflows und Best Practices für Versicherer.",
    pdf: "/assets/de/claimity-anleitung-versicherer.pdf",
  },
  helpTitle: "Sie benötigen weitere Informationen oder zusätzliche Hilfe?",
  helpText: "Kontaktieren Sie uns oder vereinbaren Sie einen Termin – wir unterstützen Sie gerne.",
  contactForm: "Kontaktformular",
  guidesTitle: "Online-Anleitungen",
  guidesText: "Einzelne Themen Schritt für Schritt erklärt, mit Bildern aus der Plattform.",
  guidesOpen: "Anleitung öffnen",
  expertExport: {
    title: "Experten-Export einrichten und nutzen",
    description:
      "Falldaten als Datei oder per API an Ihr eigenes Expertensystem übergeben und Gutachten von dort zurückholen.",
  },
  insurerImport: {
    title: "API-Import einrichten und nutzen",
    description:
      "Das eigene Schadensystem anbinden und Fälle per Suche übernehmen, statt sie abzutippen – für Versicherer.",
  },
}

export const manualMessages: Record<Locale, typeof de> = {
  de,
  en: {
    meta: {
      title: "User Manual",
      description: "Instructions and help for using the Claimity platform.",
    },
    badge: "Claimity User Manual",
    eyebrow: "Claimity Guides",
    furtherTitle: "Further resources",
    title: "Support and Instructions",
    intro: "Step-by-step instructions and best practices for using Claimity.",
    downloadTitle: "Download User Manuals",
    downloadText: "Here you can find the complete PDF manuals for experts and insurers.",
    downloadButton: "Download PDF",
    experts: {
      title: "For Experts",
      description: "Claimity User Manual (PDF) – Roles, workflows, and best practices for experts.",
      pdf: "/assets/en/claimity-guide-experts.pdf",
    },
    insurers: {
      title: "For Insurers",
      description: "Claimity User Manual (PDF) – Roles, workflows, and best practices for insurers.",
      pdf: "/assets/en/claimity-guide-insurers.pdf",
    },
    helpTitle: "Need more information or additional help?",
    helpText: "Contact us or schedule an appointment – we are happy to support you.",
    contactForm: "Contact Form",
    guidesTitle: "Online guides",
    guidesText: "Individual topics explained step by step, with screenshots from the platform.",
    guidesOpen: "Open guide",
    expertExport: {
      title: "Setting up and using the expert export",
      description: "Hand case data to your own expert system as a file or via API and fetch reports back from there.",
    },
    insurerImport: {
      title: "Setting up and using the API import",
      description:
        "Connect your own claims system and take over claims by search instead of typing them in – for insurers.",
    },
  },
  fr: {
    meta: {
      title: "Manuel d'utilisation",
      description: "Instructions et aide pour l'utilisation de la plateforme Claimity.",
    },
    badge: "Manuel d'utilisation Claimity",
    eyebrow: "Guides Claimity",
    furtherTitle: "Pour aller plus loin",
    title: "Support et Instructions",
    intro: "Instructions étape par étape et meilleures pratiques pour l'utilisation de Claimity.",
    downloadTitle: "Télécharger les manuels d'utilisation",
    downloadText: "Vous trouverez ici les manuels PDF complets pour les experts et les assureurs.",
    downloadButton: "Télécharger le PDF",
    experts: {
      title: "Pour les Experts",
      description:
        "Manuel d'utilisation Claimity (PDF) – Rôles, flux de travail et meilleures pratiques pour les experts.",
      pdf: "/assets/fr/claimity-guide-experts.pdf",
    },
    insurers: {
      title: "Pour les Assureurs",
      description:
        "Manuel d'utilisation Claimity (PDF) – Rôles, flux de travail et meilleures pratiques pour les assureurs.",
      pdf: "/assets/fr/claimity-guide-assureurs.pdf",
    },
    helpTitle: "Besoin de plus d'informations ou d'aide supplémentaire ?",
    helpText: "Contactez-nous ou prenez rendez-vous – nous sommes heureux de vous aider.",
    contactForm: "Formulaire de contact",
    guidesTitle: "Guides en ligne",
    guidesText: "Des thèmes précis expliqués pas à pas, avec des captures d'écran de la plateforme.",
    guidesOpen: "Ouvrir le guide",
    expertExport: {
      title: "Configurer et utiliser l'export pour experts",
      description:
        "Transmettre les données d'un dossier à votre système d'expertise, par fichier ou par API, et y récupérer les expertises.",
    },
    insurerImport: {
      title: "Configurer et utiliser l'import API",
      description:
        "Relier votre propre système de sinistres et reprendre des sinistres par recherche au lieu de les saisir – pour les assureurs.",
    },
  },
  it: {
    meta: {
      title: "Manuale d'uso",
      description: "Istruzioni e aiuti per l'utilizzo della piattaforma Claimity.",
    },
    badge: "Manuale d'uso Claimity",
    eyebrow: "Guide Claimity",
    furtherTitle: "Approfondimenti",
    title: "Supporto e istruzioni",
    intro: "Istruzioni passo passo e best practice per l'utilizzo di Claimity.",
    downloadTitle: "Scarica i manuali d'uso",
    downloadText: "Qui trova i manuali completi in PDF per periti e assicuratori.",
    downloadButton: "Scarica PDF",
    experts: {
      title: "Per i periti",
      description: "Manuale d'uso Claimity (PDF) – Ruoli, flussi di lavoro e best practice per i periti.",
      pdf: "/assets/it/claimity-guida-periti.pdf",
    },
    insurers: {
      title: "Per gli assicuratori",
      description: "Manuale d'uso Claimity (PDF) – Ruoli, flussi di lavoro e best practice per gli assicuratori.",
      pdf: "/assets/it/claimity-guida-assicuratori.pdf",
    },
    helpTitle: "Le servono ulteriori informazioni o altro aiuto?",
    helpText: "Ci contatti o prenoti un appuntamento – saremo lieti di aiutarLa.",
    contactForm: "Modulo di contatto",
    guidesTitle: "Guide online",
    guidesText: "Singoli argomenti spiegati passo passo, con immagini della piattaforma.",
    guidesOpen: "Apri la guida",
    expertExport: {
      title: "Configurare e utilizzare l'esportazione per periti",
      description:
        "Trasferire i dati di un sinistro al proprio sistema peritale, come file o tramite API, e recuperare da lì le perizie.",
    },
    insurerImport: {
      title: "Configurare e utilizzare l'import API",
      description:
        "Collegare il proprio sistema sinistri e riprendere i sinistri tramite ricerca invece di digitarli – per gli assicuratori.",
    },
  },
}
