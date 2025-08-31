"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    Bookmark,
    BookmarkCheck,
    Building2,
    ChevronLeft,
    ChevronRight,
    Clock,
    DollarSign,
    Filter,
    MapPin,
    Search,
    Users,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// Mock job data
const jobs = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp",
    location: "San Francisco, CA",
    salary: "$120k - $160k",
    type: "Full-time",
    remote: true,
    posted: "2 days ago",
    logo: "TC",
    description: "We're looking for a senior frontend developer to join our growing team...",
    tags: ["React", "TypeScript", "Next.js"],
    applicants: 45,
    saved: false,
  },
  {
    id: "2",
    title: "Product Manager",
    company: "InnovateLab",
    location: "New York, NY",
    salary: "$130k - $170k",
    type: "Full-time",
    remote: false,
    posted: "1 day ago",
    logo: "IL",
    description: "Join our product team to drive innovation and growth...",
    tags: ["Product Strategy", "Analytics", "Leadership"],
    applicants: 32,
    saved: true,
  },
  {
    id: "3",
    title: "UX Designer",
    company: "DesignStudio",
    location: "Remote",
    salary: "$90k - $120k",
    type: "Full-time",
    remote: true,
    posted: "3 days ago",
    logo: "DS",
    description: "Create beautiful and intuitive user experiences...",
    tags: ["Figma", "User Research", "Prototyping"],
    applicants: 28,
    saved: false,
  },
  {
    id: "4",
    title: "Backend Engineer",
    company: "DataFlow",
    location: "Austin, TX",
    salary: "$110k - $140k",
    type: "Full-time",
    remote: true,
    posted: "4 days ago",
    logo: "DF",
    description: "Build scalable backend systems and APIs...",
    tags: ["Node.js", "PostgreSQL", "AWS"],
    applicants: 38,
    saved: false,
  },
  {
    id: "5",
    title: "DevOps Engineer",
    company: "CloudTech",
    location: "Seattle, WA",
    salary: "$125k - $155k",
    type: "Full-time",
    remote: true,
    posted: "5 days ago",
    logo: "CT",
    description: "Manage cloud infrastructure and deployment pipelines...",
    tags: ["Docker", "Kubernetes", "CI/CD"],
    applicants: 22,
    saved: true,
  },
  {
    id: "6",
    title: "Data Scientist",
    company: "AI Insights",
    location: "Boston, MA",
    salary: "$115k - $145k",
    type: "Full-time",
    remote: false,
    posted: "1 week ago",
    logo: "AI",
    description: "Analyze data and build machine learning models...",
    tags: ["Python", "Machine Learning", "SQL"],
    applicants: 41,
    saved: false,
  },
]

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [jobTypeFilter, setJobTypeFilter] = useState("recent")
  const [remoteOnly, setRemoteOnly] = useState(false)
  const [savedJobs, setSavedJobs] = useState<string[]>(jobs.filter((job) => job.saved).map((job) => job.id))

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs((prev) => (prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]))
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase())
    const matchesJobType = !jobTypeFilter || job.type === jobTypeFilter
    const matchesRemote = !remoteOnly || job.remote

    return matchesSearch && matchesLocation && matchesJobType && matchesRemote
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Find Your Dream Job</h1>
          <p className="text-muted-foreground text-lg">
            Discover {jobs.length} opportunities from top companies worldwide
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search jobs, companies, skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Location"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Job Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="relevant">Most Relevant</SelectItem>
                    <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                    <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="w-full">
                  <Filter className="w-4 h-4 mr-2" />
                  Search Jobs
                </Button>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remote"
                  checked={remoteOnly}
                  onCheckedChange={(checked) => setRemoteOnly(checked as boolean)}
                />
                <label htmlFor="remote" className="text-sm text-muted-foreground cursor-pointer">
                  Remote jobs only
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium text-foreground mb-3">Experience Level</h3>
                  <div className="space-y-2">
                    {["Entry Level", "Mid Level", "Senior Level", "Executive"].map((level) => (
                      <div key={level} className="flex items-center space-x-2">
                        <Checkbox id={level} />
                        <label htmlFor={level} className="text-sm text-muted-foreground cursor-pointer">
                          {level}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-foreground mb-3">Company Size</h3>
                  <div className="space-y-2">
                    {["Startup (1-50)", "Medium (51-200)", "Large (201-1000)", "Enterprise (1000+)"].map((size) => (
                      <div key={size} className="flex items-center space-x-2">
                        <Checkbox id={size} />
                        <label htmlFor={size} className="text-sm text-muted-foreground cursor-pointer">
                          {size}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-foreground mb-3">Salary Range</h3>
                  <div className="space-y-2">
                    {["$50k - $80k", "$80k - $120k", "$120k - $160k", "$160k+"].map((range) => (
                      <div key={range} className="flex items-center space-x-2">
                        <Checkbox id={range} />
                        <label htmlFor={range} className="text-sm text-muted-foreground cursor-pointer">
                          {range}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Job Listings */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">
                Showing {filteredJobs.length} of {jobs.length} jobs
              </p>
              <Select defaultValue="recent">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="relevant">Most Relevant</SelectItem>
                  <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                  <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <Card
                  key={job.id}
                  className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {job.logo}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <Link href={`/jobs/${job.id}`}>
                            <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                              {job.title}
                            </h3>
                          </Link>
                          <div className="flex items-center space-x-4 text-muted-foreground mb-2">
                            <div className="flex items-center">
                              <Building2 className="w-4 h-4 mr-1" />
                              {job.company}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {job.location}
                            </div>
                            <div className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              {job.salary}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 mb-3">
                            <Badge variant="secondary">{job.type}</Badge>
                            {job.remote && <Badge variant="outline">Remote</Badge>}
                          </div>
                          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{job.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {job.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Button variant="ghost" size="sm" onClick={() => toggleSaveJob(job.id)} className="p-2">
                          {savedJobs.includes(job.id) ? (
                            <BookmarkCheck className="w-5 h-5 text-primary" />
                          ) : (
                            <Bookmark className="w-5 h-5" />
                          )}
                        </Button>
                        <div className="text-right text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {job.posted}
                          </div>
                          <div className="flex items-center mt-1">
                            <Users className="w-4 h-4 mr-1" />
                            {job.applicants} applicants
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-border/40">
                      <Link href={`/jobs/${job.id}`}>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </Link>
                      <Button size="sm">Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center space-x-2 mt-8">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((page) => (
                  <Button key={page} variant={page === 1 ? "default" : "outline"} size="sm" className="w-10">
                    {page}
                  </Button>
                ))}
              </div>
              <Button variant="outline" size="sm">
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
