'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X, ArrowDown, Sparkles, Code2, Layers3, Palette, Zap, Download } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About me', href: '/about' },
  { label: 'Works', href: '/works' },
  { label: 'Contact', href: '/contact' },
]

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing scalable, maintainable, and well-structured code.',
  },
  {
    icon: Layers3,
    title: 'Modern UI',
    description: 'Building responsive, accessible, and polished interfaces.',
  },
  {
    icon: Palette,
    title: 'Design Focus',
    description: 'Pixel-perfect implementation with attention to detail.',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimizing for speed, SEO, and seamless user experience.',
  },
]

export default function Home() {
  const pathname = usePathname()
  const router = useRouter()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const isActive = (href) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname === href
  }

  const handleMobileLinkClick = (href) => {
    setIsMobileMenuOpen(false)
    router.push(href)
  }

  const handleDownloadCV = async (e) => {
    e.preventDefault()
    setIsDownloading(true)

    try {
      // PDF file URL - directly from the CV file
      const pdfUrl = '/CV-Нэргүй-Отгонтуяа-2026-08-09.pdf'

      // Create a temporary anchor element
      const link = document.createElement('a')
      link.href = pdfUrl
      link.download = 'Otgontuya_CV.pdf'

      // Append to body, click, and remove
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

    } catch (error) {
      console.error('CV download failed:', error)
      // Fallback: Open in new tab
      window.open('/CV-Нэргүй-Отгонтуяа-2026-08-09.pdf', '_blank')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050507] text-white">

      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[120px]" />
        <div className="absolute right-[-180px] top-[-120px] h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[130px]" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '70px 70px',
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-purple-500/[0.07] via-transparent to-transparent" />

      {/* ================= HEADER ================= */}

      <header className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-10 lg:px-12">

        <Link
          href="/"
          className="group flex items-center gap-3 sm:justify-self-start"
        >
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] shadow-[0_0_35px_rgba(168,85,247,0.18)] transition-all duration-500 group-hover:scale-105 group-hover:border-purple-400/40 group-hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]">
            <Image
              src="/pic.jpg"
              alt="Otgontuya logo"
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

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 backdrop-blur-md transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-500/10 hover:text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] sm:hidden"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>

        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[999] sm:hidden">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <nav className="absolute left-4 right-4 top-20 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b10]/95 p-2 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
              <div className="pointer-events-none absolute left-1/2 top-0 h-20 w-40 -translate-x-1/2 rounded-full bg-purple-500/10 blur-3xl" />
              {navLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => handleMobileLinkClick(href)}
                  className={`
                    relative block rounded-2xl px-5 py-4 text-sm
                    transition-all duration-300
                    ${isActive(href)
                      ? 'bg-white/[0.08] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                      : 'text-white/50 hover:bg-white/[0.05] hover:pl-6 hover:text-white'
                    }
                  `}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* ================= MAIN ================= */}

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
            Hello, I&apos;m{' '}
            <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-white bg-clip-text text-transparent">
              Otgontuya
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
            Front-End Developer focused on creating clean, responsive, and
            user-centered digital experiences.
          </p>
        </div>

        {/* HIGHLIGHTS / SKILLS CARDS */}
        <div
          className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 transition-all duration-1000 ${isLoaded
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
            }`}
          style={{ transitionDelay: '200ms' }}
        >
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-5 text-center transition-all duration-500 hover:-translate-y-1 hover:border-purple-400/20 hover:shadow-[0_20px_50px_rgba(168,85,247,0.1)]"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-20 w-20 rounded-full bg-purple-500/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10">
                    <Icon className="h-5 w-5 text-purple-400/80" />
                  </div>
                  <h3 className="text-sm font-medium text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-5 text-white/40 group-hover:text-white/60 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* ABOUT TEXT - SCROLLABLE */}
        <div
          className={`mt-10 transition-all duration-1000 ${isLoaded
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
            }`}
          style={{ transitionDelay: '300ms' }}
        >
          <div className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-500 hover:border-purple-400/20 hover:shadow-[0_30px_80px_rgba(168,85,247,0.12)] sm:p-8">

            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-purple-500/5 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-gradient-to-b from-purple-400 to-fuchsia-600" />
                <h2 className="text-lg font-semibold text-white">
                  About me
                </h2>
              </div>

              <div className="max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-purple-500/30 hover:scrollbar-thumb-purple-500/50">
                <p className="text-sm leading-7 text-white/50">
                  I&apos;m a passionate front-end developer focused on building sleek,
                  high-performing, and user-centered web experiences with Next.js,
                  React, TypeScript, and modern web technologies.
                </p>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  I enjoy transforming creative ideas and designs into responsive,
                  accessible, and visually polished digital interfaces. From
                  dynamic layouts and smooth interactions to reusable components
                  and pixel-perfect details, I pay close attention to both
                  functionality and user experience.
                </p>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  I&apos;m constantly exploring new technologies and improving my
                  development skills to create websites that are not only modern
                  and visually engaging, but also fast, scalable, maintainable, and
                  intuitive across different devices and screen sizes.
                </p>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  For me, great front-end development is about finding the perfect
                  balance between clean code, thoughtful design, performance, and a
                  seamless user experience.
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <span className="text-xs text-white/30">Scroll to read more</span>
                <ArrowDown className="h-4 w-4 text-white/30 animate-bounce" />
              </div>
            </div>
          </div>
        </div>

        {/* CV BUTTON */}
        <div
          className={`mt-8 flex justify-center transition-all duration-1000 ${isLoaded
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
            }`}
          style={{ transitionDelay: '400ms' }}
        >
          <button
            onClick={handleDownloadCV}
            disabled={isDownloading}
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-600 px-10 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(168,85,247,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(168,85,247,0.4)] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              {isDownloading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download CV
                </>
              )}
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </button>
        </div>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="relative z-10 mx-auto w-full max-w-7xl border-t border-white/10 px-6 py-8 sm:px-10 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/35 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-white/70">
              <Image
                src="/pic.jpg"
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
          </div>
        </div>
      </footer>

    </div>
  )
}