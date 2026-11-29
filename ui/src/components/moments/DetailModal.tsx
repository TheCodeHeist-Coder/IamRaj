import { useState, type ReactNode } from "react"
import { FaAward, FaExternalLinkAlt, FaTimes } from "react-icons/fa"
import type { Certificate, Entry, Photo } from "../../data/moments"
import { Cover, Tag } from "./Cards"
import Dialog from "./Dialog"
import Lightbox from "./Lightbox"
import { useLast } from "./useLast"

function Block({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="flex flex-col gap-2">
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] theme-text-secondary">{title}</h3>
            {children}
        </section>
    )
}

function Bullets({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-col gap-1.5">
            {items.map((item) => (
                <li key={item} className="flex gap-2.5 font-main text-sm leading-relaxed theme-text-primary">
                    <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 bg-[#51a2ff]" />
                    {item}
                </li>
            ))}
        </ul>
    )
}

function PhotoGrid({ photos, onOpen }: { photos: Photo[]; onOpen: (index: number) => void }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {photos.map((photo, i) => (
                <button
                    key={photo.src}
                    type="button"
                    onClick={() => onOpen(i)}
                    aria-label={`Open photo: ${photo.alt}`}
                    className="group aspect-square overflow-hidden rounded-lg cursor-pointer"
                    style={{ backgroundColor: "var(--bg-tertiary)" }}
                >
                    <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                </button>
            ))}
        </div>
    )
}

/** Full story of one hackathon, event or community role. */
function DetailModal({
    entry: current,
    certificate,
    onClose,
    onOpenCertificate,
}: {
    entry: Entry | null
    certificate?: Certificate
    onClose: () => void
    onOpenCertificate: (certificate: Certificate) => void
}) {
    const entry = useLast(current)
    const [viewer, setViewer] = useState<{ photos: Photo[]; index: number } | null>(null)

    const facts = entry
        ? ([
              ["Role", entry.role],
              ["Organization", entry.organization],
              ["Date", entry.date],
              ["Duration", entry.duration],
              ["Location", entry.location],
              ["Team", entry.teamName],
              ["Project", entry.projectName],
          ].filter(([, value]) => value) as [string, string][])
        : []

    return (
        <>
            <Dialog
                open={current !== null}
                onClose={onClose}
                label={entry ? entry.title : "Details"}
                className="resume-modal flex flex-col w-full max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
            >
                {entry && (
                    <>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close details"
                            className="absolute top-3 right-3 z-10 flex items-center justify-center w-9 h-9 rounded-full bg-black/50 text-white transition-colors hover:bg-black/80 cursor-pointer"
                        >
                            <FaTimes className="w-4 h-4" />
                        </button>

                        <div className="overflow-y-auto">
                            {entry.coverImage && <Cover src={entry.coverImage} title={entry.title} className="aspect-[16/7]" />}

                            <div className="flex flex-col gap-6 p-5 sm:p-7">
                                <header className={`flex flex-col gap-2 ${entry.coverImage ? "" : "pr-10"}`}>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="font-main font-extrabold text-2xl sm:text-3xl tracking-tight theme-text-primary">{entry.title}</h2>
                                        {entry.result && <Tag>{entry.result}</Tag>}
                                    </div>
                                    <p className="font-main text-sm sm:text-base leading-relaxed theme-text-secondary">{entry.description ?? entry.summary}</p>
                                </header>

                                {facts.length > 0 && (
                                    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
                                        {facts.map(([label, value]) => (
                                            <div key={label} className="flex flex-col gap-0.5">
                                                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.15em] theme-text-secondary">{label}</dt>
                                                <dd className="font-main text-sm font-medium theme-text-primary">{value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                )}

                                {entry.metrics && entry.metrics.length > 0 && (
                                    <div className="flex flex-wrap gap-x-8 gap-y-3">
                                        {entry.metrics.map((m) => (
                                            <div key={m.label}>
                                                <p className="font-main font-extrabold text-2xl theme-text-primary">{m.value}</p>
                                                <p className="font-main text-xs theme-text-secondary">{m.label}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {entry.responsibilities && entry.responsibilities.length > 0 && (
                                    <Block title="What I did">
                                        <Bullets items={entry.responsibilities} />
                                    </Block>
                                )}

                                {entry.highlights && entry.highlights.length > 0 && (
                                    <Block title="Highlights">
                                        <Bullets items={entry.highlights} />
                                    </Block>
                                )}

                                {entry.team && entry.team.length > 0 && (
                                    <Block title={entry.teamName ? `Team · ${entry.teamName}` : "Team"}>
                                        <p className="font-main text-sm theme-text-primary">{entry.team.join(", ")}</p>
                                    </Block>
                                )}

                                {entry.photos && entry.photos.length > 0 && (
                                    <Block title="Photos">
                                        <PhotoGrid photos={entry.photos} onOpen={(index) => setViewer({ photos: entry.photos!, index })} />
                                    </Block>
                                )}

                                {entry.posters && entry.posters.length > 0 && (
                                    <Block title="Posters">
                                        <PhotoGrid photos={entry.posters} onOpen={(index) => setViewer({ photos: entry.posters!, index })} />
                                    </Block>
                                )}

                                {(certificate || (entry.links && entry.links.length > 0)) && (
                                    <div className="flex flex-wrap gap-2 pt-1">
                                        {certificate && (
                                            <button
                                                type="button"
                                                onClick={() => onOpenCertificate(certificate)}
                                                className="flex gap-2 items-center text-white bg-[#51a2ff] rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-[#115eb6] cursor-pointer"
                                            >
                                                <FaAward className="w-4 h-4" /> View certificate
                                            </button>
                                        )}
                                        {entry.links?.map((link) => (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 text-sm font-mono px-3 py-1.5 rounded-lg theme-text-secondary transition-colors hover:!text-[var(--text-primary)]"
                                                style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border-color)" }}
                                            >
                                                {link.label} <FaExternalLinkAlt className="w-3 h-3" />
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </Dialog>

            <Lightbox
                photos={viewer?.photos ?? []}
                index={viewer?.index ?? null}
                onChange={(index) => setViewer((v) => (v ? { ...v, index } : v))}
                onClose={() => setViewer(null)}
            />
        </>
    )
}

export default DetailModal
