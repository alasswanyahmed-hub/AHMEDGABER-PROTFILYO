"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProjectModal } from "@/components/project-modal"

const projects = [
  {
    id: "burgerpoint",
    title: "BurgerPoint – Fast Food Website",
    description:
      "Modern restaurant website with interactive menu, online ordering UX, and food gallery featuring appetizing visuals.",
    category: "Website",
    image: "/modern-restaurant-website-with-burger-menu.jpg",
    technologies: ["React", "Next.js", "Tailwind CSS", "Stripe API"],
    features: ["Interactive Menu", "Online Ordering", "Food Gallery", "Responsive Design"],
    mockups: [
      "/restaurant-website-desktop-mockup.jpg",
      "/restaurant-mobile-app-mockup.jpg",
      "/restaurant-menu-interface.jpg",
    ],
  },
  {
    id: "bright-marketing",
    title: "Bright Marketing – Agency Website",
    description:
      "Corporate site showcasing agency services and campaign case studies with animated data visualizations.",
    category: "Website",
    image: "/modern-marketing-agency-website.jpg",
    technologies: ["Vue.js", "Nuxt.js", "GSAP", "Chart.js"],
    features: ["Case Studies", "Service Showcase", "Animated Charts", "Contact Forms"],
    mockups: [
      "/marketing-agency-website-desktop.jpg",
      "/marketing-agency-mobile-site.jpg",
      "/marketing-dashboard-interface.png",
    ],
  },
  {
    id: "easyhome",
    title: "EasyHome – Real Estate Mobile App",
    description: "Real estate browsing app with listing cards, interactive map view, and advanced property filters.",
    category: "Mobile App",
    image: "/real-estate-app-interface.png",
    technologies: ["React Native", "Firebase", "Google Maps API", "Redux"],
    features: ["Property Listings", "Map Integration", "Advanced Filters", "Favorites System"],
    mockups: ["/real-estate-app-home-screen.jpg", "/real-estate-app-map-view.jpg", "/real-estate-property-details.jpg"],
  },
  {
    id: "stylecart",
    title: "StyleCart – Fashion eCommerce Website",
    description:
      "eCommerce store with product galleries, variant selection, and streamlined checkout flow for fashion retail.",
    category: "eCommerce",
    image: "/fashion-ecommerce-website.png",
    technologies: ["React", "Node.js", "MongoDB", "Shopify API"],
    features: ["Product Catalog", "Variant Selection", "Shopping Cart", "Payment Integration"],
    mockups: [
      "/fashion-ecommerce-desktop-site.jpg",
      "/fashion-ecommerce-mobile-app.jpg",
      "/fashion-product-page-design.jpg",
    ],
  },
  {
    id: "learnx",
    title: "LearnX – Online Course Landing Page",
    description:
      "Landing page for online learning platform with course highlights, instructor profiles, and signup conversion optimization.",
    category: "Landing Page",
    image: "/online-learning-course-landing-page.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript", "Mailchimp API"],
    features: ["Course Showcase", "Instructor Profiles", "Signup Forms", "Video Integration"],
    mockups: [
      "/online-course-landing-page-desktop.jpg",
      "/placeholder.svg?height=800&width=400",
      "/placeholder.svg?height=500&width=700",
    ],
  },
  {
    id: "techfix",
    title: "TechFix – IT Solutions Website",
    description:
      "Corporate IT solutions site with service breakdown, team showcase, and quote request system for B2B clients.",
    category: "Website",
    image: "/it-solutions-corporate-website.jpg",
    technologies: ["WordPress", "PHP", "MySQL", "Contact Form 7"],
    features: ["Service Pages", "Team Profiles", "Quote System", "Case Studies"],
    mockups: [
      "/it-solutions-desktop-website.jpg",
      "/it-solutions-mobile-responsive.jpg",
      "/it-solutions-services-page.jpg",
    ],
  },
]

const categories = ["All", "Website", "Mobile App", "eCommerce", "Landing Page"]

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  const filteredProjects =
    selectedCategory === "All" ? projects : projects.filter((project) => project.category === selectedCategory)

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            My <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A showcase of professional projects demonstrating modern design and development capabilities
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="px-6 py-2"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-border/50"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="secondary" size="sm">
                    View Project
                  </Button>
                </div>
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{project.category}</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-balance">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.technologies.length - 3} more
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <ProjectModal project={selectedProject} isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </div>
    </section>
  )
}
