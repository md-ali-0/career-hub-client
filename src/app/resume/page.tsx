"use client"

import { toast } from "@//hooks/use-toast"
import type { LinkedInProfile } from "@//lib/linkedin-import"
import { ResumeGenerator } from "@//lib/resume-generator"
import { RESUME_TEMPLATES, TEMPLATE_COMPONENTS, type ResumeData } from "@//lib/resume-templates"
import { LinkedInImportModal } from "@/components/linkedin-import-modal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Award,
  Briefcase,
  ChevronRight,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Loader2,
  Palette,
  Plus,
  Save,
  Sparkles,
  Trash2,
  TrendingUp,
  User,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface PersonalInfo {
  name: string
  email: string
  phone: string
  location: string
  website?: string
  linkedin?: string
  summary?: string
}

interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa?: string
}

interface Skill {
  id: string
  name: string
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert"
}

export default function ResumeBuilderPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedTemplate, setSelectedTemplate] = useState("modern")
  const [isDownloading, setIsDownloading] = useState(false)
  const [showLinkedInModal, setShowLinkedInModal] = useState(false)
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    summary: "",
  })
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [education, setEducation] = useState<Education[]>([])
  const [skills, setSkills] = useState<Skill[]>([])

  const steps = [
    { id: 0, title: "Template", icon: Palette },
    { id: 1, title: "Personal Info", icon: User },
    { id: 2, title: "Experience", icon: Briefcase },
    { id: 3, title: "Education", icon: GraduationCap },
    { id: 4, title: "Skills", icon: Award },
  ]

  const progress = ((currentStep + 1) / steps.length) * 100

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    }
    setExperiences([...experiences, newExp])
  }

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter((exp) => exp.id !== id))
  }

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
    }
    setEducation([...education, newEdu])
  }

  const removeEducation = (id: string) => {
    setEducation(education.filter((edu) => edu.id !== id))
  }

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: "",
      level: "Intermediate",
    }
    setSkills([...skills, newSkill])
  }

  const removeSkill = (id: string) => {
    setSkills(skills.filter((skill) => skill.id !== id))
  }

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    setExperiences(experiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducation(education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)))
  }

  const updateSkill = (id: string, field: keyof Skill, value: string) => {
    setSkills(skills.map((skill) => (skill.id === id ? { ...skill, [field]: value } : skill)))
  }

  const handleLinkedInImport = (linkedinData: LinkedInProfile) => {
    setPersonalInfo(linkedinData.personalInfo)

    // Convert LinkedIn experiences to resume format
    const importedExperiences: Experience[] = linkedinData.experiences.map((exp, index) => ({
      id: `linkedin_exp_${index}`,
      ...exp,
    }))
    setExperiences(importedExperiences)

    // Convert LinkedIn education to resume format
    const importedEducation: Education[] = linkedinData.education.map((edu, index) => ({
      id: `linkedin_edu_${index}`,
      ...edu,
    }))
    setEducation(importedEducation)

    // Convert LinkedIn skills to resume format
    const importedSkills: Skill[] = linkedinData.skills.map((skill, index) => ({
      id: `linkedin_skill_${index}`,
      ...skill,
    }))
    setSkills(importedSkills)

    toast({
      title: "LinkedIn Import Successful!",
      description: "Your professional information has been imported from LinkedIn.",
    })

    // Move to personal info step to review imported data
    setCurrentStep(1)
  }

  const handleDownloadPDF = async () => {
    setIsDownloading(true)
    try {
      const resumeData: ResumeData = {
        personalInfo,
        experience: experiences,
        education,
        skills,
      }

      const pdfBlob = await ResumeGenerator.generatePDF(resumeData, selectedTemplate)
      const url = URL.createObjectURL(pdfBlob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${personalInfo.name || "Resume"}.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: "Success!",
        description: "Your resume has been generated successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
    }
  }

  const handleDownloadWord = async () => {
    setIsDownloading(true)
    try {
      const resumeData: ResumeData = {
        personalInfo,
        experience: experiences,
        education,
        skills,
      }

      const wordBlob = await ResumeGenerator.generateWord(resumeData, selectedTemplate)
      const url = URL.createObjectURL(wordBlob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${personalInfo.name || "Resume"}.doc`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: "Success!",
        description: "Your resume has been downloaded as Word document.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate Word document. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
    }
  }

  const handleSaveDraft = () => {
    const resumeData = {
      personalInfo,
      experiences,
      education,
      skills,
      template: selectedTemplate,
      lastSaved: new Date().toISOString(),
    }

    localStorage.setItem("resume_draft", JSON.stringify(resumeData))
    toast({
      title: "Draft Saved",
      description: "Your resume has been saved locally.",
    })
  }

  const TemplateComponent = TEMPLATE_COMPONENTS[selectedTemplate as keyof typeof TEMPLATE_COMPONENTS]
  const templateConfig = RESUME_TEMPLATES[selectedTemplate]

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
              <Link href="/resume" className="text-primary font-medium">
                Resume Builder
              </Link>
              <Link href="/preparation" className="text-muted-foreground hover:text-foreground transition-colors">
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
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Resume Builder</h1>
          <p className="text-muted-foreground text-lg">
            Create a professional resume in minutes with AI-powered suggestions
          </p>
          <div className="mt-4">
            <Button onClick={() => setShowLinkedInModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Import from LinkedIn
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Resume Progress</h2>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="mb-4" />
            <div className="flex justify-between">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`flex flex-col items-center cursor-pointer transition-colors ${
                    index <= currentStep ? "text-primary" : "text-muted-foreground"
                  }`}
                  onClick={() => setCurrentStep(index)}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                      index <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium">{step.title}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                {/* Template Selection */}
                {currentStep === 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">Choose a Template</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {Object.values(RESUME_TEMPLATES).map((template) => (
                        <div
                          key={template.id}
                          className={`cursor-pointer rounded-lg border-2 transition-all ${
                            selectedTemplate === template.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => setSelectedTemplate(template.id)}
                        >
                          <div className="p-4">
                            <img
                              src={template.preview || "/placeholder.svg"}
                              alt={template.name}
                              className="w-full h-48 object-cover rounded-md mb-3"
                            />
                            <h4 className="font-medium text-foreground text-center">{template.name}</h4>
                            <p className="text-sm text-muted-foreground text-center mt-1">{template.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Personal Information */}
                {currentStep === 1 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-foreground">Personal Information</h3>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setShowLinkedInModal(true)}>
                          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                          Import LinkedIn
                        </Button>
                        <Button variant="outline" size="sm">
                          <Sparkles className="w-4 h-4 mr-2" />
                          AI Suggestions
                        </Button>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={personalInfo.name}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={personalInfo.email}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={personalInfo.phone}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={personalInfo.location}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, location: e.target.value })}
                          placeholder="San Francisco, CA"
                        />
                      </div>
                      <div>
                        <Label htmlFor="website">Website</Label>
                        <Input
                          id="website"
                          value={personalInfo.website || ""}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, website: e.target.value })}
                          placeholder="https://johndoe.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="linkedin">LinkedIn</Label>
                        <Input
                          id="linkedin"
                          value={personalInfo.linkedin || ""}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, linkedin: e.target.value })}
                          placeholder="linkedin.com/in/johndoe"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <Label htmlFor="summary">Professional Summary</Label>
                      <Textarea
                        id="summary"
                        value={personalInfo.summary || ""}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, summary: e.target.value })}
                        placeholder="Write a brief summary of your professional background and career objectives..."
                        rows={4}
                      />
                    </div>
                  </div>
                )}

                {/* Experience */}
                {currentStep === 2 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-foreground">Work Experience</h3>
                      <Button onClick={addExperience} size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Experience
                      </Button>
                    </div>
                    <div className="space-y-6">
                      {experiences.map((exp, index) => (
                        <Card key={exp.id} className="border-border/30">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="font-medium text-foreground">Experience {index + 1}</h4>
                              <Button variant="ghost" size="sm" onClick={() => removeExperience(exp.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <Label>Company</Label>
                                <Input
                                  placeholder="Company Name"
                                  value={exp.company}
                                  onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>Position</Label>
                                <Input
                                  placeholder="Job Title"
                                  value={exp.position}
                                  onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>Location</Label>
                                <Input
                                  placeholder="City, State"
                                  value={exp.location}
                                  onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>Start Date</Label>
                                <Input
                                  type="month"
                                  value={exp.startDate}
                                  onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>End Date</Label>
                                <Input
                                  type="month"
                                  disabled={exp.current}
                                  value={exp.endDate}
                                  onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                                />
                              </div>
                              <div className="flex items-center space-x-2 pt-6">
                                <Checkbox
                                  id={`current-${exp.id}`}
                                  checked={exp.current}
                                  onCheckedChange={(checked) => updateExperience(exp.id, "current", checked as boolean)}
                                />
                                <Label htmlFor={`current-${exp.id}`}>Currently working here</Label>
                              </div>
                            </div>
                            <div className="mt-4">
                              <Label>Description</Label>
                              <Textarea
                                placeholder="Describe your responsibilities and achievements..."
                                rows={3}
                                value={exp.description}
                                onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                              />
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      {experiences.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>No work experience added yet.</p>
                          <Button onClick={addExperience} className="mt-4">
                            Add Your First Experience
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Education */}
                {currentStep === 3 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-foreground">Education</h3>
                      <Button onClick={addEducation} size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Education
                      </Button>
                    </div>
                    <div className="space-y-6">
                      {education.map((edu, index) => (
                        <Card key={edu.id} className="border-border/30">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="font-medium text-foreground">Education {index + 1}</h4>
                              <Button variant="ghost" size="sm" onClick={() => removeEducation(edu.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <Label>Institution</Label>
                                <Input
                                  placeholder="University Name"
                                  value={edu.institution}
                                  onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>Degree</Label>
                                <Input
                                  placeholder="Bachelor's, Master's, etc."
                                  value={edu.degree}
                                  onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>Field of Study</Label>
                                <Input
                                  placeholder="Computer Science, etc."
                                  value={edu.field}
                                  onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>GPA (Optional)</Label>
                                <Input
                                  placeholder="3.8/4.0"
                                  value={edu.gpa}
                                  onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>Start Date</Label>
                                <Input
                                  type="month"
                                  value={edu.startDate}
                                  onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                                />
                              </div>
                              <div>
                                <Label>End Date</Label>
                                <Input
                                  type="month"
                                  value={edu.endDate}
                                  onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                                />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      {education.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>No education added yet.</p>
                          <Button onClick={addEducation} className="mt-4">
                            Add Your Education
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {currentStep === 4 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-foreground">Skills</h3>
                      <Button onClick={addSkill} size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Skill
                      </Button>
                    </div>
                    <div className="space-y-4">
                      {skills.map((skill, index) => (
                        <Card key={skill.id} className="border-border/30">
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-4">
                              <div className="flex-1">
                                <Input
                                  placeholder="Skill name (e.g., JavaScript, Project Management)"
                                  value={skill.name}
                                  onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                                />
                              </div>
                              <div className="w-48">
                                <Select
                                  value={skill.level}
                                  onValueChange={(value) => updateSkill(skill.id, "level", value as Skill["level"])}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Beginner">Beginner</SelectItem>
                                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                                    <SelectItem value="Advanced">Advanced</SelectItem>
                                    <SelectItem value="Expert">Expert</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <Button variant="ghost" size="sm" onClick={() => removeSkill(skill.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      {skills.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>No skills added yet.</p>
                          <Button onClick={addSkill} className="mt-4">
                            Add Your Skills
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-border/40">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                  >
                    Previous
                  </Button>
                  <div className="flex space-x-2">
                    <Button variant="outline" onClick={handleSaveDraft}>
                      <Save className="w-4 h-4 mr-2" />
                      Save Draft
                    </Button>
                    {currentStep < steps.length - 1 ? (
                      <Button onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}>
                        Next
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button onClick={handleDownloadPDF} disabled={isDownloading}>
                        {isDownloading ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Download className="w-4 h-4 mr-2" />
                        )}
                        Download Resume
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-1">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    Live Preview
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {templateConfig?.name || "Modern"} Template
                  </Badge>
                </CardTitle>
                <CardDescription>See how your resume looks in real-time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="transform scale-[0.4] origin-top-left w-[250%] h-[600px] overflow-hidden border border-border/20 rounded-lg bg-white">
                  {TemplateComponent && (
                    <TemplateComponent
                      data={{
                        personalInfo,
                        experience: experiences,
                        education,
                        skills,
                      }}
                      scale={1}
                    />
                  )}
                </div>

                <div className="mt-4 space-y-2">
                  <Button className="w-full" size="sm" onClick={handleDownloadPDF} disabled={isDownloading}>
                    {isDownloading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Download className="w-4 h-4 mr-2" />
                    )}
                    Download PDF
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    size="sm"
                    onClick={handleDownloadWord}
                    disabled={isDownloading}
                  >
                    {isDownloading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <FileText className="w-4 h-4 mr-2" />
                    )}
                    Download Word
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    size="sm"
                    onClick={() => setCurrentStep(0)}
                  >
                    <Palette className="w-4 h-4 mr-2" />
                    Change Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <LinkedInImportModal
        isOpen={showLinkedInModal}
        onClose={() => setShowLinkedInModal(false)}
        onImport={handleLinkedInImport}
      />
    </div>
  )
}
