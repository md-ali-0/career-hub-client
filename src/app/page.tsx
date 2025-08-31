import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FloatingElements } from "@/components/ui/floating-elements"
import { StatsSection } from "@/components/ui/stats-section"
import {
    Award,
    BookOpen,
    ChevronRight,
    Clock,
    DollarSign,
    FileText,
    MapPin,
    Play,
    Search,
    Sparkles,
    Star,
    Target,
    TrendingUp,
    Users,
    Zap,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
        <FloatingElements />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-pulse">
              <Sparkles className="w-4 h-4" />
              New: LinkedIn Resume Import Available
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000">
              Your Next Career Step
              <span className="text-primary"> Starts Here</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              Unlock your potential with our comprehensive career platform. Prepare for interviews, build stunning
              resumes, and discover your dream job - all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
              <Link href="/resume">
                <Button size="lg" className="text-lg px-8 group">
                  Build Resume
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent group">
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Main Modules */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our integrated platform provides all the tools you need for your career journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Job Preparation */}
            <Card className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border-border/50 bg-card/50 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="text-center pb-4 relative z-10">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Job Preparation</CardTitle>
                <CardDescription className="text-base">
                  Master interview skills with practice questions, mock interviews, and expert tips
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 relative z-10">
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    1000+ Practice Questions
                  </li>
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    Mock Interview Sessions
                  </li>
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    Industry-Specific Guides
                  </li>
                </ul>
                <Link href="/preparation">
                  <Button
                    className="w-full mt-6 bg-transparent group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    variant="outline"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Start Preparing
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Job Portal */}
            <Card className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border-border/50 bg-card/50 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="text-center pb-4 relative z-10">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                  <Search className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">Job Portal</CardTitle>
                <CardDescription className="text-base">
                  Discover thousands of job opportunities tailored to your skills and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 relative z-10">
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    Smart Job Matching
                  </li>
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    Real-time Notifications
                  </li>
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    Company Insights
                  </li>
                </ul>
                <Link href="/jobs">
                  <Button
                    className="w-full mt-6 bg-transparent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300"
                    variant="outline"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Browse Jobs
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Resume Builder */}
            <Card className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border-border/50 bg-card/50 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="text-center pb-4 relative z-10">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Resume Builder</CardTitle>
                <CardDescription className="text-base">
                  Create professional resumes with AI-powered suggestions and modern templates
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 relative z-10">
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    Professional Templates
                  </li>
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    AI Content Suggestions
                  </li>
                  <li className="flex items-center group-hover:text-foreground transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    LinkedIn Import
                  </li>
                </ul>
                <Link href="/resume">
                  <Button className="w-full mt-6 group-hover:scale-105 transition-all duration-300">
                    <Zap className="w-4 h-4 mr-2" />
                    Build Resume
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Featured Jobs</h2>
              <p className="text-muted-foreground">Discover opportunities from top companies</p>
            </div>
            <Link href="/jobs">
              <Button variant="outline" className="group bg-transparent">
                View All Jobs
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Senior Frontend Developer",
                company: "TechCorp",
                location: "San Francisco, CA",
                salary: "$120k - $160k",
                type: "Full-time",
                posted: "2 days ago",
                logo: "TC",
                featured: true,
              },
              {
                title: "Product Manager",
                company: "InnovateLab",
                location: "New York, NY",
                salary: "$130k - $170k",
                type: "Full-time",
                posted: "1 day ago",
                logo: "IL",
                featured: false,
              },
              {
                title: "UX Designer",
                company: "DesignStudio",
                location: "Remote",
                salary: "$90k - $120k",
                type: "Full-time",
                posted: "3 days ago",
                logo: "DS",
                featured: false,
              },
            ].map((job, index) => (
              <Card
                key={index}
                className={`group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm relative overflow-hidden ${
                  job.featured ? "ring-2 ring-primary/20" : ""
                }`}
              >
                {job.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-12 h-12 group-hover:scale-110 transition-transform duration-300">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">{job.logo}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {job.title}
                        </CardTitle>
                        <p className="text-muted-foreground">{job.company}</p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="group-hover:bg-primary/10 group-hover:text-primary transition-colors"
                    >
                      {job.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 relative z-10">
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center group-hover:text-foreground transition-colors">
                      <MapPin className="w-4 h-4 mr-2" />
                      {job.location}
                    </div>
                    <div className="flex items-center group-hover:text-foreground transition-colors">
                      <DollarSign className="w-4 h-4 mr-2" />
                      {job.salary}
                    </div>
                    <div className="flex items-center group-hover:text-foreground transition-colors">
                      <Clock className="w-4 h-4 mr-2" />
                      Posted {job.posted}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Success Stories</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of professionals who've advanced their careers with CareerHub
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Software Engineer at Google",
                content:
                  "CareerHub's interview preparation helped me land my dream job at Google. The mock interviews were incredibly realistic and boosted my confidence.",
                avatar: "SJ",
                rating: 5,
              },
              {
                name: "Michael Chen",
                role: "Product Manager at Microsoft",
                content:
                  "The resume builder is fantastic! It helped me create a professional resume that stood out to recruiters. Got 3 job offers within a month.",
                avatar: "MC",
                rating: 5,
              },
              {
                name: "Emily Rodriguez",
                role: "UX Designer at Airbnb",
                content:
                  "The job portal's smart matching feature connected me with opportunities I wouldn't have found elsewhere. Highly recommend!",
                avatar: "ER",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                <CardContent className="pt-6 relative z-10">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform"
                        style={{ transitionDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 text-pretty group-hover:text-foreground transition-colors">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <Avatar className="w-12 h-12 mr-4 group-hover:scale-110 transition-transform">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-12 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute top-4 right-4 w-20 h-20 bg-primary/5 rounded-full animate-pulse"></div>
            <div className="absolute bottom-4 left-4 w-16 h-16 bg-accent/5 rounded-full animate-bounce"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Accelerate Your Career?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join over 50,000 professionals who've transformed their careers with CareerHub
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/signup">
                  <Button size="lg" className="text-lg px-8 group">
                    <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                    Get Started Free
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent group">
                  Learn More
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">CareerHub</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Empowering careers through comprehensive job preparation, opportunities, and professional development.
              </p>
              <div className="flex space-x-4">
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-2 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <Users className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="p-2 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <Award className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Platform</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/jobs" className="hover:text-primary transition-colors">
                    Job Portal
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className="hover:text-primary transition-colors">
                    Resume Builder
                  </Link>
                </li>
                <li>
                  <Link href="/preparation" className="hover:text-primary transition-colors">
                    Interview Prep
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Career Resources
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/40 mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 CareerHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
