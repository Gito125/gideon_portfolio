export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  year: number;
  stack: string[];
  image: string;
  link?: string;
  github?: string;
  featured: boolean;
}

export const projects = [
  {
    id: "acadex",
    title: "Acadex",
    category: "School Management Platform",
    description:
      "An end-to-end system for admissions, fees, reporting, and daily school operations built for clarity and scale.",
    year: 2025,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "GSAP"],
    image: "/images/projects/acadex-project-image.png",
    link: "https://acadex-ed.vercel.app/",
    github: "https://github.com/Gito125/Acadex",
    featured: false,
  },
  {
    id: "restaurant-os",
    title: "Restaurant OS",
    category: "Restaurant Management System",
    description:
      "An offline-capable restaurant operating system for small and medium restaurants, covering POS, kitchen workflows, payments, inventory, expenses, reporting, receipts, staff roles, and sync recovery.",
    year: 2026,
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    image: "/images/projects/restaurant-os.png",
    link: "https://restaurant-os-ug.vercel.app/",
    github: "https://github.com/Gito125/restaurant_os",
    featured: false,
  },
  {
    id: "nextract",
    title: "Nextract",
    category: "Desktop Application",
    description:
      "A clean, local-first media extraction and archiving tool. Paste a link, preview the media, choose your quality, and download videos, audio, and playlists into an organized personal vault.",
    year: 2026,
    stack: ["Next.js", "TypeScript", "Tauri", "FastAPI", "Python", "SQLite", "yt-dlp"],
    image: "/images/projects/nextract.png",
    link: "https://github.com/Gito125/nex_tract",
    github: "https://github.com/Gito125/nex_tract/releases/tag/nextract-v1.14.0",
    featured: true,
  },
  {
    id: "utter",
    title: "UTTER",
    category: "Desktop Application",
    description:
      "A lightweight, 100% local-first Linux desktop voice-to-text app built for developers. Captures audio strictly in RAM via GStreamer, transcribes progressively on CPU using Silero VAD with Parakeet 0.6B or Whisper, and hands off clean text to coding agents or any app via GNOME Auto-Paste, tmux, or Wayland clipboard.",
    year: 2026,
    stack: [
      "Python",
      "GTK4",
      "libadwaita",
      "GStreamer",
      "sherpa-onnx",
      "faster-whisper",
      "Silero VAD",
    ],
    image: "/images/projects/utter.png",
    link: "https://github.com/Gito125/UTTER",
    github: "https://github.com/Gito125/UTTER",
    featured: true,
  },
  {
    id: "lore",
    title: "Lore",
    category: "Web Application",
    description:
      "A Wikipedia-powered discovery app built for the intellectually curious. Lore surfaces the best of Wikipedia's 6.8 million articles through a personalized algorithmic feed—think social media aesthetics meets deep knowledge. Dark editorial design, motion-rich UI, and a recommendation engine that learns what you find fascinating.",
    year: 2026,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js", "Framer Motion", "GSAP"],
    image: "/images/projects/lore.png",
    link: "https://lore-discover.vercel.app/",
    github: "https://github.com/Gito125/lore",
    featured: true,
  },
] satisfies Project[];
