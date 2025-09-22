"use client"

import { motion } from "framer-motion"

const WorkingProcess = () => {
    const steps = [
        {
            number: "01",
            title: "Consultation & Analysis",
            description:
                "We start by understanding your business needs, challenges, and goals to create the perfect digital solution.",
            color: "border-primary",
        },
        {
            number: "02",
            title: "Strategy & Planning",
            description:
                "Our team develops a comprehensive strategy and detailed project roadmap tailored to your specific requirements.",
            color: "border-primary",
        },
        {
            number: "03",
            title: "Development & Implementation",
            description:
                "We build your solution using cutting-edge technology, keeping you updated throughout the development process.",
            color: "border-primary",
        },
        {
            number: "04",
            title: "Testing & Launch",
            description:
                "Rigorous testing ensures quality, followed by smooth deployment and comprehensive staff training for success.",
            color: "border-orange-500",
        },
    ]

    return (
        <section className="py-20 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary font-semibold text-lg mb-4 block">How We Work</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                            Smart & Effective <span className="text-primary">Solutions</span>
                        </h2>
                        <p className="text-xl text-muted-foreground text-pretty">
                            Our proven methodology ensures every project delivers exceptional results. From initial consultation to
                            final launch, we work closely with you to transform your business with the right digital tools.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <img
                            src="/feature/feature.jpg"
                            alt="P Digital Solutions Team Collaboration"
                            className="w-full h-80 rounded-2xl shadow-2xl object-cover"
                        />
                        <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
                    </motion.div>
                </div>

                {/* Process Steps */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="relative"
                        >
                            <div className="bg-muted/30 p-8 rounded-2xl h-full relative flex flex-col justify-between cursor-pointer">
                                <img src="/graphics/icon-20.png" className="absolute top-0 right-0" />
                                <div>
                                    <div className="text-6xl font-bold text-primary/20 mb-4">{step.number}</div>
                                    <h3 className="text-xl font-bold text-foreground mb-4">{step.title}</h3>
                                    <p className="text-muted-foreground mb-6">{step.description}</p>
                                </div>
                                <div className={`h-1 w-full border-b-4 border-primary hover:border-secondary rounded-full`}></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WorkingProcess
