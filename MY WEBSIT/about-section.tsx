"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skills = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Vue.js", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "PHP", "Python", "Express.js", "MongoDB", "MySQL", "Firebase"],
  Mobile: ["React Native", "Flutter", "iOS", "Android", "Cross-Platform"],
  Tools: ["Git", "Figma", "Adobe XD", "VS Code", "Docker", "AWS", "Vercel"],
}

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            About <span className="text-primary">Ahmed Gaber</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Passionate freelancer dedicated to building modern digital solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground text-pretty">
                I'm Ahmed Gaber, a passionate freelancer dedicated to building modern websites, landing pages, and
                mobile apps that help businesses grow. I focus on clean UI/UX, reliable code, and quick delivery.
              </p>
              <p className="text-muted-foreground text-pretty">
                With over 3 years of experience in web and mobile development, I've helped numerous businesses establish
                their digital presence and achieve their goals through innovative technology solutions.
              </p>
              <p className="text-muted-foreground text-pretty">
                My approach combines modern design principles with robust development practices to create digital
                products that not only look great but also perform exceptionally well across all devices and platforms.
              </p>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Technical Skills</h3>
              {Object.entries(skills).map(([category, skillList]) => (
                <div key={category} className="space-y-2">
                  <h4 className="text-sm font-medium text-primary">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">3+</div>
                <div className="text-sm text-muted-foreground">Years</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right side - Certificate */}
          <div className="flex justify-center">
            <Card className="w-full max-w-md bg-gradient-to-br from-card to-secondary/20 border-2 border-primary/20 shadow-xl">
              <CardContent className="p-8 text-center space-y-6">
                {/* Certificate Header */}
                <div className="space-y-2">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-primary">Certificate of Completion</h3>
                  <div className="h-px bg-border w-full" />
                </div>

                {/* Certificate Body */}
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">This certifies that</p>
                  <h2 className="text-2xl font-bold text-foreground">Ahmed Gaber</h2>
                  <p className="text-sm text-muted-foreground">
                    has successfully completed the comprehensive course in
                  </p>
                  <h3 className="text-lg font-semibold text-primary">Web & Mobile Development</h3>
                  <p className="text-sm text-muted-foreground">
                    demonstrating proficiency in modern development practices
                  </p>
                </div>

                {/* Certificate Footer */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">Issued by</p>
                  <p className="text-sm font-semibold text-foreground">Certified Web Training</p>
                  <p className="text-xs text-muted-foreground">Professional Development Institute</p>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/30" />
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/30" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/30" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/30" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
