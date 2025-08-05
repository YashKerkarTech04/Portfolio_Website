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
                <span>kerkaryash5@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>+91 8888748225</span>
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
              I’m Yash Kerkar, a student currently pursuing a Bachelor of Engineering (B.E.) in Artificial Intelligence and Data Science at Vidyavardhini's College of Engineering and
               Technology. I am passionate about Web Development and Data Science, and enjoy creating innovative solutions. I am skilled in programming languages like JavaScript 
               and Python, which I use to build efficient web applications. I also hold a Diploma in Computer Engineering from Vidyavardhini's Bhausaheb Vartak Polytechnic, 
               completed in 2023. I am excited to use my skills and knowledge to contribute to the tech industry and make a positive impact through technology.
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
                  <h3 className="font-semibold">Data Science Intern</h3>
                  <p className="text-muted-foreground">Acmegrade, Bangalore</p>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Dec 2023 - Feb 2024
                </div>
              </div>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Worked on real-world datasets involving data cleaning, visualization, and predictive modeling</li>
                <li>Utilized Python libraries such as NumPy, pandas, and scikit-learn</li>
                <li>Gained hands-on experience with Exploratory Data Analysis (EDA), regression models, and clustering techniques</li>
                <li>Completed weekly assignments & a capstone project focused on solving business problems using data science techniques</li>
              </ul>
            </div>

            <Separator />

            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">Web Development Intern</h3>
                  <p className="text-muted-foreground">Globreach India, Vasai</p>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  July 2022 - Aug 2022
                </div>
              </div>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Built real estate and travel websites using HTML, CSS, JavaScript, and Bootstrap</li>
                <li>Gained practical experience in front-end design and responsive layout development</li>
                <li>Improved skills in UI development, web page structuring, and cross-device compatibility</li>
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
                <h3 className="font-semibold">Bachelor's of Engineering in Artificial Intellignece & Data Science</h3>
                <p className="text-muted-foreground">Vidyavardhini's College of Engineering & Technology</p>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                2023 - Present
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Graduated with First Class Honours. Specialized in web development and database management.
            </p>
          </CardContent>

          <CardContent>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">Diploma in Computer Engineering</h3>
                <p className="text-muted-foreground">Vidyavardhini's Bhausaheb Vartak Polytechnic</p>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                2020 - 2023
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
                  <Badge variant="secondary">C</Badge>
                  <Badge variant="secondary">SQL</Badge>
                  <Badge variant="secondary">Java</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Frameworks & Libraries</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Django</Badge>
                  <Badge variant="secondary">Flask</Badge>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Next.js</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Databases</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">MySQL</Badge>
                  <Badge variant="secondary">Oracle</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Tools & Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">VS Code</Badge>
                  <Badge variant="secondary">AWS</Badge>
                  <Badge variant="secondary">Git</Badge>
                  <Badge variant="secondary">Linux</Badge>
                  <Badge variant="secondary">IntelliJ Idea</Badge>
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
                <span className="font-medium">Runner-Up in College at Project Showcase Competition </span>
                <span className="text-sm text-muted-foreground">2025</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Data Science Intern Certified</span>
                <span className="text-sm text-muted-foreground">2024</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Globreach Intern Certified Web Developer</span>
                <span className="text-sm text-muted-foreground">2022</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
