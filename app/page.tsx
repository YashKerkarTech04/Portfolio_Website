import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, Download } from "lucide-react"
import Link from "next/link"

const skills = [
  "Python",
  "Django",
  "Flask",
  "FastAPI",
  "JavaScript",
  "C",
  "SQL",
  "React.js",
  "Next.js",
  "HTML",
  "CSS",
  "Git",
  "AWS",
  "Linux",
]

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            I am <span className="text-primary">Yash Kerkar</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">Software Engineer</p>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Passionate about creating robust web applications and scalable backend solutions. I specialize in Python
            frameworks and modern web technologies to bring ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Get In Touch</Link>
            </Button>
            <Button variant="outline" size="lg">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Button>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Skills & Technologies</h2>
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-wrap gap-3 justify-center">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm py-2 px-4">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Connect With Me</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Github className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">GitHub</h3>
                <p className="text-muted-foreground mb-4">Check out my projects</p>
                <Button variant="outline" asChild>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    View Profile
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Linkedin className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">LinkedIn</h3>
                <p className="text-muted-foreground mb-4">Professional network</p>
                <Button variant="outline" asChild>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    Connect
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Mail className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-muted-foreground mb-4">Let's discuss opportunities</p>
                <Button variant="outline" asChild>
                  <Link href="/contact">Send Message</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
