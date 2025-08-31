export interface ResumeData {
  personalInfo: {
    name: string
    email: string
    phone: string
    location: string
    website?: string
    linkedin?: string
    summary?: string
  }
  experience: Array<{
    id: string
    company: string
    position: string
    startDate: string
    endDate: string
    current: boolean
    description: string
  }>
  education: Array<{
    id: string
    institution: string
    degree: string
    field: string
    startDate: string
    endDate: string
    gpa?: string
  }>
  skills: Array<{
    id: string
    name: string
    level: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  }>
  projects?: Array<{
    id: string
    name: string
    description: string
    technologies: string[]
    url?: string
  }>
  certifications?: Array<{
    id: string
    name: string
    issuer: string
    date: string
    url?: string
  }>
}

export interface TemplateConfig {
  id: string
  name: string
  description: string
  category: "modern" | "classic" | "creative" | "minimal"
  preview: string
  colors: {
    primary: string
    secondary: string
    accent: string
    text: string
    background: string
  }
}
