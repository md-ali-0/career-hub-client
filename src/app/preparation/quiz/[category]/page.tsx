"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, ArrowRight, Award, CheckCircle, Clock, RotateCcw, Target, TrendingUp, XCircle } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { useEffect, useState } from "react"

// Mock quiz data
const quizData: Record<string, any> = {
  technical: {
    title: "Technical Interview Questions",
    description: "Test your programming and technical knowledge",
    questions: [
      {
        id: 1,
        question: "What is the time complexity of searching in a balanced binary search tree?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correct: 1,
        explanation: "In a balanced BST, the height is log n, so search operations take O(log n) time.",
      },
      {
        id: 2,
        question: "Which of the following is NOT a JavaScript primitive type?",
        options: ["string", "number", "object", "boolean"],
        correct: 2,
        explanation:
          "Object is not a primitive type in JavaScript. The primitive types are string, number, boolean, undefined, null, symbol, and bigint.",
      },
      {
        id: 3,
        question: "What does REST stand for in web development?",
        options: [
          "Representational State Transfer",
          "Remote State Transfer",
          "Relational State Transfer",
          "Responsive State Transfer",
        ],
        correct: 0,
        explanation: "REST stands for Representational State Transfer, an architectural style for web services.",
      },
    ],
  },
  behavioral: {
    title: "Behavioral Interview Questions",
    description: "Practice common behavioral and situational questions",
    questions: [
      {
        id: 1,
        question: "Tell me about a time when you had to work with a difficult team member.",
        options: [
          "I would avoid working with them",
          "I would complain to the manager immediately",
          "I would try to understand their perspective and find common ground",
          "I would do all the work myself",
        ],
        correct: 2,
        explanation:
          "The best approach is to try to understand their perspective and find ways to collaborate effectively.",
      },
      {
        id: 2,
        question: "How do you handle tight deadlines and pressure?",
        options: [
          "I panic and can't work effectively",
          "I prioritize tasks, communicate with stakeholders, and stay organized",
          "I work longer hours without planning",
          "I delegate everything to others",
        ],
        correct: 1,
        explanation: "Effective pressure management involves prioritization, communication, and staying organized.",
      },
    ],
  },
}

interface QuizPageProps {
  params: {
    category: string
  }
}

export default function QuizPage({ params }: QuizPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(1800) // 30 minutes
  const [quizStarted, setQuizStarted] = useState(false)

  const quiz = quizData[params.category]

  if (!quiz) {
    notFound()
  }

  useEffect(() => {
    if (quizStarted && timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      setShowResults(true)
    }
  }, [timeLeft, quizStarted, showResults])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const calculateScore = () => {
    let correct = 0
    quiz.questions.forEach((question: any, index: number) => {
      if (selectedAnswers[index] === question.correct) {
        correct++
      }
    })
    return Math.round((correct / quiz.questions.length) * 100)
  }

  const nextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const submitQuiz = () => {
    setShowResults(true)
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers([])
    setShowResults(false)
    setTimeLeft(1800)
    setQuizStarted(false)
  }

  if (!quizStarted) {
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
              <div className="flex items-center space-x-4">
                <Button variant="ghost">Sign In</Button>
                <Button>Get Started</Button>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/preparation">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Preparation
            </Button>
          </Link>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">{quiz.title}</h1>
              <p className="text-muted-foreground text-lg mb-8">{quiz.description}</p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{quiz.questions.length}</div>
                  <div className="text-muted-foreground">Questions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">30</div>
                  <div className="text-muted-foreground">Minutes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">Mixed</div>
                  <div className="text-muted-foreground">Difficulty</div>
                </div>
              </div>

              <Button size="lg" onClick={() => setQuizStarted(true)} className="text-lg px-8">
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (showResults) {
    const score = calculateScore()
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
              <div className="flex items-center space-x-4">
                <Button variant="ghost">Sign In</Button>
                <Button>Get Started</Button>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">Quiz Complete!</h1>
              <div className="text-6xl font-bold text-primary mb-4">{score}%</div>
              <p className="text-muted-foreground text-lg mb-8">
                You scored {selectedAnswers.filter((answer, index) => answer === quiz.questions[index].correct).length}{" "}
                out of {quiz.questions.length} questions correctly
              </p>

              <div className="space-y-4 mb-8">
                {quiz.questions.map((question: any, index: number) => (
                  <Card key={question.id} className="text-left border-border/30">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="mt-1">
                          {selectedAnswers[index] === question.correct ? (
                            <CheckCircle className="w-5 h-5 text-accent" />
                          ) : (
                            <XCircle className="w-5 h-5 text-destructive" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground mb-2">{question.question}</p>
                          <p className="text-sm text-muted-foreground mb-2">
                            <span className="font-medium">Your answer:</span>{" "}
                            {question.options[selectedAnswers[index]] || "Not answered"}
                          </p>
                          <p className="text-sm text-muted-foreground mb-2">
                            <span className="font-medium">Correct answer:</span> {question.options[question.correct]}
                          </p>
                          <p className="text-sm text-muted-foreground">{question.explanation}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex justify-center space-x-4">
                <Button onClick={restartQuiz} variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retake Quiz
                </Button>
                <Link href="/preparation">
                  <Button>Back to Preparation</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100
  const currentQ = quiz.questions[currentQuestion]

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
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="font-mono">{formatTime(timeLeft)}</span>
              </div>
              <Button variant="ghost">Sign In</Button>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <Card className="mb-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {quiz.questions.length}
              </span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} />
          </CardContent>
        </Card>

        {/* Question */}
        <Card className="mb-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl">{currentQ.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={selectedAnswers[currentQuestion]?.toString()}
              onValueChange={(value) => handleAnswerSelect(Number.parseInt(value))}
            >
              {currentQ.options.map((option: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={prevQuestion} disabled={currentQuestion === 0}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex space-x-2">
            {currentQuestion === quiz.questions.length - 1 ? (
              <Button onClick={submitQuiz} disabled={selectedAnswers[currentQuestion] === undefined}>
                Submit Quiz
              </Button>
            ) : (
              <Button onClick={nextQuestion} disabled={selectedAnswers[currentQuestion] === undefined}>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
