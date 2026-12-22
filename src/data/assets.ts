import type { AssetItem } from "@/types/site";

export const SITE_ASSETS = {
  fullstackStudio: {
    id: "fullstack-studio",
    src: "/images/fullstack-engineering-studio.jpg",
    alt: "Full-stack software and cloud architecture modules",
    width: 1600,
    height: 900,
  },
  uiuxDesignSystems: {
    id: "uiux-design-systems",
    src: "/images/uiux-design-systems.jpg",
    alt: "Modular UI/UX design systems and interactive interface layers",
    width: 1600,
    height: 900,
  },
  techStudioTeam: {
    id: "tech-studio-team",
    src: "/images/tech-team-collaboration.jpg",
    alt: "Software engineers and UI/UX designers collaborating at studio table",
    width: 1600,
    height: 900,
  },
  heroAnalytics: {
    id: "hero-analytics",
    src: "/images/hero-panel-analytics.jpg",
    alt: "Applied data science and cloud analytics visualization",
    width: 900,
    height: 1440,
  },
  heroDna: {
    id: "hero-dna",
    src: "/images/hero-panel-dna.jpg",
    alt: "Structured neural network and algorithmic data architecture",
    width: 900,
    height: 1440,
  },
  clinicalPipeline: {
    id: "clinical-pipeline",
    src: "/images/clinical-data-pipeline.jpg",
    alt: "Distributed data pipeline and API architecture visualization",
    width: 1400,
    height: 840,
  },
  servicesBiostatistics: {
    id: "services-biostatistics",
    src: "/images/services-biostatistics.jpg",
    alt: "Enterprise analytics and cloud observability systems",
    width: 1200,
    height: 680,
  },
  careerStudioTeam: {
    id: "career-studio-team",
    src: "/images/tech-team-collaboration.jpg",
    alt: "BlackRock Tech product designers and full-stack developers",
    width: 1600,
    height: 900,
  },
  reelProtocolDesign: {
    id: "reel-protocol-design",
    src: "/images/reel-protocol-design.jpg",
    alt: "System architecture blueprints and modular engineering nodes",
    width: 1600,
    height: 900,
  },
  reelBiostatisticsWave: {
    id: "reel-biostatistics-wave",
    src: "/images/reel-biostatistics-wave.jpg",
    alt: "Machine learning wave contours and predictive analytics",
    width: 1600,
    height: 900,
  },
  reelCdiscMatrix: {
    id: "reel-cdisc-matrix",
    src: "/images/reel-cdisc-matrix.jpg",
    alt: "Structured cloud microservices and automated data matrix",
    width: 1600,
    height: 900,
  },
  reelGlobalRegulatory: {
    id: "reel-global-regulatory",
    src: "/images/reel-global-regulatory.jpg",
    alt: "Global software delivery and technology consulting hub",
    width: 1600,
    height: 900,
  },
  reelMedicalWriting: {
    id: "reel-medical-writing",
    src: "/images/reel-medical-writing.jpg",
    alt: "Translucent digital documentation and technical specification architecture",
    width: 1600,
    height: 900,
  },
  contactOfficeRoom: {
    id: "contact-office-room",
    src: "/images/contact-office-room.jpg",
    alt: "Modern technology and engineering conference room",
    width: 1600,
    height: 900,
  },
  partnerLabPreview: {
    id: "partner-lab-preview",
    src: "/images/lab-team-collaboration.jpg",
    alt: "BioClinPharm life sciences and clinical research collaboration",
    width: 1920,
    height: 820,
  },
} as const satisfies Record<string, AssetItem>;

export const SITE_VIDEOS = {
  studioShowcase: {
    src: "/videos/blackrock-showcase.mp4",
    poster: "/images/fullstack-engineering-studio.jpg",
    title: "BlackRock Tech — Full-Stack, UI/UX & Data Science Showcase",
  },
} as const;
