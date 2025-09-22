"use client"

import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, Star, Users, Award, Zap } from "lucide-react"
import ScrollingText from "./components/ScrollingText"
import MetricsSection from "./components/MetricsSection"
import ProjectsSection from "./components/ProjectsSection"
import WorkingProcess from "./components/WorkingProcess"
import ServicesSection from "../../components/services/ServicesSection"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                  People's Choice for Digital Excellence
                </span>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                  Transform Your Business with
                  <span className="text-primary"> Digital Solutions</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 text-pretty">
                  Knowledge is light, and business thrives with the right tools. P Digital Solutions gives you both -
                  cutting-edge technology and expert guidance.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  Get Started Today
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border border-border text-foreground px-8 py-4 rounded-lg font-semibold hover:bg-muted transition-colors"
                >
                  View Our Work
                </motion.button>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background"></div>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">100+ Happy Clients</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">4.9/5 Rating</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src="/home/home-image.png"
                  alt="P Digital Solutions Team"
                  className="w-full h-auto rounded-2xl transform scale-x-[-1]"
                />
              </div>
              <img src="/home/graphics/list-shape.png" className="absolute top-1/3 right-10 z-11" />
              <img src="/home/graphics/light-shape.png" className="absolute top-1/9 right-1/3 z-11 h-20 w-20" />
              <img src="/home/graphics/pie-chart-shape.png" className="absolute top-1/3 -left-10 z-11" />
              <img src="/home/graphics/calender-shape.png" className="absolute bottom-0 left-15 z-11 h-20 w-20" />
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <ScrollingText />

      {/* Services Section */}
      <ServicesSection />

      <MetricsSection />
      <ProjectsSection />

      {/* POS Systems Section */}
      <section id="pos-systems" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Smart POS Systems for Modern Businesses
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Our custom POS systems are trusted by pharmacies, supermarkets, hotels, salons, and retail shops across
                Kenya.
              </p>

              <div className="space-y-6 mb-8">
                {[
                  "Track sales and inventory in real-time",
                  "Generate detailed reports & business analytics",
                  "Multi-user access with secure login",
                  "Supports multiple payment options",
                  "Works with barcode scanners and receipt printers",
                ].map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors"
              >
                Request Demo
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/pos/pos-image.png"
                alt="POS System Interface"
                className="w-full h-auto rounded-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>


      <WorkingProcess />

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Why Choose P Digital Solutions?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: "Trusted by Businesses",
                description: "Across industries, from retail to hospitality",
              },
              {
                icon: Award,
                title: "High-Quality Solutions",
                description: "Future-ready technology that scales with you",
              },
              {
                icon: Zap,
                title: "Easy-to-Use Designs",
                description: "Powerful functionality with intuitive interfaces",
              },
              {
                icon: CheckCircle,
                title: "Fast & Reliable",
                description: "Quick delivery and ongoing support",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Get in touch with us today and let's discuss how we can help you achieve digital excellence.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-card p-8 rounded-2xl shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-4">Call Us</h3>
              <p className="text-muted-foreground mb-4">Ready to help you anytime</p>
              <p className="text-primary font-semibold">+254 727 571 357</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✉️</span>
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-4">Email Us</h3>
              <p className="text-muted-foreground mb-4">Send us your requirements</p>
              <p className="text-primary font-semibold">info@pdigitalsolutions.co.ke</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card p-8 rounded-2xl shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📍</span>
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-4">Visit Us</h3>
              <p className="text-muted-foreground mb-4">Come see us in person</p>
              <p className="text-primary font-semibold">
                Ground Fr, Shop 17
                <br />
                Andulus Shopping Center, Eastleigh
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
