"use client"

import { motion } from "framer-motion"

export default function ProjectsSection() {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
    {
      title: "Restaurant POS System",
      category: "Management Systems",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
    {
      title: "Digital Marketing Campaign",
      category: "Digital Marketing",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
    {
      title: "Mobile Banking App",
      category: "Mobile Development",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
    {
      title: "Restaurant POS System",
      category: "Management Systems",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
    {
      title: "Digital Marketing Campaign",
      category: "Digital Marketing",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
    {
      title: "Mobile Banking App",
      category: "Mobile Development",
      image: "/portfolio/placeholder.png", // Leave blank for user to add
    },
  ]

  return (
    <section className="py-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Explore Latest <span className="text-primary">Case Studies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Discover how we've helped businesses across Kenya transform their operations with innovative digital
            solutions and cutting-edge technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-muted cursor-pointer"
            >
              {/* Placeholder for project image */}
              <img src={project.image} className="absolute inset-0 h-full object-cover bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="bg-card/95 backdrop-blur-sm rounded-xl p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-bold text-card-foreground mb-2 text-balance">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.category}</p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
