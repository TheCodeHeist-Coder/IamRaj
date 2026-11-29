import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { FaArrowRight, FaFilePdf } from "react-icons/fa"
import type { Certificate, Entry } from "../../data/moments"

const surface = {
    backgroundColor: "var(--bg-secondary)",
    border: "1px solid var(--border-color)",
}

/** Entry cover photo, or a quiet monogram cover when there's no photo yet. */
export function Cover({ src, title, className = "" }: { src?: string; title: string; className?: string }) {
    if (src) {
        return (
            <div className={`overflow-hidden ${className}`} style={{ backgroundColor: "var(--bg-tertiary)" }}>
                <img
                    src={src}
                    alt={`${title} cover`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                />
            </div>
        )
    }

    return (
        <div
            aria-hidden="true"
            className={`flex items-center justify-center ${className}`}
            style={{
                backgroundColor: "var(--bg-tertiary)",
                backgroundImage: "radial-gradient(var(--border-color) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
            }}
        >
            <span className="font-main font-extrabold text-6xl leading-none theme-text-primary opacity-15 select-none">{title.charAt(0)}</span>
        </div>
    )
}

/** Small, single-colour status label (Winner, Finalist, Main Organizer…). */
export function Tag({ children }: { children: ReactNode }) {
    return (
        <span
            className="inline-flex items-center text-[0.7rem] font-mono px-2.5 py-0.5 rounded-full whitespace-nowrap"
            style={{ color: "var(--link-color)", background: "color-mix(in srgb, var(--accent-blue) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--accent-blue) 35%, transparent)" }}
        >
            {children}
        </span>
    )
}

function Meta({ entry }: { entry: Entry }) {
    const parts = [entry.date, entry.duration, entry.location].filter(Boolean)
    if (parts.length === 0) return null
    return <p className="font-mono text-[0.74rem] theme-text-secondary">{parts.join(" · ")}</p>
}

/** Card wrapper: lift on hover, and an invisible full-card button for "View details". */
function CardShell({ title, onOpen, children, className = "" }: { title: string; onOpen: () => void; children: ReactNode; className?: string }) {
    return (
        <motion.article
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative rounded-2xl overflow-hidden h-full transition-colors hover:!border-[var(--border-hover)] ${className}`}
            style={surface}
        >
            {children}
            <button
                type="button"
                onClick={onOpen}
                aria-label={`View details: ${title}`}
                className="absolute inset-0 z-10 rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            />
        </motion.article>
    )
}

function ViewDetails() {
    return (
        <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-mono" style={{ color: "var(--link-color)" }}>
            View details <FaArrowRight className="w-3 h-3 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
        </span>
    )
}

/** Standard card for hackathons and non-featured events. */
export function EntryCard({ entry, onOpen }: { entry: Entry; onOpen: () => void }) {
    return (
        <CardShell title={entry.title} onOpen={onOpen} className="flex flex-col">
            <Cover src={entry.coverImage} title={entry.title} className="aspect-[16/9]" />
            <div className="flex flex-col gap-2.5 p-5 flex-1">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="font-main font-bold text-lg leading-snug theme-text-primary">{entry.title}</h3>
                    {(entry.result || entry.role) && <Tag>{entry.result ?? entry.role}</Tag>}
                </div>
                <Meta entry={entry} />
                <p className="font-main text-sm leading-relaxed theme-text-secondary line-clamp-3">{entry.summary}</p>
                <div className="mt-auto pt-1">
                    <ViewDetails />
                </div>
            </div>
        </CardShell>
    )
}

/** Large card for featured events: cover beside the story on wider screens. */
export function FeaturedCard({ entry, onOpen }: { entry: Entry; onOpen: () => void }) {
    return (
        <CardShell title={entry.title} onOpen={onOpen} className={entry.coverImage ? "grid sm:grid-cols-[1.1fr_1fr]" : ""}>
            {/* no cover until there's a real photo — the story carries the card */}
            {entry.coverImage && <Cover src={entry.coverImage} title={entry.title} className="aspect-[16/10] sm:aspect-auto sm:min-h-64" />}
            <div className="flex flex-col gap-3 p-5 sm:p-6">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] theme-text-secondary">Featured</span>
                <h3 className="font-main font-extrabold text-2xl sm:text-3xl tracking-tight theme-text-primary">{entry.title}</h3>
                {entry.role && (
                    <p className="font-main text-sm theme-text-primary">
                        <span className="font-semibold">{entry.role}</span>
                        {entry.organization && <span className="theme-text-secondary"> · {entry.organization}</span>}
                    </p>
                )}
                <Meta entry={entry} />
                <p className="font-main text-sm leading-relaxed theme-text-secondary">{entry.summary}</p>
                <div className="mt-auto pt-1">
                    <ViewDetails />
                </div>
            </div>
        </CardShell>
    )
}

/** Compact row for community roles, styled like the Work Experience list. */
export function CommunityCard({ entry, onOpen }: { entry: Entry; onOpen: () => void }) {
    return (
        <CardShell title={entry.title} onOpen={onOpen} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5">
            <div
                aria-hidden="true"
                className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-main font-extrabold text-xl theme-text-primary overflow-hidden"
                style={{ backgroundColor: "var(--bg-tertiary)" }}
            >
                {entry.coverImage ? <img src={entry.coverImage} alt="" loading="lazy" className="w-full h-full object-cover" /> : entry.title.charAt(0)}
            </div>
            <div className="flex flex-col gap-1 min-w-0 flex-1">
                <h3 className="font-main font-semibold text-lg theme-text-primary">{entry.title}</h3>
                {entry.role && <p className="font-main text-sm theme-text-secondary">{entry.role}</p>}
                <p className="font-main text-sm leading-relaxed theme-text-secondary line-clamp-2">{entry.summary}</p>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                {(entry.date || entry.duration) && <span className="font-mono text-[0.74rem] theme-text-secondary">{entry.duration ?? entry.date}</span>}
                <ViewDetails />
            </div>
        </CardShell>
    )
}

/** Certificate card: thumbnail (or PDF icon) plus issuer and date. */
export function CertificateCard({ certificate, onOpen }: { certificate: Certificate; onOpen: () => void }) {
    const thumb = certificate.thumbnail ?? (certificate.type === "image" ? certificate.file : undefined)
    return (
        <CardShell title={certificate.title} onOpen={onOpen} className="flex flex-col">
            <div className="aspect-[4/3] overflow-hidden flex items-center justify-center" style={{ backgroundColor: "var(--bg-tertiary)" }}>
                {thumb ? (
                    <img
                        src={thumb}
                        alt={`${certificate.title} certificate thumbnail`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                    />
                ) : (
                    <FaFilePdf aria-hidden="true" className="w-10 h-10 theme-text-secondary" />
                )}
            </div>
            <div className="flex flex-col gap-1.5 p-4 flex-1">
                <h3 className="font-main font-semibold leading-snug theme-text-primary">{certificate.title}</h3>
                <p className="font-main text-sm theme-text-secondary">
                    {certificate.issuer}
                    {certificate.date && ` · ${certificate.date}`}
                </p>
                {certificate.event && <p className="font-mono text-[0.72rem] theme-text-secondary">{certificate.event}</p>}
                <span className="mt-auto pt-1 inline-flex items-center gap-1.5 text-[0.78rem] font-mono" style={{ color: "var(--link-color)" }}>
                    View certificate <FaArrowRight className="w-3 h-3 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                </span>
            </div>
        </CardShell>
    )
}

/** Honest placeholder for a category with no content yet. */
export function EmptyState({ title, text }: { title: string; text: string }) {
    return (
        <div className="rounded-2xl px-6 py-10 flex flex-col items-center gap-2 text-center" style={{ border: "1px dashed var(--border-color)" }}>
            <p className="font-main font-semibold theme-text-primary">{title}</p>
            <p className="font-main text-sm theme-text-secondary max-w-sm">{text}</p>
        </div>
    )
}
