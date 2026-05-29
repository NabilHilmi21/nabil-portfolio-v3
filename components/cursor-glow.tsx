"use client"

import { useEffect } from "react"
import {
    motion,
    useMotionValue,
} from "motion/react"

export default function CursorGlow() {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }

        window.addEventListener("mousemove", handleMouseMove)

        return () => {
            window.removeEventListener(
                "mousemove",
                handleMouseMove
            )
        }
    }, [mouseX, mouseY])

    return (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            <motion.div
                style={{
                    left: mouseX,
                    top: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                className="
                    absolute
                    h-[300px]
                    w-[300px]
                    rounded-full
                    bg-white/[0.035]
                    blur-3xl
                "
            />
        </div>
    )
}
