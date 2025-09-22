import { Monitor, ShoppingCart, Megaphone, Settings, Smartphone, Users } from "lucide-react"

export const servicesData = [
  {
    id: "custom-pos-systems",
    title: "Custom POS Systems",
    shortDescription:
      "Smart POS systems with real-time inventory tracking, multi-user access, and seamless hardware integration.",
    longDescription:
      "Our custom Point of Sale systems are designed specifically for modern businesses in Kenya. Whether you run a pharmacy, supermarket, hotel, salon, or retail shop, our POS solutions provide comprehensive business management with real-time inventory tracking, detailed analytics, and seamless integration with barcode scanners, cash drawers, and receipt printers. Each system is tailored to your specific business needs with multi-user access, secure login, and support for multiple payment methods including cash, card, and mobile money.",
    icon: ShoppingCart,
    image: "/services/pos-system.jpg",
    features: [
      "Real-time Analytics",
      "Multi-payment Support",
      "Inventory Management",
      "Barcode Scanner Integration",
      "Receipt Printer Support",
      "Multi-user Access",
      "Secure Login System",
      "Mobile Money Integration",
    ],
    industries: ["Pharmacy", "Supermarkets", "Hotels", "Salons", "Retail Shops", "Auto Spares"],
    deliveryTime: "2-4 weeks",
    support: "24/7 Technical Support",
    training: "Complete Staff Training Included",
  },
  {
    id: "web-development",
    title: "Web Development",
    shortDescription: "Modern, responsive websites that convert visitors into customers and grow your business online.",
    longDescription:
      "Transform your online presence with our professional web development services. We create stunning, responsive websites that not only look great but also drive results. Our websites are built with modern technologies, optimized for search engines, and designed to convert visitors into customers. From simple business websites to complex e-commerce platforms, we deliver solutions that help your business thrive in the digital world.",
    icon: Monitor,
    image: "/services/web-development.jpg",
    features: [
      "Responsive Design",
      "SEO Optimized",
      "Fast Loading",
      "Mobile-First Approach",
      "Content Management System",
      "E-commerce Integration",
      "Social Media Integration",
      "Analytics Setup",
    ],
    industries: ["All Business Types", "E-commerce", "Corporate", "Non-Profit", "Personal Brands"],
    deliveryTime: "3-6 weeks",
    support: "1 Year Free Maintenance",
    training: "Website Management Training",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortDescription:
      "Comprehensive digital marketing strategies to increase your online presence and drive more sales.",
    longDescription:
      "Boost your business with our comprehensive digital marketing services. We help you reach your target audience through strategic social media marketing, search engine optimization, content creation, and online advertising. Our data-driven approach ensures maximum ROI on your marketing investment while building a strong online brand presence that drives sustainable growth.",
    icon: Megaphone,
    image: "/services/digital-marketing.jpg",
    features: [
      "Social Media Marketing",
      "SEO Services",
      "Content Strategy",
      "Google Ads Management",
      "Facebook & Instagram Ads",
      "Email Marketing",
      "Brand Development",
      "Analytics & Reporting",
    ],
    industries: ["Retail", "Hospitality", "Healthcare", "Education", "Professional Services"],
    deliveryTime: "Ongoing Service",
    support: "Monthly Strategy Reviews",
    training: "Digital Marketing Workshops",
  },
  {
    id: "management-systems",
    title: "Management Systems",
    shortDescription: "Custom business management solutions for schools, properties, events, and more.",
    longDescription:
      "Streamline your operations with our custom management systems. We develop tailored solutions for various industries including school management systems, property management platforms, event booking systems, transport logistics, and human resource management. Each system is designed to automate your processes, improve efficiency, and provide valuable insights into your business operations.",
    icon: Settings,
    image: "/services/management-systems.jpg",
    features: [
      "Custom Solutions",
      "User Training",
      "24/7 Support",
      "Data Analytics",
      "Multi-user Access",
      "Cloud-based Solutions",
      "Mobile Access",
      "Integration Capabilities",
    ],
    industries: ["Schools", "Property Management", "Event Management", "Transport", "HR Management", "ISP"],
    deliveryTime: "4-8 weeks",
    support: "Ongoing Technical Support",
    training: "Comprehensive User Training",
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    shortDescription:
      "Native and cross-platform mobile applications that put your business in your customers' pockets.",
    longDescription:
      "Reach your customers wherever they are with our mobile app development services. We create both native iOS and Android applications as well as cross-platform solutions that provide seamless user experiences. Our apps are designed with user-friendly interfaces, robust security features, and fast performance to ensure your customers have the best possible experience with your brand.",
    icon: Smartphone,
    image: "/services/mobile-apps.jpg",
    features: [
      "iOS & Android",
      "User-Friendly",
      "Secure & Fast",
      "Push Notifications",
      "Offline Functionality",
      "Payment Integration",
      "Social Media Integration",
      "Analytics Integration",
    ],
    industries: ["E-commerce", "Food Delivery", "Healthcare", "Education", "Finance", "Entertainment"],
    deliveryTime: "6-12 weeks",
    support: "App Store Submission Support",
    training: "App Management Training",
  },
  {
    id: "business-consulting",
    title: "Business Consulting",
    shortDescription: "Expert guidance to help you choose the right digital tools and strategies for your business.",
    longDescription:
      "Navigate the digital landscape with confidence through our expert business consulting services. We provide strategic guidance to help you make informed decisions about technology adoption, digital transformation, and growth strategies. Our consultants work closely with you to understand your business goals and recommend the most effective digital solutions to achieve them.",
    icon: Users,
    image: "/services/business-consulting.jpg",
    features: [
      "Strategic Planning",
      "Technology Audit",
      "Growth Strategies",
      "Digital Transformation",
      "Process Optimization",
      "ROI Analysis",
      "Market Research",
      "Implementation Roadmap",
    ],
    industries: ["All Business Sectors", "Startups", "SMEs", "Corporations", "Non-Profits"],
    deliveryTime: "2-4 weeks",
    support: "Follow-up Consultations",
    training: "Strategy Implementation Guidance",
  },
]

// Additional service categories for detailed pages
export const serviceCategories = {
  "pos-systems": {
    title: "POS Systems",
    description: "Complete point of sale solutions for various business types",
    services: ["custom-pos-systems"],
  },
  "web-solutions": {
    title: "Web Solutions",
    description: "Comprehensive web development and digital presence services",
    services: ["web-development", "digital-marketing"],
  },
  "business-systems": {
    title: "Business Systems",
    description: "Custom management and operational systems",
    services: ["management-systems", "business-consulting"],
  },
  "mobile-solutions": {
    title: "Mobile Solutions",
    description: "Mobile applications and mobile-first experiences",
    services: ["mobile-apps"],
  },
}
