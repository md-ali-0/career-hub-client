"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Award,
    BookOpen,
    Brain,
    Briefcase,
    CheckCircle,
    ChevronRight,
    Clock,
    Code,
    MessageSquare,
    Play,
    Star,
    Target,
    TrendingUp,
    Users,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const categories = [
  {
    id: "technical",
    name: "Technical",
    icon: Code,
    description: "Programming, algorithms, and technical concepts",
    color: "bg-blue-500",
    questions: 450,
    difficulty: "Mixed",
  },
  {
    id: "behavioral",
    name: "Behavioral",
    icon: MessageSquare,
    description: "Soft skills, leadership, and situational questions",
    color: "bg-green-500",
    questions: 320,
    difficulty: "Easy-Medium",
  },
  {
    id: "system-design",
    name: "System Design",
    icon: Brain,
    description: "Architecture, scalability, and design patterns",
    color: "bg-purple-500",
    questions: 180,
    difficulty: "Hard",
  },
  {
    id: "case-study",
    name: "Case Study",
    icon: Briefcase,
    description: "Business cases and problem-solving scenarios",
    color: "bg-orange-500",
    questions: 120,
    difficulty: "Medium-Hard",
  },
]

const mockInterviews = [
  {
    id: "frontend-dev",
    title: "Frontend Developer Interview",
    company: "Tech Company",
    duration: "45 min",
    difficulty: "Medium",
    participants: 1250,
    rating: 4.8,
    topics: ["React", "JavaScript", "CSS", "Problem Solving"],
  },
  {
    id: "product-manager",
    title: "Product Manager Interview",
    company: "Startup",
    duration: "60 min",
    difficulty: "Hard",
    participants: 890,
    rating: 4.7,
    topics: ["Strategy", "Analytics", "Leadership", "Communication"],
  },
  {
    id: "data-scientist",
    title: "Data Scientist Interview",
    company: "AI Company",
    duration: "50 min",
    difficulty: "Hard",
    participants: 650,
    rating: 4.9,
    topics: ["Python", "Statistics", "Machine Learning", "SQL"],
  },
]

const studyGuides = [
  {
    id: "interview-basics",
    title: "Interview Fundamentals",
    description: "Essential tips and strategies for any interview",
    readTime: "15 min",
    level: "Beginner",
    completed: true,
  },
  {
    id: "salary-negotiation",
    title: "Salary Negotiation Guide",
    description: "How to negotiate your salary and benefits effectively",
    readTime: "20 min",
    level: "Intermediate",
    completed: false,
  },
  {
    id: "remote-interviews",
    title: "Remote Interview Best Practices",
    description: "Mastering virtual interviews and video calls",
    readTime: "12 min",
    level: "Beginner",
    completed: true,
  },
  {
    id: "follow-up-strategies",
    title: "Post-Interview Follow-up",
    description: "What to do after your interview to stand out",
    readTime: "10 min",
    level: "Beginner",
    completed: false,
  },
]

const recentActivity = [
  {
    type: "quiz",
    title: "JavaScript Fundamentals Quiz",
    score: 85,
    date: "2 hours ago",
  },
  {
    type: "mock",
    title: "Frontend Developer Mock Interview",
    score: 92,
    date: "1 day ago",
  },
  {
    type: "guide",
    title: "Completed: Interview Fundamentals",
    date: "2 days ago",
  },
]

