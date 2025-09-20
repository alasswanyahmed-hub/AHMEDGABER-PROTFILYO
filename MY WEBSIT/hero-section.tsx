"use client"

import { Button } from "@/components/ui/button"
import { ThreeScene } from "@/components/three-scene"

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
                Hi, I'm{" "}
                <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Ahmed Gaber
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground text-balance">
                A freelancer specializing in <span className="text-foreground font-semibold">Website Design</span>,{" "}
                <span className="text-foreground font-semibold">Landing Pages</span>, and{" "}
                <span className="text-foreground font-semibold">App Development</span>.
              </p>
              <p className="text-lg text-muted-foreground max-w-2xl text-pretty">
                Delivering modern, high-converting digital products that help businesses grow and succeed in the digital
                landscape.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => scrollToSection("portfolio")}
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                onClick={() => scrollToSection("contact")}
              >
                Get in Touch
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">3+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right side - 3D Scene */}
          <div className="relative">
            <div className="relative z-10">
              <ThreeScene className="w-full h-96 lg:h-[500px]" fallbackImage="/modern-web-development.png" />
            </div>

            {/* Floating elements */}
            <div className="absolute top-10 right-10 w-20 h-20 bg-primary/20 rounded-full animate-float" />
            <div
              className="absolute bottom-20 left-10 w-16 h-16 bg-accent/20 rounded-lg animate-float"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute top-1/2 right-0 w-12 h-12 bg-secondary/30 rounded-full animate-float"
              style={{ animationDelay: "2s" }}
            />

            {/* Code snippets floating */}
            <div
              className="absolute top-20 left-0 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 animate-float"
              style={{ animationDelay: "0.5s" }}
            >
              <code className="text-xs text-primary font-mono">{"<div className='hero' />"}</code>
            </div>
            <div
              className="absolute bottom-10 right-20 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 animate-float"
              style={{ animationDelay: "1.5s" }}
            >
              <code className="text-xs text-accent font-mono">{"const app = () => {}"}</code>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
