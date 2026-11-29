import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useId, useRef, type ReactNode } from "react"
import { createPortal } from "react-dom"

// Open dialogs, newest last — only the top one reacts to Escape / Tab, so a
// lightbox opened from a detail view closes without closing the view under it.
const stack: string[] = []

const FOCUSABLE =
    'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])'

/**
 * Accessible modal shell: portal, backdrop, Escape to close, focus trap,
 * body scroll lock, and focus returned to the trigger on close.
 */
function Dialog({
    open,
    onClose,
    label,
    children,
    className = "",
    backdropClassName = "bg-black/70 backdrop-blur-sm",
}: {
    open: boolean
    onClose: () => void
    label: string
    children: ReactNode
    className?: string
    backdropClassName?: string
}) {
    const id = useId()
    const panelRef = useRef<HTMLDivElement>(null)
    const onCloseRef = useRef(onClose)
    useEffect(() => {
        onCloseRef.current = onClose
    })

    useEffect(() => {
        if (!open) return

        stack.push(id)
        const trigger = document.activeElement as HTMLElement | null
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        panelRef.current?.focus()

        const onKeyDown = (e: KeyboardEvent) => {
            if (stack[stack.length - 1] !== id) return

            if (e.key === "Escape") {
                e.preventDefault()
                onCloseRef.current()
                return
            }

            if (e.key === "Tab" && panelRef.current) {
                const items = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
                if (items.length === 0) {
                    e.preventDefault()
                    return
                }
                const first = items[0]
                const last = items[items.length - 1]
                if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
                    e.preventDefault()
                    last.focus()
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault()
                    first.focus()
                }
            }
        }
        document.addEventListener("keydown", onKeyDown)

        return () => {
            document.removeEventListener("keydown", onKeyDown)
            stack.splice(stack.indexOf(id), 1)
            if (stack.length === 0) document.body.style.overflow = prevOverflow
            trigger?.focus?.()
        }
    }, [open, id])

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    className={`fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 ${backdropClassName}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                >
                    <motion.div
                        ref={panelRef}
                        role="dialog"
                        aria-modal="true"
                        aria-label={label}
                        tabIndex={-1}
                        className={`relative outline-none ${className}`}
                        initial={{ opacity: 0, scale: 0.96, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 16 }}
                        transition={{ type: "spring", stiffness: 260, damping: 26 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    )
}

export default Dialog
