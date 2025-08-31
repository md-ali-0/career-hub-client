import { notFound } from "next/navigation"

// Mock job data - in a real app, this would come from a database
const jobsData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp",
    location: "San Francisco, CA",
    salary: "$120k - $160k",
    type: "Full-time",
    remote: true,
    posted: "2 days ago",
    logo: "TC",
    description: `We're looking for a senior frontend developer to join our growing team and help build the next generation of web applications. You'll work with cutting-edge technologies and collaborate with a talented team of designers and engineers.

As a Senior Frontend Developer, you'll be responsible for developing user-facing features, optimizing applications for maximum speed and scalability, and ensuring the technical feasibility of UI/UX designs.`,
    requirements: [
      "5+ years of experience in frontend development",
      "Expert knowledge of React, TypeScript, and Next.js",
      "Experience with modern CSS frameworks (Tailwind CSS preferred)",
      "Strong understanding of responsive design principles",
      "Experience with version control systems (Git)",
      "Knowledge of testing frameworks (Jest, Cypress)",
      "Excellent problem-solving and communication skills",
    ],
    responsibilities: [
      "Develop new user-facing features using React and Next.js",
      "Build reusable components and front-end libraries",
      "Optimize applications for maximum speed and scalability",
      "Collaborate with design team to implement pixel-perfect UIs",
      "Participate in code reviews and maintain code quality",
      "Mentor junior developers and contribute to team growth",
      "Stay up-to-date with emerging technologies and best practices",
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Flexible work arrangements and remote options",
      "Professional development budget ($2,000/year)",
      "Unlimited PTO policy",
      "Top-tier equipment and home office setup",
      "Team retreats and company events",
    ],
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "JavaScript"],
    applicants: 45,
    companyInfo: {
      size: "201-500 employees",
      industry: "Technology",
      founded: "2018",
      website: "https://techcorp.com",
    },
  },
}

interface JobDetailPageProps {
  params: {
    jobId: string
  }
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
  const job = jobsData[params.jobId]

  if (!job) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* <CHANGE> Removed navigation component - now handled by layout */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6\
