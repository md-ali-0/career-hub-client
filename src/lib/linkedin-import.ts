export interface LinkedInProfile {
  personalInfo: {
    fullName: string
    email: string
    phone: string
    location: string
    website: string
    linkedin: string
    summary: string
  }
  experiences: Array<{
    company: string
    position: string
    location: string
    startDate: string
    endDate: string
    current: boolean
    description: string
  }>
  education: Array<{
    institution: string
    degree: string
    field: string
    startDate: string
    endDate: string
    gpa?: string
  }>
  skills: Array<{
    name: string
    level: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  }>
}

// Mock LinkedIn data for demonstration
const mockLinkedInData: LinkedInProfile = {
  personalInfo: {
    fullName: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 987-6543",
    location: "San Francisco, CA",
    website: "https://sarahjohnson.dev",
    linkedin: "linkedin.com/in/sarahjohnson",
    summary:
      "Experienced Software Engineer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about building scalable applications and leading cross-functional teams to deliver innovative solutions.",
  },
  experiences: [
    {
      company: "TechCorp Inc.",
      position: "Senior Software Engineer",
      location: "San Francisco, CA",
      startDate: "2022-03",
      endDate: "",
      current: true,
      description:
        "Lead development of microservices architecture serving 1M+ users. Implemented CI/CD pipelines reducing deployment time by 60%. Mentored junior developers and conducted technical interviews.",
    },
    {
      company: "StartupXYZ",
      position: "Full Stack Developer",
      location: "San Francisco, CA",
      startDate: "2020-06",
      endDate: "2022-02",
      current: false,
      description:
        "Built responsive web applications using React and Node.js. Collaborated with design team to implement pixel-perfect UI components. Optimized database queries improving performance by 40%.",
    },
    {
      company: "Digital Agency",
      position: "Frontend Developer",
      location: "Remote",
      startDate: "2019-01",
      endDate: "2020-05",
      current: false,
      description:
        "Developed custom WordPress themes and plugins for client websites. Implemented responsive designs and ensured cross-browser compatibility. Worked with clients to gather requirements and provide technical solutions.",
    },
  ],
  education: [
    {
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2015-08",
      endDate: "2019-05",
      gpa: "3.8",
    },
  ],
  skills: [
    { name: "JavaScript", level: "Expert" },
    { name: "React", level: "Expert" },
    { name: "Node.js", level: "Advanced" },
    { name: "TypeScript", level: "Advanced" },
    { name: "Python", level: "Intermediate" },
    { name: "AWS", level: "Advanced" },
    { name: "Docker", level: "Intermediate" },
    { name: "GraphQL", level: "Advanced" },
  ],
}

export const simulateLinkedInImport = async (): Promise<LinkedInProfile> => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // In a real implementation, this would:
  // 1. Redirect to LinkedIn OAuth
  // 2. Get authorization from user
  // 3. Fetch profile data using LinkedIn API
  // 4. Parse and structure the data

  return mockLinkedInData
}

export const parseLinkedInData = (linkedinData: any): LinkedInProfile => {
  // In a real implementation, this would parse actual LinkedIn API response
  // For now, we return the mock data
  return mockLinkedInData
}
