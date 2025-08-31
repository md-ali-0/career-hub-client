import type React from "react"
import type { ResumeData } from "./template-types"

interface ClassicTemplateProps {
  data: ResumeData
  scale?: number
}

export const ClassicTemplate: React.FC<ClassicTemplateProps> = ({ data, scale = 1 }) => {
  const scaleClass = scale < 1 ? "transform origin-top-left" : ""
  const scaleStyle = scale < 1 ? { transform: `scale(${scale})`, width: `${100 / scale}%` } : {}

  return (
    <div
      className={`bg-white text-gray-900 font-serif ${scaleClass}`}
      style={{ ...scaleStyle, minHeight: "297mm", width: "210mm" }}
    >
      {/* Header */}
      <div className="border-b-4 border-gray-800 p-8 text-center">
        <h1 className="text-4xl font-bold mb-4">{data.personalInfo.name || "Your Name"}</h1>
        <div className="flex justify-center gap-6 text-gray-600">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Summary */}
        {data.personalInfo.summary && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase tracking-wide">Professional Summary</h2>
            <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase tracking-wide">Professional Experience</h2>
            <div className="space-y-6">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{exp.position}</h3>
                      <p className="text-gray-600 font-semibold">{exp.company}</p>
                    </div>
                    <span className="text-gray-500">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase tracking-wide">Education</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-gray-600 font-semibold">{edu.institution}</p>
                      {edu.gpa && <p className="text-gray-600">GPA: {edu.gpa}</p>}
                    </div>
                    <span className="text-gray-500">
                      {edu.startDate} - {edu.endDate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 uppercase tracking-wide">Skills</h2>
            <div className="grid grid-cols-3 gap-4">
              {data.skills.map((skill) => (
                <div key={skill.id} className="text-center">
                  <span className="text-gray-800 font-semibold">{skill.name}</span>
                  <div className="text-gray-600 text-sm">{skill.level}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
