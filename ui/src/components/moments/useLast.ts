import { useState } from "react"

/**
 * Remembers the last non-null value, so a dialog can keep showing its content
 * while its exit animation plays after the value is cleared.
 */
export function useLast<T>(value: T | null): T | null {
    const [last, setLast] = useState(value)
    if (value !== null && value !== last) setLast(value)
    return value ?? last
}
