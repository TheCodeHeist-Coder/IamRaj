import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import { useEffect, useState, type ReactNode } from "react"
import { useLocation } from "react-router-dom"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import Reveal from "../components/Reveal"
import { CertificateCard, CommunityCard, EmptyState, EntryCard, FeaturedCard } from "../components/moments/Cards"
import CertificateViewer from "../components/moments/CertificateViewer"
import DetailModal from "../components/moments/DetailModal"
import GalleryGrid from "../components/moments/GalleryGrid"
import { achievements, communities, events, gallery, hackathons } from "../data/moments"
import type { Certificate, Entry } from "../data/moments"

const FILTERS = [
  { id: "all", label: "All" },
  { id: "hackathons", label: "Hackathons" },
  { id: "events", label: "Events & Leadership" },
  { id: "community", label: "Community" },
  { id: "achievements", label: "Achievements" },
  { id: "gallery", label: "Gallery" },
] as const

type FilterId = (typeof FILTERS)[number]["id"]

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <Reveal className="flex flex-col gap-5 scroll-mt-28">
      <section id={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-5 scroll-mt-28">
        <div className="flex flex-col gap-1">
          <h2 id={`${id}-title`} className="text-2xl font-semibold font-main tracking-wide theme-text-primary">{title}</h2>
          <p className="font-main text-sm sm:text-base theme-text-secondary">{intro}</p>
        </div>
        {children}
      </section>
    </Reveal>
  )
}

function Moments() {
  const [filter, setFilter] = useState<FilterId>("all")
  const [selected, setSelected] = useState<Entry | null>(null)
  const [certificate, setCertificate] = useState<Certificate | null>(null)
  const { hash } = useLocation()

  // Deep links like /moments#gallery scroll to that category.
  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }))
  }, [hash])

  const show = (id: FilterId) => filter === "all" || filter === id
  const featured = events.filter((e) => e.featured)
  const otherEvents = events.filter((e) => !e.featured)
  const certificateFor = (entry: Entry | null) =>
    entry?.certificateId ? achievements.find((c) => c.id === entry.certificateId) : undefined

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex justify-center page-container min-h-screen">

        <div className="flex flex-col min-h-screen w-full px-4 sm:px-0 sm:w-[80%] md:w-[70%] lg:w-[50%]">

          <Navbar />

          <main id="moments-and-memories" className="flex flex-col">

            {/* Header */}
            <div className="py-10 px-2 sm:px-8 flex flex-col items-center justify-center gap-4">
              <motion.p
                className="font-mono text-[0.72rem] sm:text-xs uppercase tracking-[0.3em] theme-text-secondary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Life beyond the terminal
              </motion.p>
              <motion.h1
                className="font-main text-3xl sm:text-4xl lg:text-5xl text-center font-extrabold tracking-wide theme-text-primary"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                Moments &amp; Memories<span className="text-[#51a2ff]">.</span>
              </motion.h1>
              <motion.p
                className="max-w-160 text-center font-main text-base sm:text-lg theme-text-secondary font-medium tracking-wide"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                Building communities, leading teams, participating in challenges, and creating experiences that go beyond writing code.
              </motion.p>
            </div>

            {/* Category filter */}
            <div className="px-2 sm:px-8 pb-6">
              <div role="toolbar" aria-label="Filter by category" className="no-scrollbar edge-fade-mobile flex gap-2 overflow-x-auto sm:flex-wrap sm:justify-center -mx-3 px-3 sm:mx-0 sm:px-0">
                {FILTERS.map((f) => {
                  const active = filter === f.id
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(f.id)}
                      className={`shrink-0 px-4 py-1.5 rounded-full font-main text-sm font-medium transition-colors cursor-pointer ${active ? "theme-text-primary" : "theme-text-secondary hover:!text-[var(--text-primary)]"}`}
                      style={{
                        backgroundColor: active ? "var(--bg-tertiary)" : "transparent",
                        border: `1px solid ${active ? "var(--border-hover)" : "var(--border-color)"}`,
                      }}
                    >
                      {f.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                className="px-2 sm:px-8 pb-12 flex flex-col gap-16"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >

                {show("events") && (
                  <Section id="events" title="Events & Leadership" intro="Programmes and events I've organized, hosted, or run with a team.">
                    {events.length === 0 ? (
                      <EmptyState title="No events yet" text="Events I organize or host will appear here." />
                    ) : (
                      <div className="flex flex-col gap-5">
                        {featured.map((entry) => (
                          <FeaturedCard key={entry.id} entry={entry} onOpen={() => setSelected(entry)} />
                        ))}
                        {otherEvents.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {otherEvents.map((entry) => (
                              <EntryCard key={entry.id} entry={entry} onOpen={() => setSelected(entry)} />
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </Section>
                )}

                {show("hackathons") && (
                  <Section id="hackathons" title="Hackathons & Competitions" intro="Building under pressure, with a team and a deadline.">
                    {hackathons.length === 0 ? (
                      <EmptyState title="Hackathon stories coming soon" text="Hackathons and competitions I take part in will be added here, with photos and certificates." />
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {hackathons.map((entry) => (
                          <EntryCard key={entry.id} entry={entry} onOpen={() => setSelected(entry)} />
                        ))}
                      </div>
                    )}
                  </Section>
                )}

                {show("community") && (
                  <Section id="community" title="Community & Volunteering" intro="The developer communities I'm part of and what I do in them.">
                    {communities.length === 0 ? (
                      <EmptyState title="No community roles yet" text="Community roles and volunteering will appear here." />
                    ) : (
                      <div className="flex flex-col gap-4">
                        {communities.map((entry) => (
                          <CommunityCard key={entry.id} entry={entry} onOpen={() => setSelected(entry)} />
                        ))}
                      </div>
                    )}
                  </Section>
                )}

                {show("achievements") && (
                  <Section id="achievements" title="Achievements & Recognition" intro="Certificates and recognition from hackathons, events and communities.">
                    {achievements.length === 0 ? (
                      <EmptyState title="Certificates coming soon" text="Participation, finalist and organizer certificates will be added here." />
                    ) : (
                      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 gap-4">
                        {achievements.map((c) => (
                          <CertificateCard key={c.id} certificate={c} onOpen={() => setCertificate(c)} />
                        ))}
                      </div>
                    )}
                  </Section>
                )}

                {show("gallery") && (
                  <Section id="gallery" title="Gallery" intro="Real moments from hackathons, events and team days.">
                    {gallery.length === 0 ? (
                      <EmptyState title="Photos coming soon" text="Photos from hackathons, workshops and events will be shared here." />
                    ) : (
                      <GalleryGrid photos={gallery} />
                    )}
                  </Section>
                )}

              </motion.div>
            </AnimatePresence>

          </main>

          {/* footer */}
          <div>
            <Footer />
          </div>

        </div>

      </div>

      <DetailModal
        entry={selected}
        certificate={certificateFor(selected)}
        onClose={() => setSelected(null)}
        onOpenCertificate={setCertificate}
      />
      <CertificateViewer certificate={certificate} onClose={() => setCertificate(null)} />
    </MotionConfig>
  )
}

export default Moments
