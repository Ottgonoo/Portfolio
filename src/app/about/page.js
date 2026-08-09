"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Heart } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About me", href: "/about" },
  { label: "Works", href: "/works" },
  { label: "Contact", href: "/contact" },
];

const whatIDo = [
  "Responsive web applications with React & Next.js",
  "Design system implementation & documentation",
  "High-fidelity interfaces with motion & micro-interactions",
  "Building and maintaining internal ERP systems",
  "Creating reusable UI components with Tailwind CSS & UI libraries",
  "Integrating APIs and collaborating closely with backend teams",
  "Writing clean, organized, and scalable code",
];

const toolset = [
  {
    title: "Frontend",
    description: "Next.js, React, Tailwind CSS, Shadcn UI",
  },
  {
    title: "Languages",
    description: "TypeScript, JavaScript, Node.js, Python, SQL",
  },
  {
    title: "Design",
    description: "Figma",
  },
];

const hobbies = [
  {
    title: "Handicrafts",
    description:
      "Crochet, knitting, and small handmade textile projects.",
  },
  {
    title: "Cultural interests",
    description:
      "Mongolian history, traditional culture, and traditional songs.",
  },
  {
    title: "Baking & Cooking",
    description:
      "Making traditional layered cookies, cakes, and homemade treats.",
  },
  {
    title: "Creative activities",
    description:
      "Small crafts, creative projects, reading books, and watching movies.",
  },
];

