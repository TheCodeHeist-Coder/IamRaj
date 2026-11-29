import { useState } from "react"
import type { GalleryPhoto } from "../../data/moments"
import Lightbox from "./Lightbox"

/** Masonry photo grid; works with any mix of portrait and landscape photos. */
function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
    const [index, setIndex] = useState<number | null>(null)

    return (
        <>
            <div className="columns-2 sm:columns-3 gap-3">
                {photos.map((photo, i) => (
                    <figure key={photo.src} className="break-inside-avoid mb-3">
                        <button
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Open photo: ${photo.alt}`}
                            className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
                            style={{ backgroundColor: "var(--bg-tertiary)" }}
                        >
                            <img
                                src={photo.src}
                                alt={photo.alt}
                                width={photo.width}
                                height={photo.height}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-auto block transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                            />
                            {photo.caption && (
                                <figcaption className="absolute inset-x-0 bottom-0 px-3 pt-8 pb-2.5 text-left font-main text-xs text-white bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                                    {photo.caption}
                                </figcaption>
                            )}
                        </button>
                    </figure>
                ))}
            </div>

            <Lightbox photos={photos} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
        </>
    )
}

export default GalleryGrid
