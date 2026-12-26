import { type SiteContent } from "@/types/i18n-types";
import { CV_URL, CV_FILE_NAME } from "@/constants/social-constants";
import { SKILL_CHIPS } from "@/constants/skills-constants";

export const FR: SiteContent = {
  locale: "fr",
  hero: {
    role: "Étudiant en master 2 de perception artificielle et robotique",
    location: "Clermont-Ferrand, France",
    tagline: "Vision par ordinateur, IA de confiance et robotique autonome",
    availability: "Université Clermont Auvergne (EUPI)",
    relocation: "Clermont-Ferrand, France",
    flipWords: ["Vision artificielle", "IA de confiance", "Robotique"],
  },
  stats: [
    {
      value: "39k+",
      label: "Images du fond d’œil traitées",
    },
    {
      value: "91.3%",
      label: "Réussite avec SAC",
    },
    {
      value: "360°",
      label: "Cartographie à deux LiDAR",
    },
    {
      value: "Top 15%",
      label: "IAAC dans le monde",
    },
  ],
  journey: [
    {
      city: "Homs",
      country: "Syrie",
      label: "NCD",
    },
    {
      city: "Lattaquié",
      country: "Syrie",
      label: "Université Manara",
    },
    {
      city: "Clermont-Ferrand",
      country: "France",
      label: "EUPI",
    },
    {
      city: "Karlsruhe",
      country: "Allemagne",
      label: "VDI Makeathon",
    },
  ],
  news: [
    [
      "Déc. 2026",
      "Sélectionné parmi les 20 participants venus de France pour le Makeathon VDI à la Hochschule Karlsruhe (HKA), en Allemagne.",
    ],
    [
      "Sept. 2026",
      "Début du master 2 en perception artificielle et robotique à l’Université Clermont Auvergne.",
    ],
    [
      "Juil. 2026",
      "Fin du stage chez MozaicAI Solutions et présentation à distance du prototype de dépistage EyeAI à l’International Business Bridge Conference.",
    ],
    [
      "Juin 2026",
      "Diplôme en robotique et systèmes intelligents à l’Université Manara, mention très bien.",
    ],
  ],
  awards: [
    [
      "Distinction d’argent — IAAC (juin 2023)",
      "Classé parmi les 15 % les mieux placés au concours international d’astronomie et d’astrophysique.",
    ],
    [
      "Encadrant — Future Science Challenge (déc. 2025)",
      "Encadrement d’une équipe pour la conception d’une canne intelligente destinée aux personnes malvoyantes.",
    ],
    [
      "Membre du projet AgriSmart Bot (oct. 2025)",
      "Création d’un assistant agricole sur la météo, les sols et les cultures au UN Digital Social Innovation Lab.",
    ],
    [
      "Finaliste — Olympiades nationales syriennes de physique (2019–2021)",
      "Trois finales avec l’équipe nationale. 11e en 2019, représentant de Lattaquié en 2020 et premier au NCD en 2021.",
    ],
  ],
  projects: [
    {
      id: 1,
      title:
        "Estimation robuste de la confiance pour la détection de points de repère",
      category: "Projet de recherche de master 2",
      description:
        "Estimation de la confiance associée aux repères oculaires détectés sur les cartes de chaleur.",
      subDescription: [
        "Conception d’une évaluation reproductible de la fiabilité des positions à partir des cartes prédites.",
        "Comparaison des méthodes de calibration a posteriori et de calcul des scores de confiance.",
      ],
      tags: ["Heatmaps", "Calibration"],
      accent: "from-aqua/40 to-royal/10",
      media: {
        type: "image",
        src: "/diagrams/1.svg",
        alt: "Schéma · Estimation robuste de la confiance pour la détection de points de repère",
      },
      status: "Ongoing",
    },
    {
      id: 2,
      title: "SLAM à deux LiDAR et audit d’accessibilité intérieure",
      category: "Makeathon VDI · HKA, Karlsruhe, Allemagne",
      description:
        "Développement d’une chaîne distribuée ROS 2 Humble avec rmw_zenoh_cpp et deux LiDAR Livox sur le robot SEW Raphael.",
      subDescription: [
        "Fusion des nuages de points 3D avant et arrière en cartes d’occupation 2D à 360°.",
        "Audit automatique des couloirs et obstacles sur les cartes avec tableau de bord web en temps réel.",
      ],
      tags: ["ROS 2", "Livox", "SLAM"],
      accent: "from-royal/40 to-aqua/10",
      media: {
        type: "image",
        src: "/diagrams/2.svg",
        alt: "Schéma · SLAM à deux LiDAR et audit d’accessibilité intérieure",
      },
      team: "Sélectionné parmi 20 participants de France",
    },
    {
      id: 3,
      title: "Simulation d’un manipulateur mobile",
      category: "Projets de semestre et de fin de licence",
      description:
        "Conception d’un manipulateur mobile à quatre degrés de liberté et validation de la stabilité statique et dynamique par analyse ZMP (facteur de sécurité > 1,5).",
      subDescription: [
        "Comparaison de PPO et SAC avec récompenses façonnées sous CoppeliaSim, Python et ROS 2 Humble. SAC atteint 91,3 % de réussite.",
        "Détection et localisation avec YOLO, comparaison entre RGB-D et caméra monoculaire économique.",
        "Simulation du KUKA youBot à cinq degrés de liberté sous MATLAB, CoppeliaSim et ROS Noetic avec planification et commande par observateur.",
      ],
      tags: ["PPO", "SAC", "YOLO"],
      accent: "from-royal/40 to-lavender/10",
      media: {
        type: "image",
        src: "/diagrams/3.svg",
        alt: "Schéma · Simulation d’un manipulateur mobile",
      },
      links: [
        {
          label: "ROS 2",
          href: "https://github.com/ZainAlabidinShbani/mobile_manipulator_ws",
        },
        {
          label: "youBot",
          href: "https://github.com/ZainAlabidinShbani/youbot-mobile-manipulator-simulation",
        },
        {
          label: "Projet",
          href: "https://github.com/ZainAlabidinShbani/Mobile-Manipulator-Simulation-Academic-Project-Journey",
        },
      ],
    },
    {
      id: 4,
      title: "Génération de légendes d’images (CNN-LSTM)",
      category: "Vision et traitement du langage",
      description:
        "Développement d’un encodeur-décodeur CNN-LSTM avec générateurs de données et prétraitement linguistique.",
      subDescription: [
        "Évaluation des légendes sur des images inédites avec BLEU-1 et BLEU-2.",
      ],
      tags: ["CNN", "LSTM", "BLEU"],
      accent: "from-lavender/40 to-aqua/10",
      media: {
        type: "image",
        src: "/diagrams/4.svg",
        alt: "Schéma · Génération de légendes d’images (CNN-LSTM)",
      },
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ZainAlabidinShbani/image-captioning-ai",
        },
      ],
    },
  ],
  otherProjects: [
    {
      title: "EyeAI",
      context: "Imagerie médicale",
      description:
        "Classification de la rétinopathie diabétique et segmentation des vaisseaux.",
      tags: ["U-Net"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ZainAlabidinShbani/DRP_Segmentation",
        },
      ],
    },
    {
      title: "Chest X-ray",
      context: "Vision",
      description: "Détection de pneumonies sur des radiographies thoraciques.",
      tags: ["Deep Learning"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ZainAlabidinShbani/ml-ai-projects",
        },
      ],
    },
    {
      title: "Autonav",
      context: "Navigation",
      description:
        "Navigation LiDAR par champs de potentiel artificiels et grilles d’occupation.",
      tags: ["ROS"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ZainAlabidinShbani/autonav_pkg",
        },
      ],
    },
    {
      title: "AgriSmart Bot",
      context: "Agriculture",
      description:
        "Assistant agricole en arabe sur la météo, les sols et les cultures.",
      tags: ["Telegram"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ZainAlabidinShbani/AgriSmartBot",
        },
      ],
    },
    {
      title: "Quadrotor UAV",
      context: "Commande",
      description: "Commande par mode glissant avec observateur neuronal.",
      tags: ["SMC"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ZainAlabidinShbani/quadrotor-uav-control",
        },
      ],
    },
    {
      title: "ParetoFuzzy",
      context: "Risque clinique",
      description:
        "Estimation du risque clinique par systèmes flous optimisés.",
      tags: ["NSGA-II"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ZainAlabidinShbani/ParetoFuzzy-ClinicalRisk",
        },
      ],
    },
  ],
  focusAreas: [
    {
      id: 1,
      title: "Vision et apprentissage profond",
      description:
        "Imagerie médicale, détection, légendage et perception visuelle.",
      keywords: ["YOLO", "CNN-LSTM"],
      icon: "M3 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 6.5l10 4.5M7 17.5l10-4.5M5 8v8",
      bullets: [
        "Entraînement d’EfficientNet-B4 pour classer la sévérité et de U-Net pour segmenter les vaisseaux.",
        "Développement d’un encodeur-décodeur CNN-LSTM avec générateurs de données et prétraitement linguistique.",
      ],
      appliedIn: ["EyeAI"],
      details: {
        lead: "Imagerie médicale, détection, légendage et perception visuelle.",
        topics: [
          {
            category: "experience",
            title: "EyeAI",
            points: [
              "Entraînement d’EfficientNet-B4 pour classer la sévérité et de U-Net pour segmenter les vaisseaux.",
              "Développement d’un encodeur-décodeur CNN-LSTM avec générateurs de données et prétraitement linguistique.",
            ],
          },
        ],
      },
    },
    {
      id: 2,
      title: "IA de confiance",
      description:
        "Quantification des incertitudes, confiance, calibration et explicabilité.",
      keywords: ["Grad-CAM", "Heatmaps"],
      icon: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
      bullets: [
        "Visualisation des lésions rétiniennes avec Grad-CAM.",
        "Conception d’une évaluation reproductible de la fiabilité des positions à partir des cartes prédites.",
        "Comparaison des méthodes de calibration a posteriori et de calcul des scores de confiance.",
      ],
      appliedIn: ["EyeAI"],
      details: {
        lead: "Quantification des incertitudes, confiance, calibration et explicabilité.",
        topics: [
          {
            category: "current",
            title: "EyeAI",
            points: [
              "Visualisation des lésions rétiniennes avec Grad-CAM.",
              "Conception d’une évaluation reproductible de la fiabilité des positions à partir des cartes prédites.",
              "Comparaison des méthodes de calibration a posteriori et de calcul des scores de confiance.",
            ],
          },
        ],
      },
    },
    {
      id: 3,
      title: "Manipulation mobile autonome",
      description:
        "Planification de trajectoires et commande en conditions réelles.",
      keywords: ["ROS 2", "ZMP"],
      icon: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4",
      bullets: [
        "Conception d’un manipulateur mobile à quatre degrés de liberté et validation de la stabilité statique et dynamique par analyse ZMP (facteur de sécurité > 1,5).",
        "Détection et localisation avec YOLO, comparaison entre RGB-D et caméra monoculaire économique.",
      ],
      appliedIn: ["KUKA youBot"],
      details: {
        lead: "Planification de trajectoires et commande en conditions réelles.",
        topics: [
          {
            category: "experience",
            title: "KUKA youBot",
            points: [
              "Conception d’un manipulateur mobile à quatre degrés de liberté et validation de la stabilité statique et dynamique par analyse ZMP (facteur de sécurité > 1,5).",
              "Détection et localisation avec YOLO, comparaison entre RGB-D et caméra monoculaire économique.",
            ],
          },
        ],
      },
    },
    {
      id: 4,
      title: "Simulation physique",
      description:
        "Entraînement et évaluation par apprentissage par renforcement.",
      keywords: ["Gazebo", "CoppeliaSim"],
      icon: "M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5",
      bullets: [
        "Comparaison de PPO et SAC avec récompenses façonnées sous CoppeliaSim, Python et ROS 2 Humble. SAC atteint 91,3 % de réussite.",
        "Simulation du KUKA youBot à cinq degrés de liberté sous MATLAB, CoppeliaSim et ROS Noetic avec planification et commande par observateur.",
      ],
      appliedIn: ["PPO & SAC"],
      details: {
        lead: "Entraînement et évaluation par apprentissage par renforcement.",
        topics: [
          {
            category: "experience",
            title: "PPO & SAC",
            points: [
              "Comparaison de PPO et SAC avec récompenses façonnées sous CoppeliaSim, Python et ROS 2 Humble. SAC atteint 91,3 % de réussite.",
              "Simulation du KUKA youBot à cinq degrés de liberté sous MATLAB, CoppeliaSim et ROS Noetic avec planification et commande par observateur.",
            ],
          },
        ],
      },
    },
  ],
  experiences: [
    {
      title: "Stage en apprentissage automatique",
      job: "MozaicAI Solutions · À distance, Allemagne",
      date: "Mars – juillet 2026",
      contents: [
        "EyeAI · Dépistage de la rétinopathie diabétique",
        "Entraînement d’EfficientNet-B4 pour classer la sévérité et de U-Net pour segmenter les vaisseaux.",
        "Traitement de plus de 39 000 images du fond d’œil avec rehaussement du contraste par CLAHE.",
        "Visualisation des lésions rétiniennes avec Grad-CAM.",
        "Présentation du prototype en équipe de trois à l’International Business Bridge Conference.",
      ],
      url: "https://github.com/ZainAlabidinShbani/DRP_Segmentation",
    },
    {
      title: "Formateur en robotique et mentor",
      job: "NCD · Hybride, Syrie",
      date: "Déc. 2025 – mars 2026",
      contents: [
        "Canne intelligente · Future Science Challenge",
        "Accompagnement de lycéens de première de la conception au prototype fonctionnel pour les personnes malvoyantes.",
        "Intégration des capteurs Arduino avec YOLO et CLIP pour détecter les obstacles en temps réel, émettre des alertes et décrire la scène à voix haute.",
      ],
    },
  ],
  education: [
    {
      title: "Master 2 en automatique et robotique",
      job: "Université Clermont Auvergne (EUPI) · Clermont-Ferrand, France",
      date: "Sept. 2026 – présent",
      contents: [
        "Parcours perception artificielle et robotique. Vision par ordinateur, robotique autonome, commande avancée, apprentissage profond et ROS 2.",
      ],
    },
    {
      title: "Diplôme en robotique et systèmes intelligents",
      job: "Université Manara · Lattaquié, Syrie",
      date: "Oct. 2021 – juin 2026",
      contents: ["Mention très bien."],
    },
    {
      title: "Certificat de fin d’études secondaires",
      job: "National Center for the Distinguished (NCD) · Homs, Syrie",
      date: "Sept. 2018 – juil. 2021",
      contents: [
        "Mention très bien. Admission de 75 élèves au maximum par an après trois examens nationaux sélectifs.",
      ],
    },
  ],
  skillGroups: [
    {
      title: "IA et vision",
      items: [
        "PyTorch",
        "OpenCV",
        "YOLO",
        "Scikit-learn",
        "NumPy",
        "Deep Learning",
        "Machine Learning",
        "Computer Vision",
        "Reinforcement Learning",
        "Explainable AI (Grad-CAM)",
      ],
    },
    {
      title: "Robotique et commande",
      items: [
        "ROS / ROS 2",
        "Gazebo",
        "CoppeliaSim",
        "RViz",
        "Kinematics & Dynamics",
        "PID / LQR / Fuzzy Control",
        "Microcontrollers (Arduino, Raspberry Pi)",
      ],
    },
    {
      title: "Programmation et outils",
      items: [
        "Python",
        "C++",
        "MATLAB",
        "Git/GitHub",
        "Linux",
        "Object-Oriented Programming (OOP)",
        "Data Structures",
        "LaTeX",
        "Docker",
      ],
    },
    {
      title: "CAO et conception",
      items: ["SolidWorks", "CATIA V5", "Simulink", "Proteus"],
    },
    {
      title: "Cours et certificats",
      items: [
        "IBM Machine Learning · Classification, régression et analyse exploratoire",
        "Modern Robotics · Fondements du mouvement des robots (Northwestern University)",
      ],
    },
  ],
  languages: [
    {
      name: "Arabe",
      level: "Langue maternelle",
    },
    {
      name: "Anglais",
      level: "Intermédiaire supérieur (B2) · Langue d’enseignement",
    },
    {
      name: "Français",
      level: "Élémentaire (A2)",
    },
  ],
  skillChips: SKILL_CHIPS,
  cv: { url: CV_URL, fileName: CV_FILE_NAME },
  ui: {
    nav: [
      { label: "À propos", href: "#about" },
      { label: "Domaines", href: "#focus" },
      { label: "Projets", href: "#work" },
      { label: "Expérience", href: "#experience" },
      { label: "Compétences", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
    toggleMenu: "Ouvrir ou fermer le menu",
    switchLanguage: "Read in English",
    downloadCv: "Voir le CV",
    viewProjects: "Voir les projets",
    seeProjects: "Voir les projets",
    scroll: "Défiler",
    scrollDown: "Défiler vers le bas",
    robotThanks: "Merci de votre visite !",
    loading: "Chargement",
    loaderTagline:
      "Vision par ordinateur, IA de confiance et robotique autonome",
    about: {
      eyebrow: "À propos",
      title: {
        lead: "Comment les robots",
        accent: "voient et se déplacent.",
      },
      whoIAm: "Mon profil",
      portraitAlt: "Zain Alabidin Shbani",
      bio: [
        "Étudiant en **master 2 de perception artificielle et robotique**, je travaille sur la vision par ordinateur, l’apprentissage profond, l’apprentissage par renforcement et la simulation physique de robots avec ROS 2, Gazebo et CoppeliaSim.",
        "Mes projets portent sur la manipulation mobile autonome, l’imagerie médicale explicable et la prise en compte de l’incertitude en perception.",
        "Je me consacre à la recherche et au développement en robotique, en systèmes autonomes et en vision par ordinateur.",
      ],
      toolkit: "Outils",
    },
    focus: {
      eyebrow: "Axes de recherche",
      title: { accent: "L'IA", lead: "au cœur de la robotique" },
      intro:
        "Quelle confiance accorder aux prédictions qui guident les mouvements d’un robot ?",
      appliedIn: "Appliqué dans",
      categories: {
        experience: "Expérience pratique",
        knowledge: "Connaissances techniques",
        current: "Travaux en cours",
        research: "Intérêts de recherche et perspectives",
      },
      explore: "Explorer",
      close: "Fermer",
      secret: {
        eyebrow: "Question de recherche",
        title: "Où se trouve l’incertitude ?",
        text: "Conception d’une évaluation reproductible de la fiabilité des positions à partir des cartes prédites.",
        traits: ["Heatmaps", "Calibration"],
        reveal: "Révéler",
      },
    },
    projects: {
      eyebrow: "Projets sélectionnés",
      title: {
        lead: "Travaux de recherche et d'ingénierie,",
        accent: "en simulation et sur robots réels.",
      },
      hint: ["Défiler", "Épinglé"],
      readCaseStudy: "Lire l'étude de cas",
      caseStudy: "Étude de cas",
      more: "Autres projets académiques",
      badgeSimulation: "Simulation",
      badgeRealRobot: "Robot réel",
      badgeVideo: "Vidéo",
      badgeResult: "Schéma",
      whatIDid: "Ce que j'ai fait",
      subProject: "Sous-projet",
      moreMedia: "Autres médias",
      credits: "Crédits :",
      close: "Fermer",
      enlarge: "Agrandir l'image",
    },
    experience: {
      eyebrow: "Expérience",
      title: {
        lead: "Apprentissage automatique",
        accent: "et encadrement en robotique.",
      },
    },
    education: {
      eyebrow: "Formation",
      title: {
        lead: "De la Syrie",
        accent: "à la France.",
      },
    },
    skills: {
      eyebrow: "Compétences et outils",
      title: { lead: "Les outils derrière", accent: "les projets." },
      languages: "Langues",
    },
    contact: {
      eyebrow: "Contact",
      title: {
        lead: "Parlons de",
        accent: "robotique.",
      },
      intro:
        "Écrivez-moi au sujet de la vision, de l’IA de confiance et des systèmes autonomes.",
      email: "Email",
      basedIn: "Ville",
      cvEyebrow: "Curriculum vitae",
      cvTitle: "Formation et projets.",
      cvText: "Mon CV en anglais (PDF).",
      facts: [
        {
          label: "Université",
          value: "Université Clermont Auvergne (EUPI)",
        },
        {
          label: "Langues",
          value: "Arabe, anglais, français",
        },
      ],
      sendEmail: "Envoyer un e-mail",
    },
    footer: {
      reachMe: "Écrivez-moi à",
    },
  },
};
