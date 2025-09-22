"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"

const AnimatedCounter = ({ end, duration = 2 }) => {
    const [count, setCount] = useState(0)
    const countRef = useRef(null)
    const isInView = useInView(countRef, { once: true })

    useEffect(() => {
        if (isInView) {
            let startTime
            const animate = (currentTime) => {
                if (!startTime) startTime = currentTime
                const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)

                setCount(Math.floor(progress * end))

                if (progress < 1) {
                    requestAnimationFrame(animate)
                }
            }
            requestAnimationFrame(animate)
        }
    }, [isInView, end, duration])

    return <span ref={countRef}>{count}</span>
}

export default function MetricsSection() {
    const metrics = [
        {
            number: 150,
            suffix: "+",
            label: "Projects Completed",
            description: "Successful digital solutions delivered",
        },
        {
            number: 200,
            suffix: "+",
            label: "Happy Customers",
            description: "Businesses transformed digitally",
        },
        {
            number: 8,
            suffix: "+",
            label: "Years Experience",
            description: "In digital solutions & technology",
        },
        {
            number: 15,
            suffix: "+",
            label: "Team Members",
            description: "Expert developers & consultants",
        },
    ]

    return (
        <section className="py-20 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-primary rounded-full py-10">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="text-center px-8 rounded-2xltransition-all duration-300 border-r"
                        >
                            <div className="mb-4">
                                <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100">
                                    <AnimatedCounter end={metric.number} />
                                    {metric.suffix}
                                </span>
                            </div>
                            <h3 className="text-lg text-gray-200 font-semibold text-foreground mb-2">{metric.label}</h3>
                            <p className="text-sm text-gray-300">{metric.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
