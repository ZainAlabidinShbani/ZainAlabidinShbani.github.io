import { type SiteContent } from "@/types/i18n-types";
import { CV_URL, CV_FILE_NAME } from "@/constants/social-constants";
import { SKILL_CHIPS } from "@/constants/skills-constants";

export const EN: SiteContent = {
  locale: "en",
  hero: {
    role: "M.Sc. Student in Artificial Perception & Robotics",
    location: "Clermont-Ferrand, France",
    tagline: "Computer Vision, Trustworthy AI & Autonomous Robotics",
    availability: "Université Clermont Auvergne (EUPI)",
    relocation: "Clermont-Ferrand, France",
    flipWords: ["Computer Vision", "Trustworthy AI", "Robot Learning"],
  },
  stats: [
    {
      value: "39k+",
      label: "Fundus images processed",
    },
    {
      value: "91.3%",
      label: "Task success with SAC",
    },
    {
      value: "360°",
      label: "Dual-LiDAR mapping",
    },
    {
      value: "Top 15%",
      label: "IAAC worldwide",
    },
  ],
  journey: [
    {
      city: "Homs",
      country: "Syria",
      label: "NCD",
    },
    {
      city: "Latakia",
      country: "Syria",
      label: "Manara University",
    },
    {
      city: "Clermont-Ferrand",
      country: "France",
      label: "EUPI",
    },
    {
      city: "Karlsruhe",
      country: "Germany",
      label: "VDI Makeathon",
    },
  ],
  news: [
    [
      "Dec 2026",
      "Selected as 1 of 20 participants from France for the VDI Karlsruhe Makeathon at Karlsruhe University of Applied Sciences (HKA), Germany.",
    ],
    [
      "Sep 2026",
      "Started Master 2 in Artificial Perception and Robotics at Université Clermont Auvergne.",
    ],
    [
      "Jul 2026",
      "Completed a Machine Learning Engineer Internship at MozaicAI Solutions (EyeAI diabetic retinopathy screening project) and presented the prototype remotely at the International Business Bridge Conference.",
    ],
    [
      "Jun 2026",
      "Graduated with a B.Sc. in Robotics and Intelligent Systems Engineering from Manara University (Final Grade: Very Good).",
    ],
  ],
  awards: [
    [
      "Silver Honour — International Astronomy and Astrophysics Competition (IAAC) (Jun. 2023)",
      "Placed among the top 15% of participants worldwide.",
    ],
    [
      "Team Coach — Assistive Smart Cane (Future Science Challenge) (Dec. 2025)",
      "Mentored a student team in designing an AI-assisted smart cane to support visually impaired users.",
    ],
    [
      "Project Member — AgriSmart Bot (UN Digital Social Innovation Lab) (Oct. 2025)",
      "Developed an AI-based assistant providing weather, soil, and crop insights to support data-driven farming.",
    ],
    [
      "Final Round Participant — Syrian National Science Olympiad (Physics) (2019–2021)",
      "Participated in the national final for three consecutive years as part of the Syrian National Team (2019: ranked 11th nationwide; 2020: represented Latakia; 2021: top rank at NCD, qualified for national final).",
    ],
  ],
  projects: [
    {
      id: 1,
      title:
        "Robust Confidence Estimation for Landmark Detection from Heatmaps",
      category: "Master 2 Research Project",
      description:
        "Developing a confidence estimation framework for heatmap-based eye landmark detection.",
      subDescription: [
        "Designing reproducible evaluation pipelines and uncertainty quantification methods to assess localization reliability directly from predicted heatmaps.",
        "Benchmarking post-hoc calibration and confidence scoring approaches to improve robustness in downstream computer vision applications.",
      ],
      tags: ["Heatmaps", "Calibration"],
      accent: "from-aqua/40 to-royal/10",
      media: {
        type: "image",
        src: "/diagrams/1.svg",
        alt: "Schematic · Robust Confidence Estimation for Landmark Detection from Heatmaps",
      },
      status: "Ongoing",
    },
    {
      id: 2,
      title: "Dual-LiDAR SLAM & Indoor Accessibility Auditing",
      category: "VDI Makeathon · HKA, Karlsruhe, Germany",
      description:
        "Built a distributed ROS 2 Humble perception pipeline over rmw_zenoh_cpp on a dual-Livox-LiDAR robot (SEW Raphael).",
      subDescription: [
        "Fused front/rear 3D point clouds into 360° 2D occupancy maps.",
        "Automated corridor/barrier accessibility auditing on live maps with a real-time web telemetry dashboard.",
      ],
      tags: ["ROS 2", "Livox", "SLAM"],
      accent: "from-royal/40 to-aqua/10",
      media: {
        type: "image",
        src: "/diagrams/2.svg",
        alt: "Schematic · Dual-LiDAR SLAM & Indoor Accessibility Auditing",
      },
      team: "Selected Participant (1 of 20 from France)",
    },
    {
      id: 3,
      title: "Mobile Manipulator Simulation",
      category: "Bachelor’s Capstone & Semester Projects",
      description:
        "Designed a 4-DOF mobile manipulator and validated static and dynamic stability via Zero Moment Point (ZMP) analysis (safety factor > 1.5).",
      subDescription: [
        "Trained and benchmarked PPO and SAC agents with shaped rewards in CoppeliaSim, Python, and ROS 2 Humble, achieving a 91.3% task success rate with SAC.",
        "Built a YOLO-based object detection and localization pipeline comparing RGB-D and low-cost monocular vision.",
        "Simulated a 5-DOF KUKA youBot in MATLAB, CoppeliaSim, and ROS Noetic using trajectory planning and observer-based feedback control.",
      ],
      tags: ["PPO", "SAC", "YOLO"],
      accent: "from-royal/40 to-lavender/10",
      media: {
        type: "image",
        src: "/diagrams/3.svg",
        alt: "Schematic · Mobile Manipulator Simulation",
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
          label: "Capstone",
          href: "https://github.com/ZainAlabidinShbani/Mobile-Manipulator-Simulation-Academic-Project-Journey",
        },
      ],
    },
    {
      id: 4,
      title: "Deep Learning-Based Image Captioning (CNN-LSTM)",
      category: "Computer Vision & NLP",
      description:
        "Implemented a CNN-LSTM encoder-decoder pipeline with custom data generators and NLP preprocessing for image-to-text generation.",
      subDescription: [
        "Evaluated sequence generation quality on unseen datasets using BLEU-1 and BLEU-2 metrics.",
      ],
      tags: ["CNN", "LSTM", "BLEU"],
      accent: "from-lavender/40 to-aqua/10",
      media: {
        type: "image",
        src: "/diagrams/4.svg",
        alt: "Schematic · Deep Learning-Based Image Captioning (CNN-LSTM)",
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
      context: "Medical imaging",
      description:
        "Diabetic retinopathy grading and retinal vessel segmentation.",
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
      context: "Computer vision",
      description: "Pneumonia detection from chest radiographs.",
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
        "LiDAR navigation with artificial potential fields and occupancy grids.",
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
        "Arabic-language farming assistant for weather, soil and crop insights.",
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
      context: "Control",
      description: "Sliding mode control with a neural network state observer.",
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
      context: "Clinical risk",
      description:
        "Interpretable clinical risk scoring with optimized fuzzy systems.",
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
      title: "Computer Vision & Deep Learning",
      description:
        "Medical imaging, object detection, image-to-text generation, and visual perception pipelines.",
      keywords: ["YOLO", "CNN-LSTM"],
      icon: "M3 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 6.5l10 4.5M7 17.5l10-4.5M5 8v8",
      bullets: [
        "Trained EfficientNet-B4 and U-Net models for DR severity grading and vessel segmentation.",
        "Implemented a CNN-LSTM encoder-decoder pipeline with custom data generators and NLP preprocessing for image-to-text generation.",
      ],
      appliedIn: ["EyeAI"],
      details: {
        lead: "Medical imaging, object detection, image-to-text generation, and visual perception pipelines.",
        topics: [
          {
            category: "experience",
            title: "EyeAI",
            points: [
              "Trained EfficientNet-B4 and U-Net models for DR severity grading and vessel segmentation.",
              "Implemented a CNN-LSTM encoder-decoder pipeline with custom data generators and NLP preprocessing for image-to-text generation.",
            ],
          },
        ],
      },
    },
    {
      id: 2,
      title: "Trustworthy & Explainable AI",
      description:
        "Uncertainty quantification, confidence estimation, calibration and model interpretability with Grad-CAM.",
      keywords: ["Grad-CAM", "Heatmaps"],
      icon: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
      bullets: [
        "Integrated Grad-CAM saliency mapping to visualize retinal lesions for interpretable clinical outputs.",
        "Designing reproducible evaluation pipelines and uncertainty quantification methods to assess localization reliability directly from predicted heatmaps.",
        "Benchmarking post-hoc calibration and confidence scoring approaches to improve robustness in downstream computer vision applications.",
      ],
      appliedIn: ["EyeAI"],
      details: {
        lead: "Uncertainty quantification, confidence estimation, calibration and explainable AI.",
        topics: [
          {
            category: "current",
            title: "EyeAI",
            points: [
              "Integrated Grad-CAM saliency mapping to visualize retinal lesions for interpretable clinical outputs.",
              "Designing reproducible evaluation pipelines and uncertainty quantification methods to assess localization reliability directly from predicted heatmaps.",
              "Benchmarking post-hoc calibration and confidence scoring approaches to improve robustness in downstream computer vision applications.",
            ],
          },
        ],
      },
    },
    {
      id: 3,
      title: "Autonomous Mobile Manipulation",
      description: "Motion planning and control for real-world robotic tasks.",
      keywords: ["ROS 2", "ZMP"],
      icon: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4",
      bullets: [
        "Designed a 4-DOF mobile manipulator and validated static and dynamic stability via Zero Moment Point (ZMP) analysis (safety factor > 1.5).",
        "Built a YOLO-based object detection and localization pipeline comparing RGB-D and low-cost monocular vision.",
      ],
      appliedIn: ["KUKA youBot"],
      details: {
        lead: "Motion planning and control for real-world robotic tasks.",
        topics: [
          {
            category: "experience",
            title: "KUKA youBot",
            points: [
              "Designed a 4-DOF mobile manipulator and validated static and dynamic stability via Zero Moment Point (ZMP) analysis (safety factor > 1.5).",
              "Built a YOLO-based object detection and localization pipeline comparing RGB-D and low-cost monocular vision.",
            ],
          },
        ],
      },
    },
    {
      id: 4,
      title: "Physics-Based Simulation",
      description:
        "Training and evaluating reinforcement learning agents in robotic simulation.",
      keywords: ["Gazebo", "CoppeliaSim"],
      icon: "M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5",
      bullets: [
        "Trained and benchmarked PPO and SAC agents with shaped rewards in CoppeliaSim, Python, and ROS 2 Humble, achieving a 91.3% task success rate with SAC.",
        "Simulated a 5-DOF KUKA youBot in MATLAB, CoppeliaSim, and ROS Noetic using trajectory planning and observer-based feedback control.",
      ],
      appliedIn: ["PPO & SAC"],
      details: {
        lead: "Training and evaluating reinforcement learning agents in robotic simulation.",
        topics: [
          {
            category: "experience",
            title: "PPO & SAC",
            points: [
              "Trained and benchmarked PPO and SAC agents with shaped rewards in CoppeliaSim, Python, and ROS 2 Humble, achieving a 91.3% task success rate with SAC.",
              "Simulated a 5-DOF KUKA youBot in MATLAB, CoppeliaSim, and ROS Noetic using trajectory planning and observer-based feedback control.",
            ],
          },
        ],
      },
    },
  ],
  experiences: [
    {
      title: "Machine Learning Engineer Internship",
      job: "MozaicAI Solutions · Remote, Germany",
      date: "Mar. 2026 – Jul. 2026",
      contents: [
        "EyeAI Project · Diabetic retinopathy screening",
        "Trained EfficientNet-B4 and U-Net models for DR severity grading and vessel segmentation.",
        "Engineered a modular vision pipeline with CLAHE enhancement across 39k+ fundus images.",
        "Integrated Grad-CAM saliency mapping to visualize retinal lesions for interpretable clinical outputs.",
        "Presented the EyeAI prototype at the International Business Bridge Conference with a 3-member team.",
      ],
      url: "https://github.com/ZainAlabidinShbani/DRP_Segmentation",
    },
    {
      title: "Robotics Trainer & Team Mentor",
      job: "NCD · Hybrid, Syria",
      date: "Dec. 2025 – Mar. 2026",
      contents: [
        "Assistive Smart Cane Project (Future Science Challenge)",
        "Mentored a team of 11th-grade students from concept design to a working prototype of an AI-assisted smart cane for visually impaired users.",
        "Guided the integration of Arduino-based sensors with computer vision models (YOLO and CLIP) for real-time obstacle detection, alerts, and audio scene descriptions.",
      ],
    },
  ],
  education: [
    {
      title:
        "Master 2 (M.Sc.) in Automation and Robotics (Artificial Perception and Robotics)",
      job: "Clermont Auvergne University (EUPI) — Clermont-Ferrand, France",
      date: "Sep. 2026 – Present",
      contents: [
        "Coursework: Artificial Perception, Computer Vision, Autonomous Robotics, Advanced Control, Deep Learning, ROS 2.",
      ],
    },
    {
      title: "B.Sc. in Robotics and Intelligent Systems Engineering",
      job: "Manara University — Latakia, Syria",
      date: "Oct. 2021 – Jun. 2026",
      contents: ["Final Grade: Very Good"],
    },
    {
      title: "Secondary Education Certificate, Final Grade: Very Good",
      job: "National Center for the Distinguished (NCD) — Homs, Syria",
      date: "Sep. 2018 – Jul. 2021",
      contents: [
        "Selective admission with 75 students or fewer accepted annually after passing three highly competitive nationwide examinations.",
      ],
    },
  ],
  skillGroups: [
    {
      title: "AI & Computer Vision",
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
      title: "Robotics & Control Systems",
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
      title: "Programming & Tools",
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
      title: "CAD & Engineering Design",
      items: ["SolidWorks", "CATIA V5", "Simulink", "Proteus"],
    },
    {
      title: "Courses & Certificates",
      items: [
        "IBM Machine Learning Courses: Classification, Regression & Exploratory Data Analysis",
        "Modern Robotics: Foundations of Robot Motion (Northwestern University)",
      ],
    },
  ],
  languages: [
    {
      name: "Arabic",
      level: "Native",
    },
    {
      name: "English",
      level: "Upper-Intermediate (B2) | English as Medium of Instruction (MOI)",
    },
    {
      name: "French",
      level: "Elementary / Basic User (A2)",
    },
  ],
  skillChips: SKILL_CHIPS,
  cv: { url: CV_URL, fileName: CV_FILE_NAME },
  ui: {
    nav: [
      { label: "About", href: "#about" },
      { label: "Focus", href: "#focus" },
      { label: "Projects", href: "#work" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
    toggleMenu: "Toggle menu",
    switchLanguage: "Lire en français",
    downloadCv: "View Resume",
    viewProjects: "View Projects",
    seeProjects: "See projects",
    scroll: "Scroll",
    scrollDown: "Scroll down",
    robotThanks: "Thanks for the visit!",
    loading: "Loading",
    loaderTagline: "Computer Vision, Trustworthy AI & Autonomous Robotics",
    about: {
      eyebrow: "About",
      title: {
        lead: "How robots",
        accent: "see and move.",
      },
      whoIAm: "Who I Am",
      portraitAlt: "Zain Alabidin Shbani",
      bio: [
        "Master 2 student in **Artificial Perception and Robotics** with hands-on experience in computer vision, deep learning, reinforcement learning, and physics-based robotic simulation (ROS 2, Gazebo, CoppeliaSim).",
        "Proven background in autonomous mobile manipulation, explainable medical imaging, and uncertainty-aware perception pipelines.",
        "Focused on research and development in AI-driven robotics, autonomous systems, and computer vision.",
      ],
      toolkit: "Toolkit",
    },
    focus: {
      eyebrow: "Research interests",
      title: { accent: "AI", lead: "at the core of robotics" },
      intro: "How reliable are the predictions that guide a robot’s next move?",
      appliedIn: "Applied in",
      categories: {
        experience: "Hands-on experience",
        knowledge: "Technical knowledge",
        current: "Current work",
        research: "Research interests & future directions",
      },
      explore: "Explore",
      close: "Close",
      secret: {
        eyebrow: "Research question",
        title: "Where is the uncertainty?",
        text: "Designing reproducible evaluation pipelines and uncertainty quantification methods to assess localization reliability directly from predicted heatmaps.",
        traits: ["Heatmaps", "Calibration"],
        reveal: "Reveal",
      },
    },
    projects: {
      eyebrow: "Selected projects",
      title: {
        lead: "Research and engineering work,",
        accent: "in simulation and on real robots.",
      },
      hint: ["Scroll", "Pinned"],
      readCaseStudy: "Read case study",
      caseStudy: "Case study",
      more: "More academic projects",
      badgeSimulation: "Simulation",
      badgeRealRobot: "Real robot",
      badgeVideo: "Video",
      badgeResult: "Diagram",
      whatIDid: "What I did",
      subProject: "Sub-project",
      moreMedia: "More media",
      credits: "Credits:",
      close: "Close",
      enlarge: "View full size",
    },
    experience: {
      eyebrow: "Experience",
      title: {
        lead: "Machine learning",
        accent: "and robotics mentoring.",
      },
    },
    education: {
      eyebrow: "Education",
      title: {
        lead: "From Syria",
        accent: "to France.",
      },
    },
    skills: {
      eyebrow: "Skills & tools",
      title: { lead: "The toolkit behind", accent: "the projects." },
      languages: "Languages",
    },
    contact: {
      eyebrow: "Contact",
      title: {
        lead: "Let’s talk",
        accent: "about robotics.",
      },
      intro:
        "Contact me about research in computer vision, trustworthy AI and autonomous systems.",
      email: "Email",
      basedIn: "Based in",
      cvEyebrow: "Curriculum vitae",
      cvTitle: "Education and projects.",
      cvText: "My CV in English (PDF).",
      facts: [
        {
          label: "Institution",
          value: "Université Clermont Auvergne (EUPI)",
        },
        {
          label: "Languages",
          value: "Arabic, English, French",
        },
      ],
      sendEmail: "Send an email",
    },
    footer: {
      reachMe: "Reach me at",
    },
  },
};
export const STATUS_LABELS = {
  en: { Completed: "Completed", Ongoing: "Ongoing" },
  fr: { Completed: "Terminé", Ongoing: "En cours" },
} as const;
