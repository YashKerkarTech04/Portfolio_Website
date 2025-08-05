import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Calendar, Users } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "Royal Estate: A Real Estate Platform",
    description:
      "A dynamic real estate platform built with HTML, CSS, JavaScript, and PHP. It allows sellers to register, log in, and list properties, while buyers can browse listings and send alerts. Features include a user-friendly interface and secure authentication.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap","XAMPP"],
    category: "Full Stack",
    duration: "3 months",
    team: "4 developers",
    features: [
      "User-friendly interface for seamless navigation",
      "Seller authentication with secure login and registration",
      "Property listing functionality for sellers",
      "Buyers can send alerts or inquiries for properties they are interested in",
      "Browse and search options for buyers",
      "Basic database connectivity for managing user and property data",
    ],
    demoUrl: "https://demo-ecommerce.example.com",
    githubUrl: "https://github.com/YashKerkarTech04/RoyalEstateWebsite",
    status: "Completed",
  },
  {
    id: 2,
    title: "ParkVision: Smart Parking System using Web Technologies and OpenCV",
    description:"A smart parking system that uses OpenCV for real-time vehicle detection and tracking. It displays dynamic slot availability on a responsive web interface. The system enhances parking efficiency and reduces the need for manual monitoring.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["Python", "HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    category: "Backend",
    duration: "2 months",
    team: "2 developers",
    features: [
      "Real-time vehicle detection using OpenCV",
      "Dynamic slot availability updates on the web interface",
      "Web dashboard for parking lot monitoring",
      "User-friendly and responsive UI design",
      "Efficient slot management system to reduce congestion",
      "Email notifications after parking lot booking",
    ],
    demoUrl: "https://api-docs.taskmanager.example.com",
    githubUrl: "https://github.com/YashKerkarTech04/ParkVision-ComputerVision-based-Smart-Parking-System",
    status: "Completed",
  },
  {
    id: 3,
    title: "CommAI: Analyzing Human Communication Skills Through Text and Speech Interaction",
    description:
      "An AI-powered platform that evaluates user communication skills through text and speech using Gemini and Whisper. It scores inputs based on clarity, tone, grammar, and more, with fun interactive activities and real-time feedback.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["HTML","CSS","JavaScript","Python","Django","Gemini API","Open AI whisper","Gramformer"],
    category: "FullStack",
    duration: "4 months",
    team: "2 developers",
    features: [
      "Evaluates on 7 key parameters: clarity, tone, grammar, conciseness, engagement, vocabulary, and persuasiveness",
      "Fun interactive activities to improve communication",
      "Real-time feedback and scoring system",
      "Whisper model for accurate speech-to-text conversion",
      "Gramformer for grammar correction and suggestions",
      "Analytics dashboard",
    ],
    demoUrl: "https://cms-demo.example.com",
    githubUrl: "https://github.com/YashKerkarTech04/commai-django-Yash",
    status: "Completed",
  },
  {
    id: 4,
    title: "AgroUntech: Strengthening Agri Value Chain Linkages",
    description:"This project is a web application built with Flask that allows users and dealers to create accounts, log in, and manage their profiles. It serves as a platform to connect users with dealers, facilitating communication and interaction.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["HTML","CSS","JavaScript","Python","Flask","JSON","Werkzeug"],
    category: "FullStack",
    duration: "2.5 months",
    team: "3 developers",
    features: [
      "User and dealer account creation and authentication",
      "Profile management with the ability to upload profile pictures and documents",
      "Dashboards tailored for user and dealer profiles",
      "Responsive design for accessibility on various devices",
    ],
    demoUrl: "https://chat-demo.example.com",
    githubUrl: "https://github.com/aijadugar/Strengthening_Agri_Value_Chain_Linkages",
    status: "Completed",
  },
  {
    id: 5,
    title: "SpendWise: Smart Expense Tracker Web App",
    description: "SpendWise is a simple and secure web application that helps users track, categorize, and manage their daily expenses with ease. It offers insightful control over spending patterns through a clean and intuitive interface.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["HTML","CSS","JavaScript","PHP"],
    category: "Web App",
    duration: "2 months",
    team: "2 developers",
    features: [
      "User Authentication with secure login and registration",
      "Add, edit, and delete expenses with amount, date, and category",
      "Spending analysis for better financial awareness",
      "Responsive UI for a smooth user experience",
    ],
    demoUrl: "https://analytics-demo.example.com",
    githubUrl: "https://github.com/YashKerkarTech04/Expense-Tracker",
    status: "Completed",
  },
  {
    id: 6,
    title: "YARCoin: A Decentralized Reward & Reputation System for Academic Ecosystems",
    description: "YARCoin (YARC) is a blockchain-based reward and reputation system designed to gamify academic performance and incentivize student contributions. It enables teachers to bid for talented students, students to earn token-based rewards for achievements, and securely manage certificates and credentials using NFTs and smart contracts — bringing transparency, merit, and motivation into the academic workflow.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React.js","Web3.js","Ethers.js","TailwindCSS","Python","Flask","Solidity","IPFS","MongoDB","Celery","Redis"],
    category: "FullStack",
    duration: "6 months",
    team: "3 developers",
    features: [
      "Teacher-student auction system using YARC tokens",
      "Earn NFT badges for academic achievements",
      "Event-based rewards for submissions and participation",
      "Blockchain certificate storage via IPFS",
      "Smart contract penalties for underperformance",
      "In-college DEX for token exchange and circulation",
    ],
    demoUrl: null,
    githubUrl: "",
    status: "In Progress",
  },
]


const categories = ["All", "Full Stack", "Backend", "Data & Analytics"]

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">My Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of web applications and systems I've built using modern technologies and best practices
          </p>
        </div>

        {/* Filter Buttons */}
        {/* <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button key={category} variant="outline" size="sm">
              {category}
            </Button>
          ))}
        </div> */}

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant={project.status === "Completed" ? "default" : "secondary"}>{project.status}</Badge>
                </div>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <Badge variant="outline">{project.category}</Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{project.description}</p>

                {/* Project Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {project.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {project.team}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-medium mb-2 text-sm">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="font-medium mb-2 text-sm">Key Features:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {project.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start gap-1">
                        <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                    {project.features.length > 3 && (
                      <li className="text-xs text-muted-foreground">+{project.features.length - 3} more features</li>
                    )}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  {project.demoUrl && (
                    <Button size="sm" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-1" />
                      Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        {/* <div className="text-center mt-16">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Interested in Working Together?</h2>
              <p className="text-muted-foreground mb-6">
                I'm always excited to take on new challenges and build innovative solutions. Let's discuss your project!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="/contact">Start a Project</a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="/about">View Resume</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div> */}
      </div>
    </div>
  )
}
