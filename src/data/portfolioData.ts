// All editable portfolio content lives here.

export const profile = {
  name: "Chris Franco Dias",
  shortName: "CHRIS DIAS",
  location: "Goa, India",
  coords: "15.2993° N, 74.1240° E",
  timezone: "Asia/Kolkata",
  roles: ["FULL-STACK", "AI/ML", "CYBERSECURITY", "3D FABRICATION"],
  intro:
    "I build things that sense, think and ship — from real-time computer-vision systems on the edge to full-stack platforms, secure cloud infra and physical objects off the print bed.",
  email: "diaschrisfranco2012@gmail.com",
  github: "https://github.com/diaschrisfranco2012",
  linkedin: "https://www.linkedin.com/in/chris-franco-dias",
};

export const skills = [
  "Python", "React", "Flutter", "TypeScript", "PyTorch", "YOLO",
  "AWS", "Kali Linux", "Figma", "3D Printing", "Node.js", "Firebase",
];

export type Project = {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  year: string;
  stack: string[];
  highlights: string[];
  github?: string;
  live?: string;
  size: "lg" | "md" | "sm" | "wide";
};

export const projects: Project[] = [
  {
    id: "crowdsense",
    code: "P-01",
    title: "CrowdSense",
    tagline: "Real-time IoT stampede & fall detection",
    description:
      "An edge-AI safety system that watches crowds in real time, detects dangerous density surges and individual falls, and fires instant alerts to responders before a situation escalates.",
    role: "Lead Developer — Hardware, CV & App",
    year: "2025",
    stack: ["Raspberry Pi 5", "YOLO", "OpenCV", "TFLite", "Firebase", "Twilio", "Flutter"],
    highlights: [
      "On-device YOLO + OpenCV pipeline running on Raspberry Pi 5",
      "Fall & density-surge detection optimised with TFLite",
      "Firebase live sync with Twilio SMS/voice alerts",
      "Flutter dashboard for responders with live feeds",
    ],
    github: "https://github.com/diaschrisfranco2012",
    size: "lg",
  },
  {
    id: "hackwarz",
    code: "P-02",
    title: "HackWarz 2K26",
    tagline: "State-level 24-hour hackathon platform & brand",
    description:
      "The full digital and brand experience for a state-level 24-hour hackathon — registration platform, identity system, live event screens and on-ground tech operations.",
    role: "Co-Coordinator & Tech/Design Lead",
    year: "2026",
    stack: ["React", "TypeScript", "Firebase", "Figma", "Branding"],
    highlights: [
      "Designed the complete brand identity & motion language",
      "Built the registration & team management platform",
      "Led tech operations across the 24-hour event",
    ],
    github: "https://github.com/diaschrisfranco2012",
    size: "md",
  },
  {
    id: "anify",
    code: "P-03",
    title: "Anify",
    tagline: "Cross-platform animal classification app",
    description:
      "Point your camera at an animal and Anify identifies it on-device, then reads facts aloud — built for curious kids and accessibility.",
    role: "Solo Developer",
    year: "2024",
    stack: ["Flutter", "TensorFlow Lite", "TTS", "Dart"],
    highlights: [
      "Offline on-device image classification",
      "Text-to-speech facts for accessibility",
      "Single codebase for Android & iOS",
    ],
    github: "https://github.com/diaschrisfranco2012",
    size: "sm",
  },
  {
    id: "3dmind",
    code: "P-04",
    title: "The 3D Mind",
    tagline: "Custom 3D printing & CAD fabrication brand",
    description:
      "A fabrication studio turning ideas into physical parts — custom CAD modelling, rapid prototyping and small-batch 3D printing for makers and businesses.",
    role: "Founder — CAD & Fabrication",
    year: "2023 — Now",
    stack: ["Fusion 360", "Blender", "3D Printing", "Branding"],
    highlights: [
      "End-to-end CAD design for client prototypes",
      "FDM printing, finishing and small-batch production",
      "Brand, storefront and customer workflow",
    ],
    size: "sm",
  },
  {
    id: "lenovo-ai",
    code: "P-05",
    title: "Lenovo AI Assistant",
    tagline: "NLP chatbot with Botpress & Relay App",
    description:
      "A conversational assistant built during the Lenovo LEAP program, handling product queries with NLP flows and automated hand-offs.",
    role: "AI Scholar — Builder",
    year: "2025",
    stack: ["Botpress", "Relay App", "NLP", "Automation"],
    highlights: [
      "Intent-based NLP conversation flows",
      "Relay App automations for workflow hand-offs",
      "Designed for product support use-cases",
    ],
    size: "wide",
  },
];

export const milestones = [
  "HACKWARZ 2K26 — CO-COORDINATOR",
  "HACKVERSE 2026 — TECH LEAD",
  "LENOVO LEAP NEXTGEN SCHOLAR",
  "CROWDSENSE — EDGE AI SAFETY",
  "FULLSTACK CYBER & CLOUD SECURITY",
  "FOUNDER — THE 3D MIND",
  "SEO & WEB DEV — RANKUP GLOBAL",
];

export const timeline = [
  {
    org: "Networkers Home",
    role: "FullStack Cyber & Cloud Security with AI",
    period: "2025 — Present",
    detail:
      "Intensive program across offensive & defensive security, cloud architecture on AWS, and applying AI to threat detection. Hands-on with Kali Linux, network hardening and secure deployments.",
  },
  {
    org: "HackWarz 2026 & HackVerse 2026",
    role: "Co-Coordinator & Tech Lead",
    period: "2025 — 2026",
    detail:
      "Co-led two hackathons end to end: platform engineering, brand & design systems, judging logistics and live tech ops for hundreds of participants.",
  },
  {
    org: "Lenovo LEAP: NextGen Scholar Program",
    role: "AI Scholar",
    period: "2025",
    detail:
      "Selected scholar building applied AI projects, including an NLP assistant with Botpress and Relay App, with mentorship from Lenovo engineers.",
  },
  {
    org: "Rankup Global",
    role: "SEO & Web Dev Intern",
    period: "2024",
    detail:
      "Built and optimised client websites, ran technical SEO audits, improved Core Web Vitals and on-page rankings.",
  },
];

export const sections = [
  { id: "hero", code: "00", label: "Index" },
  { id: "playground", code: "01", label: "Skills" },
  { id: "work", code: "02", label: "Work" },
  { id: "experience", code: "03", label: "Experience" },
  { id: "contact", code: "04", label: "Contact" },
];
