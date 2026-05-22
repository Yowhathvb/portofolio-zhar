"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { FaWhatsapp, FaGithub, FaEnvelope, FaInstagram, FaLinkedin } from "react-icons/fa";
import { useState } from "react";

const GitHubCalendar = dynamic(
  () => {
    // @ts-ignore - module exists, dynamic import
    return import("react-github-calendar").then(
      (mod: any) => mod.GitHubCalendar
    );
  },
  {
    ssr: false,
  }
) as any;

const githubTheme = {
  dark: ["#0e1117", "#0f3932", "#0d6849", "#08a455", "#10c96b"],
};

const translations = {
  id: {
    nav: {
      language: "Bahasa",
    },
    hero: {
      role: "Developer Fullstack",
      name: "Zharfan Bashofi",
      lastname: "Adi Wantoro",
      description:
        "Saya membangun aplikasi web yang elegan, scalable, dan modern dengan frontend yang bersih dan sistem backend yang powerful.",
      stats: {
        projects: "Proyek Selesai",
        frameworks: "JavaScript",
        frameworks2: "TypeScript",
      },
      skills: "Keahlian",
    },
    projects: {
      label: "Pekerjaan Unggulan",
      title: "Proyek Terpilih",
    },
    certificates: {
      label: "Pencapaian",
      title: "Sertifikat & Penghargaan",
    },
    github: {
      label: "Aktivitas GitHub",
      title: "Kontribusi",
    },
    contact: {
      label: "Kontak",
      title: "Mari Bekerja Sama",
      description:
        "Punya proyek dalam pikiran? Silakan hubungi saya. Saya selalu tertarik mendengar tentang peluang dan kolaborasi baru.",
      button: "Chat di WhatsApp",
    },
  },
  en: {
    nav: {
      language: "Language",
    },
    hero: {
      role: "Fullstack Developer",
      name: "Zharfan Bashofi",
      lastname: "Adi Wantoro",
      description:
        "I build elegant, scalable, and modern web applications with clean frontend experiences and powerful backend systems.",
      stats: {
        projects: "Projects Done",
        frameworks: "JavaScript",
        frameworks2: "TypeScript",
      },
      skills: "Skills",
    },
    projects: {
      label: "Featured Work",
      title: "Selected Projects",
    },
    certificates: {
      label: "Achievements",
      title: "Certificates & Awards",
    },
    github: {
      label: "GitHub Activity",
      title: "Contributions",
    },
    contact: {
      label: "Contact",
      title: "Let's Work Together",
      description:
        "Have a project in mind? Feel free to reach out. I'm always interested in hearing about new opportunities and collaborations.",
      button: "Chat on WhatsApp",
    },
  },
};

const projects = [
  {
    title: "UAnime",
    description:
      "Anime streaming platform with modern UI and smooth watching experience.",
    image: "/projects/uanime.png",
  },
  {
    title: "Frenma Group",
    description:
      "Corporate company profile website with elegant and professional design.",
    image: "/projects/frenma.png",
  },
  {
    title: "Commistra",
    description:
      "Modern digital platform focused on scalable and clean web systems.",
    image: "/projects/commistra.png",
  },
];

const certificates = [
  {
    title: "Juara 2 LKS IT Network System Administration",
    issuer: "Kabupaten Tegal",
    year: 2024,
    icon: "🏅",
  },
  {
    title: "Juara 2 LKS IT Network System Administration",
    issuer: "Kabupaten Tegal",
    year: 2023,
    icon: "🏅",
  },
  {
    title: "Sertif BNSP IT Network",
    issuer: "BNSP",
    year: 2024,
    icon: "📜",
  },
];

