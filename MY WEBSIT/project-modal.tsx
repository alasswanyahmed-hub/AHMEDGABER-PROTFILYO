"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, ExternalLink, Github } from "lucide-react"

interface Project {
  id: string
  title: string
  description: string
  category: string
  image: string
  technologies: string[]
  features: string[]
  mockups: string[]
}

interface ProjectModalProps {
  project: Project
  isOpen: boolean
  onClose: () => void
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-2xl font-bold text-balance">{project.title}</DialogTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Main Image */}
          <div className="relative overflow-hidden rounded-lg">
            <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full h-64 object-cover" />
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{project.category}</Badge>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Project Overview</h3>
            <p className="text-muted-foreground text-pretty">{project.description}</p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Key Features</h3>
            <div className="grid md:grid-cols-2 gap-2">
              {project.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Mockups */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Project Mockups</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.mockups.map((mockup, index) => (
                <div key={index} className="relative overflow-hidden rounded-lg border border-border">
                  <img
                    src={mockup || "/placeholder.svg"}
                    alt={`${project.title} mockup ${index + 1}`}
                    className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4 border-t border-border">
            <Button className="flex items-center gap-2" disabled>
              <ExternalLink className="h-4 w-4" />
              Live Demo (Sample Project)
            </Button>
            <Button variant="outline" className="flex items-center gap-2 bg-transparent" disabled>
              <Github className="h-4 w-4" />
              View Code (Sample Project)
            </Button>
          </div>

          <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
            <strong>Note:</strong> This is a sample portfolio project created for demonstration purposes. It showcases
            design and development capabilities but does not represent actual client work.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
