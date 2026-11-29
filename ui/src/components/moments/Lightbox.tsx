import { AnimatePresence, motion } from "framer-motion"
import { useCallback, useEffect } from "react"
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa"
import type { GalleryPhoto } from "../../data/moments"
import Dialog from "./Dialog"
import { useLast } from "./useLast"

/** Full-screen photo viewer with previous / next and arrow-key navigation. */
function Lightbox({
    photos,
    index,
    onChange,
    onClose,
}: {
    photos: GalleryPhoto[]
    index: number | null
    onChange: (index: number) => void
    onClose: () => void
}) {
    const open = index !== null && photos.length > 0
    const shownIndex = useLast(open ? index : null)
    const current = shownIndex !== null ? photos[shownIndex] ?? null : null
    const many = photos.length > 1

    const step = useCallback(
        (dir: 1 | -1) => {
            if (index === null) return
            onChange((index + dir + photos.length) % photos.length)
        },
        [index, photos.length, onChange],
    )

    useEffect(() => {
        if (!open || !many) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") step(1)
            if (e.key === "ArrowLeft") step(-1)
        }
        document.addEventListener("keydown", onKeyDown)
        return () => document.removeEventListener("keydown", onKeyDown)
    }, [open, many, step])

    const navBtn =
        "absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/50 text-white transition-colors hover:bg-black/80 cursor-pointer"

    return (
        <Dialog
            open={open}
            onClose={onClose}
            label={current ? `Photo: ${current.alt}` : "Photo viewer"}
            className="w-full max-w-5xl"
            backdropClassName="bg-black/90"
        >
            {current && shownIndex !== null && (
                <figure className="flex flex-col items-center gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close photo viewer"
                        className="self-end flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white transition-colors hover:bg-black/80 cursor-pointer"
                    >
                        <FaTimes />
                    </button>

                    <div className="relative w-full flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={current.src}
                                src={current.src}
                                alt={current.alt}
                                className="max-h-[70vh] max-w-full rounded-xl object-contain"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.25 }}
                            />
                        </AnimatePresence>

                        {many && (
                            <>
                                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${navBtn} left-1 lg:-left-16`}>
                                    <FaChevronLeft />
                                </button>
                                <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${navBtn} right-1 lg:-right-16`}>
                                    <FaChevronRight />
                                </button>
                            </>
                        )}
                    </div>

                    <figcaption className="flex flex-col items-center gap-1 text-center font-main text-white px-4">
                        {current.caption && <span className="text-sm sm:text-base">{current.caption}</span>}
                        <span className="text-xs text-white/60">
                            {current.event && `${current.event} · `}
                            {shownIndex + 1} / {photos.length}
                        </span>
                    </figcaption>
                </figure>
            )}
        </Dialog>
    )
}

export default Lightbox
