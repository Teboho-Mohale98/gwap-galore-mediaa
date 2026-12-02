'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { unsplash, mixkit } from '@/lib/media'

const categories = ['All', 'Weddings', 'Corporate', 'Fashion', 'Sports', 'Events', 'Music', 'Docs']

const portfolio = [
  { id: 1, title: 'Luxury Vineyard Wedding', category: 'Weddings', size: 'large', color: '#2d1b1b', img: '1695281536457-01f9a07c575b' },
  { id: 2, title: 'BET Tese Festival', category: 'Events', size: 'medium', color: '#1a1a2e', img: '1540039155733-5bb30b53aa14' },
  { id: 3, title: 'Corporate Brand Film', category: 'Corporate', size: 'small', color: '#1a2d1a', img: '1739298061740-5ed03045b280' },
  { id: 4, title: 'SAFI Fashion Show', category: 'Fashion', size: 'medium', color: '#2d1a2d', img: '1733322992706-1210ca79f4df' },
  { id: 5, title: 'PSL Sports Coverage', category: 'Sports', size: 'small', color: '#1a1a1a', img: '1522778119026-d647f0596c20' },
  { id: 6, title: 'Major League Gardens', category: 'Events', size: 'large', color: '#2d2d1a', img: '1470229722913-7c0e2dbbafd3' },
  { id: 7, title: 'Music Video Production', category: 'Music', size: 'medium', color: '#1a2d2d', img: '1459749411175-04bf5292ceea' },
  { id: 8, title: 'Street Culture Doc', category: 'Docs', size: 'small', color: '#2d1b1a', img: '1504293424273-dd6b2465e6b5' },
  { id: 9, title: 'Garden Wedding Ceremony', category: 'Weddings', size: 'small', color: '#1b2d1b', img: '1633150747731-c945ec51b663' },
  { id: 10, title: 'Macufe Festival 2017', category: 'Events', size: 'medium', color: '#1a1a2d', img: '1501386761578-eac5c94b800a' },
  { id: 11, title: 'Brand Campaign Shoot', category: 'Corporate', size: 'large', color: '#2d1a1a', img: '1769636929931-c847a82b34f8' },
  { id: 12, title: 'Urban Fashion Editorial', category: 'Fashion', size: 'small', color: '#1a2d1a', img: '1554881070-74595ca2b74c' },
]

const gridPatterns: Record<string, string> = {
  large: 'md:col-span-2 md:row-span-2',
  medium: 'md:col-span-1 md:row-span-2',
  small: 'md:col-span-1 md:row-span-1',
}

const videoReels = [
  { title: 'Wedding Showreel', tag: 'WEDDINGS', video: mixkit(40601, 1080), poster: unsplash('1695281535578-ce371088bb3e', 1280) },
  { title: 'Corporate Highlights', tag: 'CORPORATE', video: mixkit(1512, 1080), poster: unsplash('1625690303837-654c9666d2d0', 1280) },
  { title: 'Event Coverage Reel', tag: 'EVENTS', video: mixkit(14088, 720), poster: unsplash('1540039155733-5bb30b53aa14', 1280) },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState<typeof portfolio[0] | null>(null)
  const [reel, setReel] = useState<typeof videoReels[0] | null>(null)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  const filtered = active === 'All' ? portfolio : portfolio.filter(p => p.category === active)

  return (
    <section id="portfolio" ref={ref} className="relative py-32 bg-gg-black overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="section-padding relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="flex items-center gap-4 mb-6"
          >
            <span className="h-px w-12 bg-gg-red" />
            <span className="font-heading text-xs tracking-[0.4em] uppercase text-gg-red font-semibold">Our Work</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white leading-[0.95] mb-6"
          >
            CINEMATIC<br />
            <span className="text-gradient-red">PORTFOLIO</span>
          </motion.h2>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 font-heading text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 rounded-full ${
                active === cat
                  ? 'bg-gg-red text-white shadow-red-glow-sm'
                  : 'text-white/40 hover:text-white border border-white/10 hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 mb-20"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                onClick={() => setLightbox(item)}
                className={`relative rounded-lg overflow-hidden cursor-pointer group aspect-square ${
                  i === 0 ? 'col-span-2 row-span-2' : ''
                } ${i === 5 ? 'col-span-2' : ''}`}
                style={{ background: item.color }}
              >
                {/* Photo */}
                <img
                  src={unsplash(item.img, i === 0 ? 1200 : 700)}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Cinematic tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400" />

                {/* Content on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-gg-red font-bold block mb-1">{item.category}</span>
                  <h4 className="font-heading font-bold text-white text-sm leading-tight">{item.title}</h4>
                </div>

                {/* Expand icon */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                  </svg>
                </div>

                {/* Red corner accent */}
                <div className="absolute top-0 left-0 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-full h-px bg-gg-red" />
                  <div className="w-px h-full bg-gg-red" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Video Reels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-12 bg-gg-red" />
            <span className="font-heading text-xs tracking-[0.4em] uppercase text-gg-red font-semibold">Video Reels</span>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {videoReels.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.1 }}
                onClick={() => setReel(r)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setReel(r)}
                aria-label={`Play ${r.title}`}
                className="relative overflow-hidden glass-card rounded-lg p-6 flex items-center gap-5 group cursor-pointer hover:border-red-900/50 transition-all duration-300"
              >
                <img
                  src={r.poster}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/30" />
                {/* Play button */}
                <div className="relative flex-shrink-0 w-14 h-14 rounded-full border border-gg-red flex items-center justify-center group-hover:bg-gg-red transition-colors duration-300">
                  <svg className="w-5 h-5 text-gg-red group-hover:text-white transition-colors duration-300 ml-1" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                  </svg>
                </div>
                <div className="relative">
                  <span className="font-heading text-[10px] tracking-widest uppercase text-gg-red font-bold block mb-1">{r.tag}</span>
                  <h4 className="font-heading font-bold text-white text-sm">{r.title}</h4>
                  <span className="font-heading text-xs text-white/40">Watch reel</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-8"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              className="relative max-w-5xl w-full aspect-video rounded-xl overflow-hidden bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={unsplash(lightbox.img, 1800)}
                alt={lightbox.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-black/90 to-transparent">
                <span className="font-heading text-xs tracking-[0.4em] uppercase text-gg-red font-bold mb-2 block">{lightbox.category}</span>
                <h3 className="font-display text-3xl md:text-4xl text-white">{lightbox.title}</h3>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-gg-red transition-colors duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video reel player */}
      <AnimatePresence>
        {reel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setReel(null)}
            role="dialog"
            aria-modal="true"
            aria-label={reel.title}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full aspect-video rounded-xl overflow-hidden bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                key={reel.video}
                src={reel.video}
                poster={reel.poster}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setReel(null)}
                aria-label="Close video"
                className="absolute top-4 right-4 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-gg-red transition-colors duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