export default function Home() {
  const [showWhatsapp, setShowWhatsapp] = useState(true);
  const [language, setLanguage] = useState<"id" | "en">("id");
  const t = translations[language];

  return (
    <main className="min-h-screen bg-[#09090B] text-white overflow-hidden">

      {/* LANGUAGE SWITCHER */}
      <div className="fixed top-6 right-6 z-40 flex gap-2">
        <button
          onClick={() => setLanguage("id")}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            language === "id"
              ? "bg-green-500 text-black"
              : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
          }`}
        >
          ID
        </button>
        <button
          onClick={() => setLanguage("en")}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            language === "en"
              ? "bg-green-500 text-black"
              : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
          }`}
        >
          EN
        </button>
      </div>

      {/* FLOATING BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-emerald-500/10 blur-3xl rounded-full" />
      </div>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-green-500 font-medium mb-4">
              {t.hero.role}
            </p>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              {t.hero.name}
              <br />
              <span className="text-green-500">
                {t.hero.lastname}
              </span>
            </h1>

            <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-xl">
              {t.hero.description}
            </p>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-6 mt-14">
              <div>
                <h2 className="text-3xl font-bold text-green-500">
                  7+
                </h2>
                <p className="text-zinc-400 text-sm mt-1">
                  {t.hero.stats.projects}
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-green-500">
                  JS
                </h2>
                <p className="text-zinc-400 text-sm mt-1">
                  {t.hero.stats.frameworks}
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-green-500">
                  TS
                </h2>
                <p className="text-zinc-400 text-sm mt-1">
                  {t.hero.stats.frameworks2}
                </p>
              </div>
            </div>

            {/* SKILLS */}
            <div className="mt-14">
              <h3 className="text-xl font-semibold mb-4">
                {t.hero.skills}
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "JavaScript",
                  "TypeScript",
                  "PHP Native",
                  "Next.js",
                  "Tailwind CSS",
                  "MySQL",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-green-500 transition"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full" />

              <div className="relative w-80 h-80 lg:w-105 lg:h-105 rounded-3xl overflow-hidden">
                <Image
                  src="/profile-zharfan.png"
                  alt="Zharfan Bashofi"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-12">
          <p className="text-green-500 mb-3">
            {t.projects.label}
          </p>

          <h2 className="text-4xl font-bold">
            {t.projects.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900/50 hover:border-green-500/50 transition"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-green-500 mb-3">
            {t.certificates.label}
          </p>

          <h2 className="text-4xl font-bold">
            {t.certificates.title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title + cert.year}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-green-500/50 transition"
            >
              <div className="text-5xl mb-4">{cert.icon}</div>

              <h3 className="text-lg font-semibold mb-2 text-white">
                {cert.title}
              </h3>

              <p className="text-zinc-400 text-sm mb-3">
                {cert.issuer}
              </p>

              <p className="text-green-500 text-sm font-medium">
                {cert.year}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GITHUB */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-green-500 mb-3">
            {t.github.label}
          </p>

          <h2 className="text-4xl font-bold">
            {t.github.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 flex justify-center w-full"
        >
          {/* @ts-ignore */}
          <GitHubCalendar
            username="Yowhathvb"
            theme={githubTheme}
          />
        </motion.div>
      </section>

      {/* CONTACT */}
      <section className="max-w-4xl mx-auto px-6 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="text-green-500 mb-3">
            Contact
          </p>

          <h2 className="text-4xl font-bold">
            Let&apos;s Work Together
          </h2>

          <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto">
            Have a project in mind? Feel free to reach out. I&apos;m always interested in hearing about new opportunities and collaborations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <a
            href="https://wa.me/6288227574417?text=Halo%20Zharfan,%20saya%20ingin%20mendiskusikan%20proyek%20dengan%20Anda"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-green-500 text-black font-semibold rounded-2xl hover:bg-green-400 transition"
          >
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* SOCIALS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center gap-8 text-3xl"
        >
          <a
            href="https://github.com/Yowhathvb"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition"
            title="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="mailto:bwfzbw@gmail.com"
            className="hover:text-green-500 transition"
            title="Email"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://instagram.com/yt_zhrfn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition"
            title="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.linkedin.com/in/zharfan-bashofi-adi-wantoro/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </motion.div>
      </section>

      {/* FLOATING WHATSAPP */}
      {showWhatsapp && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="relative">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowWhatsapp(false)}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs z-10"
            >
              ✕
            </button>

            {/* WA BUTTON */}
            <a
              href="https://wa.me/6288227574417"
              target="_blank"
              className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-2xl hover:scale-110 transition animate-bounce"
            >
              <FaWhatsapp className="text-3xl text-white" />
            </a>
          </div>
        </div>
      )}

    </main>
  );
}