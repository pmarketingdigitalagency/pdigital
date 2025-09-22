"use client"

import { motion } from "framer-motion"

export default function ScrollingText() {
  const scrollingText =
    "BUILDING DIGITAL DREAMS • TRANSFORMING BUSINESSES • INNOVATIVE SOLUTIONS • TRUSTED PARTNERS • PEOPLE'S CHOICE FOR DIGITAL EXCELLENCE • "

  return (
    <div className="py-6 overflow-hidden bg-background border-y border-border/20">
      <motion.div
        className="whitespace-nowrap"
        animate={{
          x: [0, -2000],
        }}
        transition={{
          x: {
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            duration: 100,
            ease: "linear",
          },
        }}
      >
        <span className="text-6xl md:text-8xl lg:text-6xl font-bold text-muted-foreground/10 select-none">
          {scrollingText.repeat(3)}
        </span>
      </motion.div>
    </div>
  )
}
