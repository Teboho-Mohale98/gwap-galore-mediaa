'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Weddings', href: '#weddings' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
]

// Full link row only shows from this width up; below it, the burger menu is used.
const DESKTOP_MIN_WIDTH = 1280 // Tailwind `xl`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  // Compact the bar once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link for the section currently in view
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // While the mobile menu is open: lock page scroll, close on Escape,
  // and close automatically if the window grows to desktop width.
  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    const onResize = () => window.innerWidth >= DESKTOP_MIN_WIDTH && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [mobileOpen])

  const handleNav = useCallback((href: string) => {
    setMobileOpen(false)
    // Release the scroll lock straight away so the smooth scroll isn't blocked
    document.body.style.overflow = ''
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        aria-label="Main"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'py-3 glass-card border-b border-white/5'
            : 'py-4 sm:py-6 bg-transparent'
        }`}
      >
        <div className="px-5 sm:px-8 lg:px-12 2xl:px-32 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => handleNav('body')}
            className="flex items-center gap-3 group shrink-0"
            aria-label="Gwap Galore Media — back to top"
          >
            <div className="relative">
              <span
                className="font-display text-2xl sm:text-3xl text-gradient-red"
                style={{ filter: 'drop-shadow(0 0 10px rgba(204,0,0,0.5))' }}
              >
                GG
              </span>
              <motion.div
                className="absolute inset-0 rounded-full border border-red-800 opacity-0 group-hover:opacity-100"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div className="hidden sm:block text-left">
              <div className="font-heading font-black text-xs tracking-[0.25em] uppercase text-white">
                GWAP GALORE
              </div>
              <div className="font-heading font-light text-[10px] tracking-[0.4em] uppercase text-white/40">
                MEDIA
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <ul className="hidden xl:flex items-center gap-6 2xl:gap-8">
            {links.map((link) => {
              const active = activeSection === link.href
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    aria-current={active ? 'true' : undefined}
                    className={`relative font-heading text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-300 group ${
                      active ? 'text-white' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-gg-red transition-all duration-300 ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </button>
                </li>
              )
            })}
          </ul>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              onClick={() => handleNav('#contact')}
              className="hidden sm:flex btn-primary text-white whitespace-nowrap"
            >
              Book A Shoot
            </button>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="xl:hidden relative w-10 h-10 -mr-1 flex flex-col justify-center items-center gap-1.5"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <motion.span
                className="block w-7 h-px bg-white origin-center"
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-7 h-px bg-white"
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-7 h-px bg-white origin-center"
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-gg-black/95 backdrop-blur-xl overflow-y-auto overscroll-contain"
          >
            <div
              className="pointer-events-none fixed inset-0"
              style={{ background: 'radial-gradient(ellipse at center, rgba(204,0,0,0.08) 0%, transparent 60%)' }}
            />

            {/* min-h-full + justify-center keeps it centred on tall screens and scrollable on short ones */}
            <div className="relative min-h-full flex flex-col items-center justify-center gap-5 sm:gap-7 px-6 pt-24 pb-12">
              {links.map((link, i) => {
                const active = activeSection === link.href
                return (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    onClick={() => handleNav(link.href)}
                    aria-current={active ? 'true' : undefined}
                    className={`font-display leading-none text-[clamp(2.25rem,9vw,3.5rem)] [@media(max-height:500px)]:text-3xl transition-colors duration-300 ${
                      active ? 'text-gg-red' : 'text-white hover:text-gg-red'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                )
              })}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col items-center gap-4 mt-4"
              >
                <button onClick={() => handleNav('#contact')} className="btn-primary text-white">
                  Book A Shoot
                </button>
                <div className="flex items-center gap-5 font-heading text-xs tracking-[0.2em] uppercase text-white/50">
                  <a href="tel:0680846191" className="hover:text-white transition-colors">Call</a>
                  <span className="h-3 w-px bg-white/20" />
                  <a
                    href="https://wa.me/27680846191"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
