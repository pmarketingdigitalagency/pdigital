"use client"

import { useState, useEffect } from "react"
import { Menu, X, Phone, Mail, MapPin, Monitor, Smartphone, TrendingUp, Search, Share2, Cog } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "POS Systems", href: "/#pos-systems" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ]

  const services = [
    { icon: Monitor, name: "Web Development" },
    { icon: Cog, name: "POS Systems" },
    { icon: TrendingUp, name: "Digital Marketing" },
    { icon: Search, name: "SEO Services" },
    { icon: Share2, name: "Social Media" },
    { icon: Smartphone, name: "Mobile Apps" },
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsSidebarOpen(false)
  }

  return (
    <>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white shadow-lg rounded-b-lg">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
              <img src="/LOGO-WEB.png" alt="" className="h-10" />
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-foreground hover:text-primary transition-colors duration-200 font-medium relative group cursor-pointer"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Hamburger Menu */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors duration-200"
            >
              {isSidebarOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsSidebarOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 bg-sidebar border-l border-sidebar-border z-50 overflow-y-auto"
            >
              <div className="p-6">
                {/* Sidebar Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-sidebar-primary rounded-lg flex items-center justify-center">
                      <span className="text-sidebar-primary-foreground font-bold text-xl">P</span>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-sidebar-foreground">P Digital Solutions</h2>
                      <p className="text-sm text-muted-foreground">Digital Excellence</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-2 rounded-lg hover:bg-sidebar-accent/20 transition-colors"
                  >
                    <X className="w-5 h-5 text-sidebar-foreground" />
                  </button>
                </div>

                {/* Navigation Links */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Navigation
                  </h3>
                  <div className="space-y-2">
                    {navLinks.map((link) => (
                      <button
                        key={link.name}
                        onClick={() => scrollToSection(link.href)}
                        className="w-full text-left px-4 py-3 rounded-lg hover:bg-sidebar-accent/20 text-sidebar-foreground font-medium transition-colors duration-200"
                      >
                        {link.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Services Grid */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Our Services
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {services.map((service, index) => (
                      <motion.div
                        key={service.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-lg bg-card hover:bg-sidebar-accent/20 transition-colors cursor-pointer group"
                      >
                        <service.icon className="w-6 h-6 text-sidebar-primary mb-2 group-hover:scale-110 transition-transform" />
                        <p className="text-sm font-medium text-sidebar-foreground">{service.name}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Business Images Grid */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Our Work
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square rounded-lg bg-muted overflow-hidden">
                        <img
                          src={`/business-.png?height=120&width=120&query=business-${i === 1 ? "pos-system" : i === 2 ? "web-development" : i === 3 ? "digital-marketing" : "mobile-app"}`}
                          alt={`Business solution ${i}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="border-t border-sidebar-border pt-6">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Contact Info
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-sidebar-primary" />
                      <div>
                        <p className="text-sm font-medium text-sidebar-foreground">+254 727 571 357</p>
                        <p className="text-xs text-muted-foreground">Call us anytime</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-sidebar-primary" />
                      <div>
                        <p className="text-sm font-medium text-sidebar-foreground">info@pdigitalsolutions.co.ke</p>
                        <p className="text-xs text-muted-foreground">Send us an email</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-sidebar-primary" />
                      <div>
                        <p className="text-sm font-medium text-sidebar-foreground">Ground Fr, Shop 17</p>
                        <p className="text-xs text-muted-foreground">Andulus Shopping Center, Eastleigh</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