export default function PreparationPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">CareerHub</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/jobs" className="text-muted-foreground hover:text-foreground transition-colors">
                Jobs
              </Link>
              <Link href="/resume" className="text-muted-foreground hover:text-foreground transition-colors">
                Resume Builder
              </Link>
              <Link href="/preparation" className="text-primary font-medium">
                Preparation
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Sign In</Button>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Interview Preparation</h1>
          <p className="text-muted-foreground text-lg">
            Master your interview skills with practice questions, mock interviews, and expert guidance
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">1,070</p>
                  <p className="text-sm text-muted-foreground">Practice Questions</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                  <Play className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">25</p>
                  <p className="text-sm text-muted-foreground">Mock Interviews</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">50+</p>
                  <p className="text-sm text-muted-foreground">Study Guides</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">87%</p>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="practice">Practice</TabsTrigger>
            <TabsTrigger value="mock-interviews">Mock Interviews</TabsTrigger>
            <TabsTrigger value="guides">Study Guides</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Quick Start */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Quick Start</CardTitle>
                    <CardDescription>Jump into your interview preparation journey</CardDescription>
                  </CardHeader>
                  <CardContent className="grid md:grid-cols-2 gap-4">
                    <Button className="h-20 flex-col space-y-2">
                      <Target className="w-6 h-6" />
                      <span>Take Practice Quiz</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent">
                      <Play className="w-6 h-6" />
                      <span>Start Mock Interview</span>
                    </Button>
                  </CardContent>
                </Card>

                {/* Categories */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Practice Categories</CardTitle>
                    <CardDescription>Choose your focus area for targeted preparation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {categories.map((category) => (
                        <Link key={category.id} href={`/preparation/category/${category.id}`}>
                          <Card className="group hover:shadow-md transition-all duration-300 cursor-pointer border-border/30">
                            <CardContent className="p-4">
                              <div className="flex items-start space-x-3">
                                <div
                                  className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}
                                >
                                  <category.icon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {category.name}
                                  </h3>
                                  <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>{category.questions} questions</span>
                                    <Badge variant="outline" className="text-xs">
                                      {category.difficulty}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Progress */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Your Progress</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Overall Progress</span>
                        <span className="text-foreground font-medium">68%</span>
                      </div>
                      <Progress value={68} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Technical Skills</span>
                        <span className="text-foreground font-medium">75%</span>
                      </div>
                      <Progress value={75} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Behavioral Skills</span>
                        <span className="text-foreground font-medium">60%</span>
                      </div>
                      <Progress value={60} />
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-3 text-sm">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          {activity.type === "quiz" && <Target className="w-4 h-4 text-primary" />}
                          {activity.type === "mock" && <Play className="w-4 h-4 text-primary" />}
                          {activity.type === "guide" && <CheckCircle className="w-4 h-4 text-accent" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-foreground font-medium">{activity.title}</p>
                          {activity.score && <p className="text-muted-foreground">Score: {activity.score}%</p>}
                          <p className="text-muted-foreground text-xs">{activity.date}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Practice Tab */}
          <TabsContent value="practice" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Card
                  key={category.id}
                  className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm"
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                    >
                      <category.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                    <div className="space-y-2 text-xs text-muted-foreground mb-4">
                      <div className="flex justify-between">
                        <span>Questions:</span>
                        <span>{category.questions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Difficulty:</span>
                        <Badge variant="outline" className="text-xs">
                          {category.difficulty}
                        </Badge>
                      </div>
                    </div>
                    <Link href={`/preparation/quiz/${category.id}`}>
                      <Button className="w-full" size="sm">
                        Start Practice
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Mock Interviews Tab */}
          <TabsContent value="mock-interviews" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {mockInterviews.map((interview) => (
                <Card
                  key={interview.id}
                  className="group hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                          {interview.title}
                        </h3>
                        <p className="text-muted-foreground">{interview.company}</p>
                      </div>
                      <Badge variant="outline">{interview.difficulty}</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {interview.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        {interview.participants} completed
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-2 text-yellow-400 fill-current" />
                        {interview.rating}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground mb-2">Topics covered:</p>
                      <div className="flex flex-wrap gap-2">
                        {interview.topics.map((topic) => (
                          <Badge key={topic} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Link href={`/preparation/mock/${interview.id}`}>
                      <Button className="w-full">
                        <Play className="w-4 h-4 mr-2" />
                        Start Mock Interview
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Study Guides Tab */}
          <TabsContent value="guides" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {studyGuides.map((guide) => (
                <Card
                  key={guide.id}
                  className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          {guide.completed ? (
                            <CheckCircle className="w-5 h-5 text-accent" />
                          ) : (
                            <BookOpen className="w-5 h-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {guide.title}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{guide.readTime}</span>
                            <Badge variant="outline" className="text-xs">
                              {guide.level}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {guide.completed && <Badge className="bg-accent">Completed</Badge>}
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{guide.description}</p>
                    <Button variant={guide.completed ? "outline" : "default"} className="w-full" size="sm">
                      {guide.completed ? "Review Guide" : "Read Guide"}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