export default function AboutPage() {
  const pathname = usePathname();
  const router = useRouter();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href;
  };

  const handleMobileLinkClick = (href) => {
    setIsMobileMenuOpen(false);
    router.push(href);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050507] text-white">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Purple glow */}
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[120px]" />

        {/* Pink glow */}
        <div className="absolute right-[-180px] top-[-120px] h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[130px]" />

        {/* Bottom glow */}
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[140px]" />

      </div>

      {/* Subtle grid */}

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Top gradient */}

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-purple-500/[0.07] via-transparent to-transparent" />


      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-10 lg:px-12">

        {/* LOGO */}

        <Link
          href="/"
          className="group flex items-center gap-3 sm:justify-self-start"
        >

          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] shadow-[0_0_35px_rgba(168,85,247,0.18)] transition-all duration-500 group-hover:scale-105 group-hover:border-purple-400/40 group-hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]">

            <Image
              src="/pic.jpg"
              alt="Otgontuya"
              width={70}
              height={70}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              priority
            />

            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-white/10" />

          </div>

          <span className="hidden text-sm font-medium uppercase tracking-[0.3em] text-white/50 transition-colors duration-300 group-hover:text-white/80 sm:block">
            Portfolio
          </span>

        </Link>


        {/* =====================================================
            DESKTOP NAV
        ===================================================== */}


        <nav className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.035] p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:flex sm:justify-self-center">

          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className={`
                group relative rounded-full px-4 py-2.5 text-sm
                transition-all duration-300
                lg:px-5
                ${isActive(href)
                  ? 'bg-white/[0.10] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_5px_20px_rgba(168,85,247,0.12)]'
                  : 'text-white/45 hover:bg-white/[0.06] hover:text-white/90'
                }
              `}
            >

              {/* Active / hover glow */}

              <span
                className={`
                  absolute inset-x-3 bottom-1 h-px origin-center bg-gradient-to-r from-transparent via-purple-400/80 to-transparent transition-all duration-300
                  ${isActive(href)
                    ? 'scale-100 opacity-100'
                    : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-70'
                  }
                `}
              />

              <span className="relative">
                {label}
              </span>

            </Link>
          ))}

        </nav>

        {/* =====================================================
            MOBILE BUTTON
        ===================================================== */}

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 backdrop-blur-md transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-500/10 hover:text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] sm:hidden"
          aria-label="Toggle navigation menu"
        >

          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}

        </button>


        {/* =====================================================
            MOBILE NAV
        ===================================================== */}

        {isMobileMenuOpen && (

          <div className="fixed inset-0 z-[999] sm:hidden">

            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <nav className="absolute left-4 right-4 top-20 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b10]/95 p-2 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl">

              <div className="pointer-events-none absolute left-1/2 top-0 h-20 w-40 -translate-x-1/2 rounded-full bg-purple-500/10 blur-3xl" />

              {navLinks.map(({ label, href }) => (

                <button
                  key={label}
                  type="button"
                  onClick={() => handleMobileLinkClick(href)}
                  className={`relative block w-full rounded-2xl px-5 py-4 text-left text-sm transition-all duration-300 ${
                    isActive(href)
                      ? "bg-white/[0.08] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                      : "text-white/50 hover:bg-white/[0.05] hover:pl-6 hover:text-white"
                  }`}
                >
                  {label}
                </button>

              ))}

            </nav>

          </div>

        )}

      </header>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-12 sm:px-10 sm:pt-16 lg:px-12 lg:pt-20">


        {/* =====================================================
            INTRO
        ===================================================== */}

        <div
          className={
            isLoaded
              ? "mx-auto mb-14 max-w-3xl translate-y-0 text-center opacity-100 transition-all duration-1000"
              : "mx-auto mb-14 max-w-3xl translate-y-8 text-center opacity-0 transition-all duration-1000"
          }
        >
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            A little about{" "}
            <span className="bg-gradient-to-r from-white/50 to-white/25 bg-clip-text text-transparent">
              who I am.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
            Front-End Developer focused on creating clean, responsive, and
            user-centered digital experiences.
          </p>

        </div>


        {/* =====================================================
            ABOUT
        ===================================================== */}

        <section
          className={
            isLoaded
              ? "grid translate-y-0 items-center gap-10 opacity-100 transition-all duration-1000 lg:grid-cols-[320px_1fr] lg:gap-16"
              : "grid translate-y-8 items-center gap-10 opacity-0 transition-all duration-1000 lg:grid-cols-[320px_1fr] lg:gap-16"
          }
        >

          {/* IMAGE */}

          <div className="mx-auto w-full max-w-[320px] lg:mx-0">

            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">

              <Image
                src="/pic.jpg"
                alt="Portrait of Otgontuya"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="320px"
                priority
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs text-white/70 backdrop-blur-xl transition-all duration-300 group-hover:border-purple-400/20 group-hover:bg-purple-500/10 group-hover:text-white">
                Front-End Developer
              </div>

            </div>

          </div>


          {/* TEXT */}

          <div className="max-w-3xl">

            {/* SKILLS */}

            <div className="mb-7 flex flex-wrap gap-2">

              {["React", "Next.js", "TypeScript", "UI Development"].map(
                (skill) => (

                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-white/55 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/30 hover:bg-purple-500/10 hover:text-white hover:shadow-[0_8px_25px_rgba(168,85,247,0.12)]"
                  >
                    {skill}
                  </span>

                )
              )}

            </div>


            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Hello, I&apos;m Otgontuya.
            </h2>


            <div className="mt-6 space-y-5 text-[15px] leading-7 text-white/60 sm:text-base">

              <p>
                I am a Front-End Developer with{" "}
                <span className="font-medium text-white/85">
                  1.7+ years of experience
                </span>{" "}
                working on internal ERP systems. I graduated from Indra Cyber
                Institute after completing one year of programming studies.
              </p>

              <p>
                I use React and Next.js to develop modern web applications,
                while Tailwind CSS and UI libraries help me build reusable,
                consistent, and responsive interfaces. I also integrate APIs
                and collaborate closely with backend teams.
              </p>

              <p>
                I have worked on ERP, university, government, and citizen
                intelligence systems. I&apos;m a fast learner with strong
                communication and interpersonal skills, allowing me to work
                effectively within different team environments.
              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            WHAT I DO & TOOLSET
        ===================================================== */}

        <section
          className={
            isLoaded
              ? "mt-20 grid translate-y-0 gap-8 opacity-100 transition-all duration-1000 lg:grid-cols-[1.4fr_0.8fr]"
              : "mt-20 grid translate-y-8 gap-8 opacity-0 transition-all duration-1000 lg:grid-cols-[1.4fr_0.8fr]"
          }
        >

          {/* WHAT I DO */}
          <div className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-500 hover:border-purple-400/20 hover:shadow-[0_30px_80px_rgba(168,85,247,0.12)] sm:p-10">

            {/* Glow effect */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-purple-500/5 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="mb-8 flex items-end justify-between border-b border-white/[0.06] pb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-6 w-1 rounded-full bg-gradient-to-b from-purple-400 to-purple-600" />
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-purple-300/60">
                      Expertise
                    </p>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    What I do
                  </h2>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] transition-all duration-300 group-hover:border-purple-400/20 group-hover:bg-purple-500/10">
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-300/80" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {whatIDo.map((item, index) => (
                  <div
                    key={item}
                    className={`group/item relative overflow-hidden rounded-2xl border border-white/[0.04] bg-gradient-to-br from-white/[0.02] to-transparent p-4 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/20 hover:bg-purple-500/[0.06] hover:shadow-[0_10px_30px_rgba(168,85,247,0.08)] ${
                      index === whatIDo.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    {/* Hover glow */}
                    <div className="pointer-events-none absolute -right-10 -top-10 h-20 w-20 rounded-full bg-purple-500/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover/item:opacity-100" />

                    <div className="relative flex gap-4">
                      <span className="mt-0.5 shrink-0 text-xs font-mono font-medium text-purple-400/60 transition-colors duration-300 group-hover/item:text-purple-300/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-6 text-white/50 transition-colors duration-300 group-hover/item:text-white/80">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TOOLSET */}
          <div className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-500 hover:border-purple-400/20 hover:shadow-[0_30px_80px_rgba(168,85,247,0.12)] sm:p-10">

            {/* Glow effect */}
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-fuchsia-500/5 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="mb-8 border-b border-white/[0.06] pb-6">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1 rounded-full bg-gradient-to-b from-fuchsia-400 to-purple-600" />
                  <p className="text-xs font-medium uppercase tracking-[0.25em] text-purple-300/60">
                    Stack
                  </p>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Toolset
                </h2>
              </div>

              <div className="space-y-4">
                {toolset.map((tool, index) => (
                  <div
                    key={tool.title}
                    className="group/tool relative rounded-xl p-4 -mx-2 transition-all duration-300 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-xs font-mono text-purple-400/40 transition-all duration-300 group-hover/tool:border-purple-400/20 group-hover/tool:bg-purple-500/10 group-hover/tool:text-purple-300/60">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-white/90 transition-colors group-hover/tool:text-white">
                          {tool.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-white/40 transition-colors group-hover/tool:text-white/60">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            HOBBIES
        ===================================================== */}

        <section
          className={
            isLoaded
              ? "mt-8 rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-8 opacity-100 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-1000 sm:p-10"
              : "mt-8 translate-y-8 rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-8 opacity-0 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-1000 sm:p-10"
          }
        >
          <div className="mb-8 flex items-end justify-between border-b border-white/[0.06] pb-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-gradient-to-b from-rose-400 to-purple-600" />
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-purple-300/60">
                  Beyond coding
                </p>
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                My hobbies
              </h2>
            </div>
            <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03]">
              <Heart className="h-4 w-4 text-rose-400/60" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hobbies.map((hobby, index) => (
              <div
                key={hobby.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.04] bg-gradient-to-br from-white/[0.02] to-transparent p-5 transition-all duration-500 hover:-translate-y-2 hover:border-purple-400/20 hover:bg-purple-500/[0.06] hover:shadow-[0_20px_40px_rgba(168,85,247,0.1)]"
              >
                {/* Gradient overlay on hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:from-purple-500/5 group-hover:opacity-100" />

                {/* Number badge */}
                <div className="relative mb-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-xs font-mono text-purple-400/40 transition-all duration-300 group-hover:border-purple-400/20 group-hover:bg-purple-500/10 group-hover:text-purple-300/60">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="relative">
                  <h3 className="text-sm font-medium text-white/90 transition-colors duration-300 group-hover:text-white">
                    {hobby.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/40 transition-colors duration-300 group-hover:text-white/60">
                    {hobby.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

    </div>
  );
}