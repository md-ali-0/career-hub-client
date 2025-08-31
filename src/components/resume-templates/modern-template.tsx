"use client"

import { Badge } from "@/components/ui/badge"

interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
  summary: string
}

interface Experience {
  id: string
  company: string
  position: string
  location: string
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

interface ModernTemplateProps {
  personalInfo: PersonalInfo
  experiences: Experience[]
  education: Education[]
  skills: Skill[]
}

export function ModernTemplate({ personalInfo, experiences, education, skills }: ModernTemplateProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-2">{personalInfo.fullName || "Your Name"}</h1>
        <div className="text-blue-100 space-y-1">
          <p>{personalInfo.email || "your.email@example.com"}</p>
          <p>
            {personalInfo.phone || "+1 (555) 123-4567"} • {personalInfo.location || "Your Location"}
          </p>
          {personalInfo.website && <p>{personalInfo.website}</p>}
          {personalInfo.linkedin && <p>{personalInfo.linkedin}</p>}
        </div>
      </div>

      <div className="p-6">
        {personalInfo.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-blue-600">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        {experiences.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-blue-600">
              Professional Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-gray-900">{exp.position || "Position"}</h3>
                    <span className="text-sm text-gray-600">
                      {exp.startDate
                        ? new Date(exp.startDate).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                          })
                        : "Start"}{" "}
                      -{" "}
                      {exp.current
                        ? "Present"
                        : exp.endDate
                          ? new Date(exp.endDate).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                            })
                          : "End"}
                    </span>
                  </div>
                  <div className="text-blue-600 font-medium mb-1">
                    {exp.company || "Company"} • {exp.location || "Location"}
                  </div>
                  {exp.description && <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {education.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-blue-600">Education</h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-semibold text-gray-900">
                      {edu.degree || "Degree"} in {edu.field || "Field"}
                    </h3>
                    <div className="text-blue-600 font-medium">{edu.institution || "Institution"}</div>
                    <div className="text-sm text-gray-600">
                      {edu.startDate
                        ? new Date(edu.startDate).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                          })
                        : "Start"}{" "}
                      -{" "}
                      {edu.endDate
                        ? new Date(edu.endDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })
                        : "End"}
                      {edu.gpa && ` • GPA: ${edu.gpa}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {skills.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-blue-600">Skills</h2>
              <div className="space-y-2">
                {skills.map((skill) => (
                  <div key={skill.id} className="flex justify-between items-center">
                    <span className="text-gray-900">{skill.name || "Skill Name"}</span>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {skill.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
