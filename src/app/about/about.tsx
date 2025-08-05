import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Calendar, Mail, Phone, Globe } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">About Me</h1>

        {/* Personal Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-12 w-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl">
                YK
              </div>
              Yash Kerkar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>yash.kerkar@email.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>Mumbai, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <span>Available for Remote Work</span>
              </div>
            </div>
            <p className="text-muted-foreground">
              Experienced Python web developer with a passion for creating efficient, scalable web applications. I enjoy
              solving complex problems and learning new technologies to deliver high-quality solutions.
            </p>
          </CardContent>
        </Card>

        {/* Experience */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Professional Experience</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">Senior Python Developer</h3>
                  <p className="text-muted-foreground">Tech Solutions Inc.</p>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  2022 - Present
                </div>
              </div>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Developed and maintained web applications using Django and Flask</li>
                <li>Implemented RESTful APIs serving 10k+ daily requests</li>
                <li>Optimized database queries reducing response time by 40%</li>
                <li>Led a team of 3 junior developers</li>
              </ul>
            </div>

            <Separator />

            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">Python Developer</h3>
                  <p className="text-muted-foreground">StartupXYZ</p>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  2020 - 2022
                </div>
              </div>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Built web applications from scratch using Python and JavaScript</li>
                <li>Integrated third-party APIs and payment gateways</li>
                <li>Implemented automated testing and CI/CD pipelines</li>
                <li>Collaborated with cross-functional teams in agile environment</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Education</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">Bachelor of Computer Science</h3>
                <p className="text-muted-foreground">University of Mumbai</p>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                2016 - 2020
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Graduated with First Class Honours. Specialized in web development and database management.
            </p>
          </CardContent>
        </Card>

        {/* Technical Skills */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Technical Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Programming Languages</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">JavaScript</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                  <Badge variant="secondary">SQL</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Frameworks & Libraries</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Django</Badge>
                  <Badge variant="secondary">Flask</Badge>
                  <Badge variant="secondary">FastAPI</Badge>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Next.js</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Databases</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">PostgreSQL</Badge>
                  <Badge variant="secondary">MongoDB</Badge>
                  <Badge variant="secondary">Redis</Badge>
                  <Badge variant="secondary">MySQL</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Tools & Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Docker</Badge>
                  <Badge variant="secondary">AWS</Badge>
                  <Badge variant="secondary">Git</Badge>
                  <Badge variant="secondary">Linux</Badge>
                  <Badge variant="secondary">Nginx</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card>
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">AWS Certified Developer - Associate</span>
                <span className="text-sm text-muted-foreground">2023</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Python Institute - PCAP Certification</span>
                <span className="text-sm text-muted-foreground">2021</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">MongoDB Certified Developer</span>
                <span className="text-sm text-muted-foreground">2022</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
