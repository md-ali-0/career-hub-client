import { ModernTemplate } from "./modern-template"
import { ClassicTemplate } from "./classic-template"
import type { TemplateConfig } from "./template-types"

export const RESUME_TEMPLATES: Record<string, TemplateConfig> = {
  modern: {
    id: "modern",
    name: "Modern Professional",
    description: "Clean design with gradient header and modern typography",
    category: "modern",
    preview: "/modern-resume-template.png",
    colors: {
      primary: "#2563eb",
      secondary: "#0d9488",
      accent: "#06b6d4",
      text: "#1f2937",
      background: "#ffffff",
    },
  },
  classic: {
    id: "classic",
    name: "Classic Executive",
    description: "Traditional layout with serif fonts and clean lines",
    category: "classic",
    preview: "/classic-resume-template.png",
    colors: {
      primary: "#1f2937",
      secondary: "#4b5563",
      accent: "#6b7280",
      text: "#111827",
      background: "#ffffff",
    },
  },
}

export const TEMPLATE_COMPONENTS = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
}

export * from "./template-types"
export { ModernTemplate, ClassicTemplate }
