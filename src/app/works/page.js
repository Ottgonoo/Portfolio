'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ExternalLink, Menu, X, ArrowUpRight, Github, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About me', href: '/about' },
  { label: 'Works', href: '/works' },
  { label: 'Contact', href: '/contact' },
]

const projects = [
  {
    title: 'E-siticom.com',
    description:
      'A website designed for users of the financial accounting group, intended for receiving and accessing information.',
    tech: ['React', 'Tailwind CSS', 'Api integration'],
    image: '/aa.png',
    link: 'https://e-siticom.com/',
    category: 'Web Application',
  },
  {
    title: 'University system',
    description:
      'An intelligent system designed for university students, allowing them, their parents, and teachers to access and manage grades, academic performance, exams, and all related information in one place.',
    tech: ['React', 'Next.js', 'Shadcn ui', 'Api integration', 'Tailwind CSS'],
    image: '/Univercity.png',
    link: 'https://lms.zokhiomj.mn/mn',
    category: 'Educational Platform',
  },
  {
    title: 'ERP system',
    description:
      'An organization management ERP system designed to streamline workflows and improve efficiency for employees.',
    tech: ['React', 'Next.js', 'Shadcn ui', 'Api integration', 'Tailwind CSS'],
    image: '/hamaague.jpg',
    link: '#',
    category: 'Enterprise Solution',
  },
  {
    title: 'Citizen-district communication platform',
    description:
      'A system designed to streamline and digitalize the flow of information from local districts to citizens, improving communication and collaboration between residents and district offices',
    tech: ['React', 'Next.js', 'Shadcn ui', 'Api integration', 'Tailwind CSS'],
    image: '/soon.jpg',
    link: '#',
    category: 'GovTech',
  },
]

export default function WorksPage() {
  const pathname = usePathname()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const isActive = href => {
    if (href === '/') return pathname === '/'
    return pathname === href
  }

  const handleMobileLinkClick = href => {
    setIsMobileMenuOpen(false)
    router.push(href)
  }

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
              src="/Profile.png"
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

        {/* DESKTOP NAV */}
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
              <span
                className={`
                  absolute inset-x-3 bottom-1 h-px origin-center bg-gradient-to-r from-transparent via-purple-400/80 to-transparent transition-all duration-300
                  ${isActive(href)
                    ? 'scale-100 opacity-100'
                    : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-70'
                  }
                `}
              />
              <span className="relative">{label}</span>
            </Link>
          ))}
        </nav>

        {/* MOBILE BUTTON */}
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

        {/* MOBILE NAV */}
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
                  className={`relative block w-full rounded-2xl px-5 py-4 text-left text-sm transition-all duration-300 ${isActive(href)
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

        {/* INTRO */}
        <div
          className={
            isLoaded
              ? "mx-auto mb-14 max-w-3xl translate-y-0 text-center opacity-100 transition-all duration-1000"
              : "mx-auto mb-14 max-w-3xl translate-y-8 text-center opacity-0 transition-all duration-1000"
          }
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-purple-400/40" />
            <Sparkles className="h-4 w-4 text-purple-400/60" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/40" />
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-white bg-clip-text text-transparent">
              works
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
            A collection of projects I&apos;ve worked on, showcasing my skills
            in front-end development and design.
          </p>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-700 hover:-translate-y-2 hover:border-purple-400/20 hover:shadow-[0_30px_80px_rgba(168,85,247,0.12)] ${isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Glow effect */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-purple-500/5 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

              <div className="relative z-10">
                {/* Category badge */}
                <div className="mb-3">
                  <span className="inline-block rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-purple-300/80">
                    {project.category || 'Project'}
                  </span>
                </div>

                {/* Image */}
                <div className="relative w-full h-40 sm:h-44 rounded-2xl overflow-hidden border border-white/10 mb-4">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-white mb-2 line-clamp-1 group-hover:text-purple-200 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-white/50 mb-4 leading-relaxed line-clamp-2 group-hover:text-white/70 transition-colors duration-300">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[10px] text-white/40 transition-all duration-300 group-hover:border-purple-400/20 group-hover:bg-purple-500/10 group-hover:text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[10px] text-white/40">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                {/* Visit Link */}
                <div className="mt-auto pt-2 flex justify-end">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/60 transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-500/10 hover:text-white hover:shadow-[0_8px_25px_rgba(168,85,247,0.12)]"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <section
          className={
            isLoaded
              ? "mt-20 rounded-3xl border border-white/[0.06] bg-gradient-to-br from-purple-500/10 via-white/[0.03] to-fuchsia-500/10 p-8 opacity-100 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-1000 sm:p-12"
              : "mt-20 translate-y-8 rounded-3xl border border-white/[0.06] bg-gradient-to-br from-purple-500/10 via-white/[0.03] to-fuchsia-500/10 p-8 opacity-0 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-1000 sm:p-12"
          }
        >
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-purple-400/40" />
              <Sparkles className="h-4 w-4 text-purple-400/60" />
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-purple-400/40" />
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let&apos;s work together
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/45">
              Have a project in mind? I&apos;m always interested in new opportunities,
              creative ideas and interesting web projects.
            </p>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 px-8 py-3.5 text-sm font-medium text-white shadow-[0_8px_30px_rgba(168,85,247,0.25)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(168,85,247,0.4)] hover:-translate-y-0.5 active:scale-95"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>

      </main>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="relative z-10 mx-auto w-full max-w-7xl border-t border-white/10 px-6 py-8 sm:px-10 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/35 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-white/70">
              <Image
                src="/Profile.png"
                alt="Otgontuya"
                width={32}
                height={32}
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <span>© {new Date().getFullYear()} Otgontuya. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-5">
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
            <a
              href="https://github.com/Ottgonoo"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  )
}