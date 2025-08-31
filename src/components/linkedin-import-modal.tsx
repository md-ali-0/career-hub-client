"use client"

import { simulateLinkedInImport, type LinkedInProfile } from "@//lib/linkedin-import"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { AlertCircle, Award, Briefcase, CheckCircle, GraduationCap, Loader2, User } from "lucide-react"
import { useState } from "react"

interface LinkedInImportModalProps {
  isOpen: boolean
  onClose: () => void
  onImport: (data: LinkedInProfile) => void
}

export function LinkedInImportModal({ isOpen, onClose, onImport }: LinkedInImportModalProps) {
  const [step, setStep] = useState<"connect" | "importing" | "preview" | "success">("connect")
  const [linkedinData, setLinkedinData] = useState<LinkedInProfile | null>(null)
  const [error, setError] = useState<string>("")

  const handleConnect = async () => {
    setStep("importing")
    setError("")

    try {
      const data = await simulateLinkedInImport()
      setLinkedinData(data)
      setStep("preview")
    } catch (err) {
      setError("Failed to connect to LinkedIn. Please try again.")
      setStep("connect")
    }
  }

  const handleImport = () => {
    if (linkedinData) {
      onImport(linkedinData)
      setStep("success")
      setTimeout(() => {
        onClose()
        resetModal()
      }, 2000)
    }
  }

  const resetModal = () => {
    setStep("connect")
    setLinkedinData(null)
    setError("")
  }

  const handleClose = () => {
    onClose()
    resetModal()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        {/* Connect Step */}
        {step === "connect" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                Import from LinkedIn
              </DialogTitle>
              <DialogDescription>
                Connect your LinkedIn account to automatically import your professional information
              </DialogDescription>
            </DialogHeader>

            <div className="py-6">
              <div className="text-center space-y-4">
                <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-6">
                  <svg className="w-16 h-16 text-blue-600 mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Save Time with LinkedIn Import</h3>
                  <p className="text-muted-foreground text-sm">
                    We'll automatically import your work experience, education, skills, and contact information from
                    your LinkedIn profile.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="w-4 h-4 text-primary" />
                    Personal Information
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="w-4 h-4 text-primary" />
                    Work Experience
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Education
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-4 h-4 text-primary" />
                    Skills
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleConnect} className="bg-blue-600 hover:bg-blue-700">
                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                Connect LinkedIn
              </Button>
            </DialogFooter>
          </>
        )}

        {/* Importing Step */}
        {step === "importing" && (
          <>
            <DialogHeader>
              <DialogTitle>Importing from LinkedIn</DialogTitle>
              <DialogDescription>Please wait while we fetch your professional information...</DialogDescription>
            </DialogHeader>

            <div className="py-8 text-center">
              <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Connecting to LinkedIn and importing your data...</p>
            </div>
          </>
        )}

        {/* Preview Step */}
        {step === "preview" && linkedinData && (
          <>
            <DialogHeader>
              <DialogTitle>Review Imported Data</DialogTitle>
              <DialogDescription>
                Review the information we found on your LinkedIn profile before importing
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 max-h-96 overflow-y-auto">
              {/* Personal Info */}
              <div>
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Personal Information
                </h4>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
                  <div>
                    <strong>Name:</strong> {linkedinData.personalInfo.fullName}
                  </div>
                  <div>
                    <strong>Email:</strong> {linkedinData.personalInfo.email}
                  </div>
                  <div>
                    <strong>Location:</strong> {linkedinData.personalInfo.location}
                  </div>
                  <div>
                    <strong>Summary:</strong> {linkedinData.personalInfo.summary.substring(0, 100)}...
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  Work Experience ({linkedinData.experiences.length} positions)
                </h4>
                <div className="space-y-3">
                  {linkedinData.experiences.slice(0, 2).map((exp, index) => (
                    <div key={index} className="bg-muted/50 rounded-lg p-4 text-sm">
                      <div className="font-medium">
                        {exp.position} at {exp.company}
                      </div>
                      <div className="text-muted-foreground">
                        {exp.location} • {exp.current ? "Current" : "Past"}
                      </div>
                    </div>
                  ))}
                  {linkedinData.experiences.length > 2 && (
                    <div className="text-sm text-muted-foreground text-center">
                      +{linkedinData.experiences.length - 2} more positions
                    </div>
                  )}
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  Education ({linkedinData.education.length} entries)
                </h4>
                <div className="space-y-3">
                  {linkedinData.education.map((edu, index) => (
                    <div key={index} className="bg-muted/50 rounded-lg p-4 text-sm">
                      <div className="font-medium">
                        {edu.degree} in {edu.field}
                      </div>
                      <div className="text-muted-foreground">{edu.institution}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" />
                  Skills ({linkedinData.skills.length} skills)
                </h4>
                <div className="flex flex-wrap gap-2">
                  {linkedinData.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill.name} ({skill.level})
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleImport}>Import Data</Button>
            </DialogFooter>
          </>
        )}

        {/* Success Step */}
        {step === "success" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
                Import Successful!
              </DialogTitle>
              <DialogDescription>Your LinkedIn data has been successfully imported to your resume</DialogDescription>
            </DialogHeader>

            <div className="py-6 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-muted-foreground">
                All your professional information has been imported. You can now review and customize your resume.
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
