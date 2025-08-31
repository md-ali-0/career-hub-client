import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import type { ResumeData } from "./resume-templates"

export class ResumeGenerator {
  static async generatePDF(resumeData: ResumeData, templateId: string): Promise<Blob> {
    try {
      // Create a temporary container for rendering
      const container = document.createElement("div")
      container.style.position = "absolute"
      container.style.left = "-9999px"
      container.style.top = "0"
      container.style.width = "210mm"
      container.style.backgroundColor = "white"
      document.body.appendChild(container)

      // Import and render the template
      const { TEMPLATE_COMPONENTS } = await import("./resume-templates")
      const TemplateComponent = TEMPLATE_COMPONENTS[templateId as keyof typeof TEMPLATE_COMPONENTS]

      if (!TemplateComponent) {
        throw new Error(`Template ${templateId} not found`)
      }

      // Create React element and render it
      const React = await import("react")
      const ReactDOM = await import("react-dom/client")

      const root = ReactDOM.createRoot(container)

      return new Promise((resolve, reject) => {
        root.render(React.createElement(TemplateComponent, { data: resumeData, scale: 1 }))

        // Wait for rendering to complete
        setTimeout(async () => {
          try {
            const canvas = await html2canvas(container, {
              scale: 2,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              width: 794, // A4 width in pixels at 96 DPI
              height: 1123, // A4 height in pixels at 96 DPI
            })

            const imgData = canvas.toDataURL("image/png")
            const pdf = new jsPDF("p", "mm", "a4")

            const imgWidth = 210 // A4 width in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width

            pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)

            const pdfBlob = pdf.output("blob")

            // Cleanup
            document.body.removeChild(container)
            root.unmount()

            resolve(pdfBlob)
          } catch (error) {
            document.body.removeChild(container)
            root.unmount()
            reject(error)
          }
        }, 1000)
      })
    } catch (error) {
      console.error("Error generating PDF:", error)
      throw new Error("Failed to generate PDF")
    }
  }

  static async generateWord(resumeData: ResumeData, templateId: string): Promise<Blob> {
    // For Word generation, we'll create a simple HTML version
    // In a real application, you might use a library like docx
    const htmlContent = this.generateHTML(resumeData, templateId)
    const blob = new Blob([htmlContent], { type: "application/msword" })
    return blob
  }

  private static generateHTML(resumeData: ResumeData, templateId: string): string {
    // Generate HTML version for Word export
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${resumeData.personalInfo.name} - Resume</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
          .header { background: linear-gradient(to right, #2563eb, #0d9488); color: white; padding: 20px; margin-bottom: 20px; }
          .section { margin-bottom: 20px; }
          .section h2 { border-bottom: 2px solid #2563eb; padding-bottom: 5px; }
          .experience-item, .education-item { margin-bottom: 15px; border-left: 4px solid #e5e7eb; padding-left: 15px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${resumeData.personalInfo.name}</h1>
          <p>${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.location}</p>
        </div>
        
        ${
          resumeData.personalInfo.summary
            ? `
        <div class="section">
          <h2>Professional Summary</h2>
          <p>${resumeData.personalInfo.summary}</p>
        </div>
        `
            : ""
        }
        
        ${
          resumeData.experience.length > 0
            ? `
        <div class="section">
          <h2>Work Experience</h2>
          ${resumeData.experience
            .map(
              (exp) => `
            <div class="experience-item">
              <h3>${exp.position} - ${exp.company}</h3>
              <p><em>${exp.startDate} - ${exp.current ? "Present" : exp.endDate}</em></p>
              <p>${exp.description}</p>
            </div>
          `,
            )
            .join("")}
        </div>
        `
            : ""
        }
        
        ${
          resumeData.education.length > 0
            ? `
        <div class="section">
          <h2>Education</h2>
          ${resumeData.education
            .map(
              (edu) => `
            <div class="education-item">
              <h3>${edu.degree} in ${edu.field}</h3>
              <p>${edu.institution} | ${edu.startDate} - ${edu.endDate}</p>
              ${edu.gpa ? `<p>GPA: ${edu.gpa}</p>` : ""}
            </div>
          `,
            )
            .join("")}
        </div>
        `
            : ""
        }
        
        ${
          resumeData.skills.length > 0
            ? `
        <div class="section">
          <h2>Skills</h2>
          <p>${resumeData.skills.map((skill) => `${skill.name} (${skill.level})`).join(", ")}</p>
        </div>
        `
            : ""
        }
      </body>
      </html>
    `
  }
}
