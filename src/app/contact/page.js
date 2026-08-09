'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Facebook, Instagram, MessageCircle, Menu, X, Send, Github, Sparkles, ArrowUpRight } from 'lucide-react'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About me', href: '/about' },
  { label: 'Works', href: '/works' },
  { label: 'Contact', href: '/contact' },
]

export default function ContactPage() {
  const pathname = usePathname()
  const router = useRouter()
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[120px]" />
        <div className="absolute right-[-180px] top-[-120px] h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[130px]" />
        <div className="absolute bottom-[-220px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-purple-500/[0.07] via-transparent to-transparent" />

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-10 lg:px-12">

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
          aria-label="Toggle navigation menu"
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
            Let's{" "}
            <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-white bg-clip-text text-transparent">
              work together
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
            Have a project in mind? Reach out and let's create something great.
          </p>
        </div>

        {/* SINGLE CARD - Contact Info & Form */}
        <div
          className={`transition-all duration-1000 ${isLoaded
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
            }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-500 hover:border-purple-400/20 hover:shadow-[0_30px_80px_rgba(168,85,247,0.12)] sm:p-10">

            {/* Glow effects */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-purple-500/5 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-fuchsia-500/5 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

            <div className="relative z-10">
              {/* Header */}
              <div className="mb-8 flex items-end justify-between border-b border-white/[0.06] pb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-6 w-1 rounded-full bg-gradient-to-b from-purple-400 to-fuchsia-600" />
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-purple-300/60">
                      Get in touch
                    </p>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Contact & Message
                  </h2>
                  <p className="mt-2 text-sm text-white/40 max-w-xl">
                    Reach out through any of these channels or send me a message directly
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] transition-all duration-300 group-hover:border-purple-400/20 group-hover:bg-purple-500/10">
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-300/80" />
                </div>
              </div>

              {/* Two columns inside one card */}
              <div className="grid gap-6 lg:grid-cols-[1fr_1.8fr]">

                {/* Left - Contact Info */}
                <div className="space-y-4">
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 transition-all duration-300 hover:border-purple-400/20 hover:bg-white/[0.05]">
                    <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-white/30 mb-3">
                      Contact
                    </h3>
                    <div className="space-y-3">
                      <a
                        href="mailto:otgontuyanergui838@gmail.com"
                        className="block text-sm text-white/60 hover:text-white transition-colors duration-300"
                      >
                        otgontuyanergui838@gmail.com
                      </a>
                      <a
                        href="tel:+97680874188"
                        className="block text-sm text-white/60 hover:text-white transition-colors duration-300"
                      >
                        +976 80874188
                      </a>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 transition-all duration-300 hover:border-fuchsia-400/20 hover:bg-white/[0.05]">
                    <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-white/30 mb-3">
                      Social
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="https://www.facebook.com/otgontuaa.n.2025"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50 transition-all duration-300 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white"
                      >
                        <Facebook className="h-3.5 w-3.5" />
                        Facebook
                      </a>
                      <a
                        href="https://www.instagram.com/ottgonoo/?hl=en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50 transition-all duration-300 hover:border-pink-400/30 hover:bg-pink-500/10 hover:text-white"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        Instagram
                      </a>
                      <a
                        href="https://www.viber.com/en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50 transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-500/10 hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Viber
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right - Contact Form */}
                <form className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 transition-all duration-300 hover:border-purple-400/20 hover:bg-white/[0.05]">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-white/30 mb-4">
                    Send a message
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/25 focus:border-purple-400/40 focus:outline-none focus:ring-1 focus:ring-purple-500/30 transition-all duration-300"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/25 focus:border-purple-400/40 focus:outline-none focus:ring-1 focus:ring-purple-500/30 transition-all duration-300"
                        placeholder="Your email"
                      />
                    </div>

                    <div>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/25 focus:border-purple-400/40 focus:outline-none focus:ring-1 focus:ring-purple-500/30 transition-all duration-300 resize-none"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="group/btn relative overflow-hidden w-full rounded-lg bg-gradient-to-r from-purple-500 to-fuchsia-500 px-6 py-2.5 text-sm font-medium text-white shadow-[0_8px_25px_rgba(168,85,247,0.2)] transition-all duration-300 hover:shadow-[0_12px_35px_rgba(168,85,247,0.3)] hover:scale-[1.01] active:scale-95"
                    >
                      <span className="relative z-10 inline-flex items-center gap-2">
                        Send Message
                        <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </span>
                      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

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