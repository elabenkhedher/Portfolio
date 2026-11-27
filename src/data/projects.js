/**
 * Projects data collection for Elaa's Portfolio
 * Structured for data-driven rendering, category filtering, and detail modal.
 */

export const PROJECT_CATEGORIES = [
  { id: "all", label: "Tous" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "ia", label: "IA & Data" },
  { id: "desktop", label: "Desktop" },
];

export const projectsData = [
  {
    id: "smartcity-insight-ai",
    title: "SmartCity Insight AI",
    subtitle: "Gestion urbaine intelligente, urgences & IA décisionnelle",
    categoryBadge: "IA & Smart City",
    categories: ["web", "ia"],
    description:
      "Plateforme distribuée de gestion urbaine pour le Nord-Est du Cap Bon : alertes routières temps réel (WebSockets), signalements citoyens avec floutage RGPD/INPDP (OpenCV), carte des risques ML et assistant IA décisionnel RAG.",
    longDescription:
      "Conçue pour le territoire Nord-Est du Cap Bon (Kélibia, Hammam El Ghezaz, El Haouaria, Dar Allouche, Kerkouane), SmartCity Insight AI relie citoyens, Protection Civile et responsables municipaux sur une architecture temps réel. Les signalements citoyens sont automatiquement anonymisés (floutage des visages et plaques via OpenCV et purge EXIF), regroupés spatialement et transmis par WebSockets au centre de commandement avec itinéraire d'intervention, prédiction des risques routiers (Random Forest), détection d'anomalies (Isolation Forest) et assistant IA décisionnel RAG anti-hallucination.",
    features: [
      "Centre de commandement Protection Civile avec alertes temps réel via WebSockets (Django Channels + Redis)",
      "Espace participatif citoyen géolocalisé avec floutage automatique INPDP/RGPD (OpenCV) et purge EXIF",
      "Centre Risk Map prédictif (Random Forest) et détection d'anomalies spatio-temporelles (Isolation Forest)",
      "Assistant IA décisionnel RAG (Gemini) ancré sur les données réelles d'accidents, trafic et casernes",
      "Tableau de bord municipal analytique avec carte de chaleur, suivi des chantiers et contrôle d'accès RBAC (JWT)",
    ],
    stack: [
      "Django",
      "React",
      "TypeScript",
      "PostgreSQL / PostGIS",
      "WebSockets",
      "Redis",
      "OpenCV",
      "Scikit-learn",
      "Gemini RAG",
    ],
    gitUrl: "https://github.com/ikramraboudi/smartcity-insight-ai",
    previewUrl: null,
    image: "/images/projects/smartcity/01-protection-civile.jpg",
    gallery: [
      {
        src: "/images/projects/smartcity/01-protection-civile.jpg",
        caption: "Centre de commandement Protection Civile & itinéraire d'intervention rapide",
      },
      {
        src: "/images/projects/smartcity/02-risk-map.png",
        caption: "Centre Risk Map — évaluation prédictive multi-sources du risque routier",
      },
      {
        src: "/images/projects/smartcity/03-assistant-rag.jpg",
        caption: "Assistant IA Décisionnel (RAG strict anti-hallucination)",
      },
      {
        src: "/images/projects/smartcity/04-dashboard-municipal.png",
        caption: "Tableau de bord du Responsable Municipal — KPIs, heatmap & chantiers",
      },
      {
        src: "/images/projects/smartcity/05-espace-citoyen-signaler.png",
        caption: "Espace Participatif Citoyen — signalement géolocalisé & floutage INPDP",
      },
      {
        src: "/images/projects/smartcity/06-espace-citoyen-carte.png",
        caption: "Carte citoyenne & suivi d'avancement des signalements en temps réel",
      },
    ],
    accentGradient: "from-sky-950/60 via-ink to-cyan-900/30",
  },
  {
    id: "cliniclear-ai",
    title: "CliniClear AI",
    subtitle: "Assistant santé Android offline-first : OCR, IA & fiche SOAP",
    categoryBadge: "Mobile Santé & IA",
    categories: ["mobile", "ia"],
    isMobileShowcase: true,
    description:
      "Application Android (Kotlin, Jetpack Compose) offline-first : scan OCR de bilans sanguins et ordonnances (Google ML Kit), structuration LLM (Gemini API) avec parseurs de secours hors-ligne, interactions médicamenteuses (OpenFDA) et fiche SOAP en PDF.",
    longDescription:
      "CliniClear AI aide les patients à comprendre leurs bilans biologiques et à préparer leurs consultations médicales en toute confidentialité grâce à un stockage local Room chiffré (SQLCipher). L'application combine reconnaissance optique sur l'appareil (Google ML Kit), structuration et vulgarisation via Gemini API (avec parseurs de secours hors-ligne), cartographie anatomique interactive des douleurs, alertes d'interactions médicamenteuses via l'API OpenFDA et export d'une synthèse médicale pré-consultation au format SOAP en PDF.",
    features: [
      "Numérisation OCR sur l'appareil (Google ML Kit) d'analyses papier, photos et PDF de laboratoire",
      "Structuration et vulgarisation des biomarqueurs par LLM (Gemini API) avec parseurs de secours hors-ligne",
      "Détection des interactions et rappels médicamenteux via l'API OpenFDA et WorkManager",
      "Cartographie anatomique interactive pour consigner les symptômes et l'intensité de la douleur",
      "Génération et partage d'une synthèse clinique SOAP en PDF, base Room chiffrée (SQLCipher) & Hilt",
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Google ML Kit",
      "Gemini API",
      "Room / SQLCipher",
      "Hilt",
      "OpenFDA API",
    ],
    gitUrl: "https://github.com/elabenkhedher/CliniClear-AI-",
    previewUrl: null,
    image: "/images/projects/cliniclear/01-dashboard.png",
    gallery: [
      {
        src: "/images/projects/cliniclear/01-dashboard.png",
        caption: "Tableau de bord clinique — résumé santé, bilans récents & alertes actives",
      },
      {
        src: "/images/projects/cliniclear/04-scanner-ocr.png",
        caption: "Scanner un bilan médical — OCR Google ML Kit (photo, PDF, galerie)",
      },
      {
        src: "/images/projects/cliniclear/02-carte-douleur.jpg",
        caption: "Suivi des symptômes — squelette anatomique interactif & journal des douleurs",
      },
      {
        src: "/images/projects/cliniclear/03-synthese-soap.png",
        caption: "Synthèse médicale pré-consultation au format SOAP prête à partager",
      },
    ],
    accentGradient: "from-emerald-950/60 via-ink to-teal-900/30",
  },
  {
    id: "dokan-delivery",
    title: "Dokan Delivery",
    subtitle: "Application mobile livreur e-commerce & suivi temps réel",
    categoryBadge: "Application Mobile Flutter",
    categories: ["mobile"],
    isMobileShowcase: true,
    description:
      "Application mobile Flutter dédiée aux livreurs e-commerce Dokan : notifications push (FCM), scan QR d'enlèvement de stock, gestion de tournée, navigation GPS en direct et validation de livraison par QR Code client.",
    longDescription:
      "Développée en Flutter / Dart et adossée à Firebase (Authentication, Cloud Firestore, Cloud Messaging, Cloud Functions v2), Dokan Delivery digitalise le flux complet du livreur. De l'enlèvement des colis en entrepôt par scan QR jusqu'à la clôture de tournée, l'application suit la charge du véhicule en temps réel, notifie les nouvelles affectations, facilite le contact client, valide la remise par QR Code client (avec code oral de secours) et gère les déclarations d'échec motivé.",
    features: [
      "Notifications push haute priorité et locales via Firebase Cloud Messaging & Cloud Functions v2",
      "Enlèvement de stock par scan QR Code et suivi en direct de la capacité/charge du véhicule",
      "Cycle complet de tournée : acceptation, refus, navigation GPS en direct, appel/SMS et clôture",
      "Validation sécurisée de la livraison par QR Code client (avec code de secours) et notation",
      "Gestion des incidents (échec motivé), historique filtrable, planning horaire et profil livreur",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "FCM", "Cloud Functions"],
    gitUrl: "https://github.com/elabenkhedher/Dokan_Delivery",
    previewUrl: null,
    image: "/images/projects/dokan/03-accueil.jpeg",
    gallery: [
      {
        src: "/images/projects/dokan/01-splash.png",
        caption: "Splash screen animé — Dokan Delivery Espace Livreur",
      },
      {
        src: "/images/projects/dokan/03-accueil.jpeg",
        caption: "Dashboard livreur — enlèvement stock, charge du véhicule & activité",
      },
      {
        src: "/images/projects/dokan/04-enlevement-stock.jpeg",
        caption: "Enlèvement de stock requis — scan du bon de stock avant tournée",
      },
      {
        src: "/images/projects/dokan/05-demarrer-tournee.jpeg",
        caption: "Démarrage de la tournée après scan de validation d'enlèvement",
      },
      {
        src: "/images/projects/dokan/06-commandes.jpeg",
        caption: "Liste des commandes avec filtres (Toutes, Tournée active, Terminées)",
      },
      {
        src: "/images/projects/dokan/07-detail-commande.jpeg",
        caption: "Détail commande — navigation GPS en direct & actions contact client",
      },
      {
        src: "/images/projects/dokan/08-qr-validation.jpeg",
        caption: "Validation de la livraison par scan QR Code client & code de secours",
      },
      {
        src: "/images/projects/dokan/09-succes-evaluation.png",
        caption: "Confirmation de livraison réussie & évaluation attribuée par le client",
      },
      {
        src: "/images/projects/dokan/10-cloture-tournee.png",
        caption: "Clôture de tournée 100 % terminée avec suivi cartographique",
      },
      {
        src: "/images/projects/dokan/11-declarer-echec.png",
        caption: "Formulaire de déclaration d'échec de livraison motivé",
      },
      {
        src: "/images/projects/dokan/12-historique.jpeg",
        caption: "Historique des commandes livrées et retours / échecs",
      },
      {
        src: "/images/projects/dokan/13-horaires.jpeg",
        caption: "Suivi des horaires et planning de service du livreur",
      },
      {
        src: "/images/projects/dokan/14-profil.jpeg",
        caption: "Profil livreur & informations du véhicule",
      },
    ],
    accentGradient: "from-teal-950/60 via-ink to-emerald-900/30",
  },
  {
    id: "bi-tourisme-hotellerie",
    title: "Projet BI Hôtelier — Tourisme & Hôtellerie",
    subtitle: "Tableaux de bord décisionnels Power BI en constellation",
    categoryBadge: "Business Intelligence",
    categories: ["ia"],
    description:
      "Trois tableaux de bord décisionnels Power BI pour l'analyse des performances hôtelières (Exécutif, Réservations & Canaux, Expérience Client & Avis), construits sur un modèle dimensionnel en constellation.",
    longDescription:
      "Solution de Business Intelligence dédiée à l'analyse des performances d'un groupe hôtelier sur la période 2024–2025. Fondé sur un modèle dimensionnel en constellation (3 tables de faits : Réservations, Occupation mensuelle, Avis ; 4 dimensions : Chambre, Client, Date, Partenaire), le rapport Power BI permet aux décideurs de piloter le RevPAR, l'ADR, les taux d'occupation et d'annulation par canal de distribution ainsi que la satisfaction client multi-plateformes.",
    features: [
      "Modèle dimensionnel en constellation (Fact_Reservations, Fact_Occupation_Mensuelle, Fact_Avis & 4 dimensions)",
      "Tableau de bord exécutif : ADR, RevPAR, revenu hébergement (73,08M) par région, hôtel et type de chambre",
      "Analyse Réservations & Canaux : 115K réservations, taux d'annulation par canal et CA perdu",
      "Expérience Client, Fidélité & Avis : analyse de sentiment par thème, carte d'origine et plateformes d'avis",
      "Segments interactifs multi-critères (région, catégorie de canal, année, saison) et réinitialisation globale",
    ],
    stack: [
      "Power BI",
      "DAX",
      "Modèle en Constellation",
      "Business Intelligence",
      "Excel / CSV",
    ],
    gitUrl: "https://github.com/elabenkhedher/Tourisme-et-Hotellerie",
    previewUrl: null,
    image: "/images/projects/bi-hotelier/01-executif.jpg",
    gallery: [
      {
        src: "/images/projects/bi-hotelier/01-executif.jpg",
        caption: "Page 1 — Tableau de bord exécutif : ADR, RevPAR & performance hôtelière",
      },
      {
        src: "/images/projects/bi-hotelier/02-reservations-canaux.png",
        caption: "Page 2 — Réservations & Canaux : taux d'annulation, formules & partenaires",
      },
      {
        src: "/images/projects/bi-hotelier/03-experience-client.png",
        caption: "Page 3 — Expérience Client, Fidélité & Avis : sentiment & origine clients",
      },
    ],
    accentGradient: "from-indigo-950/60 via-ink to-blue-900/30",
  },
  {
    id: "plateforme-coranique",
    title: "Plateforme Pédagogique Coranique",
    subtitle: "Gestion multi-centres & suivi des séances",
    categoryBadge: "Projet Associatif",
    categories: ["web", "mobile"],
    description:
      "Solution web et mobile multi-centres pour une association : suivi des lectures et de la progression, planification d'agenda, gestion des présences et des séances, statistiques d'assiduité et messagerie intégrée.",
    longDescription:
      "Conçue pour moderniser la gestion quotidienne d'une association coranique multi-centres, cette solution full-stack combine une interface d'administration web performante et une application mobile réactive. Elle centralise la gestion des enseignants, des élèves et des classes, assure le suivi fin de l'avancement individuel dans les lectures et la mémorisation, et propose un agenda synchronisé avec calcul automatique des statistiques d'assiduité.",
    features: [
      "Architecture multi-centres avec gestion granulaire des rôles (Directeurs, Enseignants, Élèves)",
      "Suivi personnalisé de la progression des lectures et de la mémorisation",
      "Planification des séances, pointage des présences et alertes d'absences",
      "Tableau de bord avec indicateurs statistiques d'assiduité et progression globale",
      "Messagerie interne facilitant la communication entre encadrants et familles"
    ],
    stack: ["Django REST", "Python", "Next.js", "Flutter"],
    gitUrl: "https://github.com/elabenkhedher/Association_coranique-",
    previewUrl: null,
    image: "/images/projects/association-coranique.png",
    accentGradient: "from-emerald-950/60 via-ink to-emerald-900/30",
  },
  {
    id: "systeme-rh",
    title: "Système RH Intelligent",
    subtitle: "Analyse automatique de CV & gestion recrutement",
    categoryBadge: "Application Desktop JavaFX",
    categories: ["desktop"],
    description:
      "Application de bureau avec algorithme de scoring et d'analyse automatique de CV, détection des compétences clés, recommandation de profils, gestion complète des collaborateurs et tableau de bord décisionnel.",
    longDescription:
      "Logiciel desktop d'automatisation des processus de ressources humaines et de recrutement. Grâce à un moteur d'analyse sémantique et de scoring, l'application analyse les CV au format PDF, extrait les compétences requises et calcule un indice de compatibilité précis avec chaque offre d'emploi ouverte. Elle intègre également un module de gestion des dossiers employés et des indicateurs décisionnels sous JavaFX.",
    features: [
      "Extraction automatique de texte et parsing sémantique des CV en PDF",
      "Algorithme propriétaire de scoring de compatibilité compétences / offres",
      "Recommandation dynamique des meilleurs candidats pour chaque poste",
      "Gestion centralisée des employés, fiches de paie et congés",
      "Interface graphique JavaFX responsive avec visualisations graphiques"
    ],
    stack: ["Java", "JavaFX"],
    gitUrl: "https://github.com/elabenkhedher/Systeme_RH_Intelligent_JavaFX",
    previewUrl: null,
    image: "/images/projects/systeme-rh.png",
    accentGradient: "from-sky-950/60 via-ink to-indigo-900/30",
  },
  {
    id: "quizmaster",
    title: "QuizMaster",
    subtitle: "Plateforme interactive d'évaluation",
    categoryBadge: "Projet Web Dynamique",
    categories: ["web"],
    // TODO: Ela, n'hésite pas à ajuster la description et les fonctionnalités selon tes souhaits.
    description:
      "Plateforme web dynamique d'évaluation interactive proposant des séries de quiz par palier de difficulté (Débutant, Intermédiaire, Avancé) avec scoring en temps réel, progression par paliers et compte rendu détaillé.",
    longDescription:
      "QuizMaster est une application web interactive dédiée à l'apprentissage et à l'auto-évaluation technique (HTML, technologies web). Conçue avec une approche ergonomique et stimulante, elle guide l'utilisateur à travers des niveaux successifs, valide automatiquement les réponses avec feedback instantané, et conserve l'historique des résultats pour mesurer la progression.",
    features: [
      "Parcours d'évaluation progressif avec déblocage de niveaux (Débutant, Intermédiaire, Avancé)",
      "Moteur de quiz dynamique avec calcul de score instantané et affichage des corrections",
      "Espace apprenant personnalisé avec état des quiz (Disponible, Réussi, Verrouillé)",
      "Architecture dynamique PHP / MySQL avec session sécurisée et dashboard de suivi"
    ],
    stack: ["PHP"],
    gitUrl: "https://github.com/elabenkhedher/Quiz_Master",
    previewUrl: null,
    image: "/images/projects/quizmaster.png",
    accentGradient: "from-blue-950/60 via-ink to-cyan-900/30",
  },
  {
    id: "medicare-hub",
    title: "Medicare Hub",
    subtitle: "Gestion médicale multi-rôles & prescriptions",
    categoryBadge: "Plateforme Santé",
    categories: ["web"],
    description:
      "Application de gestion de cabinet médical avec portails dédiés pour médecins, secrétaires et patients : prise de rendez-vous, dossiers médicaux sécurisés et ordonnances numériques.",
    longDescription:
      "Système d'information hospitalier et de gestion de cabinet médical moderne. L'application offre une séparation stricte des privilèges avec des espaces sur mesure pour le personnel soignant, l'accueil et les patients. Elle dématérialise les ordonnances, sécurise les dossiers médicaux et optimise la prise de rendez-vous en ligne.",
    features: [
      "Portails personnalisés avec contrôle d'accès basé sur les rôles (RBAC)",
      "Gestion centralisée des rendez-vous et agendas des praticiens",
      "Génération et consultation sécurisée des ordonnances numériques",
      "Interface ultra-rapide développée avec Next.js et Tailwind CSS"
    ],
    stack: ["Next.js", "Django", "SQL", "TypeScript"],
    gitUrl: "https://github.com/elabenkhedher/MediCare_frontend",
    previewUrl: null,
    image: "/images/projects/project-01.png",
    accentGradient: "from-teal-950/60 via-ink to-emerald-900/30",
  },
  {
    id: "kbadhapay",
    title: "KbadhaPay",
    subtitle: "Recouvrement fiscal & télépaiement citoyen",
    categoryBadge: "Fintech Municipale",
    categories: ["web"],
    description:
      "Plateforme municipale de télépaiement et de recouvrement fiscal développée avec Symfony 7 pour simplifier les démarches citoyennes et le suivi administratif.",
    longDescription:
      "Plateforme moderne de gestion fiscale et de paiement en ligne pour les collectivités locales. KbadhaPay fluidifie les rentrées municipales, permet aux contribuables de consulter et régler leurs avis d'imposition en toute sécurité, et fournit aux agents territoriaux des outils d'audit et de conciliation comptable fiables.",
    features: [
      "Traitement sécurisé des transactions de paiement électronique municipal",
      "Module de notification et de relance automatique des contribuables",
      "Génération d'états financiers et de quittances numériques horodatées",
      "Développé avec la robustesse de Symfony 7 et une base SQL optimisée"
    ],
    stack: ["Symfony", "SQL", "Tailwind CSS"],
    gitUrl: "https://github.com/elabenkhedher/kbadhapay",
    previewUrl: null,
    image: "/images/projects/project-02.png",
    accentGradient: "from-purple-950/60 via-ink to-pink-900/30",
  },
  {
    id: "pomodoro-timer",
    title: "Pomodoro Timer",
    subtitle: "Gestionnaire de focus & sessions de travail",
    categoryBadge: "Productivité & Deep Work",
    categories: ["web"],
    description:
      "Minuteur Pomodoro épuré et gestionnaire de tâches conçu pour le travail en profondeur, avec notifications sonores et intervalles de concentration sur mesure.",
    longDescription:
      "Application de productivité épurée intégrant la méthode Pomodoro pour les développeurs et créatifs. Elle combine des minuteries d'intervalles personnalisables, des alertes discrètes et une to-do list connectée pour structurer les sessions de travail profond sans interruption.",
    features: [
      "Minuteur personnalisable (sessions de travail, pauses courtes et longues)",
      "Gestionnaire de tâches intégré avec priorisation et suivi d'achèvement",
      "Design minimaliste non intrusif pour maximiser la concentration",
      "Mode offline et sauvegarde des préférences dans le navigateur"
    ],
    stack: ["Next.js", "Tailwind CSS"],
    gitUrl: "https://github.com/elabenkhedher/timer/",
    previewUrl: null,
    image: "/images/projects/project-03.png",
    accentGradient: "from-rose-950/60 via-ink to-orange-900/30",
  },
  {
    id: "covoiset",
    title: "CovoISET",
    subtitle: "Covoiturage interurbain pour étudiants",
    categoryBadge: "Mobilité Universitaire",
    categories: ["web", "mobile"],
    description:
      "Plateforme collaborative de covoiturage pour la communauté universitaire reliant conducteurs et passagers avec réservation de trajets et suivi d'itinéraires en temps réel.",
    longDescription:
      "Solution collaborative de covoiturage conçue pour la communauté universitaire de l'ISET. Elle met en relation les étudiants et enseignants motorisés avec les usagers réguliers sur les trajets inter-villes, réduit l'empreinte carbone et allège les coûts de transport quotidien.",
    features: [
      "Publication de trajets, réservation de places et calcul de frais partagés",
      "Suivi des itinéraires et arrêts intermédiaires en temps réel",
      "Système d'évaluation et de profils certifiés pour garantir la sécurité",
      "Architecture Symfony associée à une base de données flexible MongoDB"
    ],
    stack: ["Symfony", "MongoDB", "Tailwind CSS"],
    gitUrl: "https://github.com/elabenkhedher/covo",
    previewUrl: null,
    image: "/images/projects/project-04.png",
    accentGradient: "from-amber-950/60 via-ink to-yellow-900/30",
  },
];
