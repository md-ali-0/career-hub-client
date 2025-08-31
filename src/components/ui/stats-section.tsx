"use client"

import { AnimatedCounter } from "@/components/ui/animated-counter"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Briefcase, FileText, Users } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: 50000,
    suffix: "+",
    label: "Active Users",
    description: "Professionals using our platform",
  },
  {
    icon: Briefcase,
    value: 25000,
    suffix: "+",
    label: "Job Opportunities",
    description: "Available positions",
  },
  {
    icon: FileText,
    value: 100000,
    suffix: "+",
    label: "Resumes Created",
    description: "Professional resumes built",
  },
  {
    icon: Award,
    value: 95,
    suffix: "%",
    label: "Success Rate",
    description: "Users who found jobs",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Trusted by Professionals Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join a community of ambitious professionals who've transformed their careers
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{stat.label}</h3>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
