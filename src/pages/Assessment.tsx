import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Trophy,
  RotateCcw,
  Eye
} from "lucide-react";

interface Question {
  id: string;
  type: "multiple-choice" | "true-false" | "short-answer" | "code";
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
  points: number;
}

interface Assessment {
  id: string;
  title: string;
  description: string;
  timeLimit: number; // in minutes
  totalQuestions: number;
  totalPoints: number;
  passingScore: number;
  questions: Question[];
  isAdaptive: boolean;
}

interface UserAnswer {
  questionId: string;
  answer: string;
  isCorrect: boolean;
  timeSpent: number;
}

const Assessment = () => {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [assessment] = useState<Assessment>({
    id: assessmentId || "1",
    title: "Machine Learning Fundamentals Quiz",
    description: "Test your understanding of basic machine learning concepts, algorithms, and applications.",
    timeLimit: 30,
    totalQuestions: 10,
    totalPoints: 100,
    passingScore: 70,
    isAdaptive: true,
    questions: [
      {
        id: "q1",
        type: "multiple-choice",
        question: "What is the main difference between supervised and unsupervised learning?",
        options: [
          "Supervised learning uses labeled data, unsupervised learning doesn't",
          "Supervised learning is faster than unsupervised learning",
          "Supervised learning works with smaller datasets",
          "There is no difference between them"
        ],
        correctAnswer: "Supervised learning uses labeled data, unsupervised learning doesn't",
        explanation: "Supervised learning algorithms learn from labeled training data where the correct output is known, while unsupervised learning finds patterns in data without labeled examples.",
        difficulty: "Easy",
        points: 8
      },
      {
        id: "q2",
        type: "true-false",
        question: "Overfitting occurs when a model performs well on training data but poorly on new, unseen data.",
        correctAnswer: "true",
        explanation: "This is correct. Overfitting happens when a model learns the training data too specifically, including noise and outliers, making it perform poorly on new data.",
        difficulty: "Medium",
        points: 10
      },
      {
        id: "q3",
        type: "short-answer",
        question: "Name three common evaluation metrics for classification problems.",
        correctAnswer: ["accuracy", "precision", "recall", "f1", "score"],
        explanation: "Common classification metrics include accuracy, precision, recall, F1-score, and AUC-ROC. Each provides different insights into model performance.",
        difficulty: "Medium",
        points: 12
      },
      {
        id: "q4",
        type: "multiple-choice",
        question: "Which algorithm is typically used for linear regression?",
        options: [
          "K-means clustering",
          "Decision trees",
          "Ordinary least squares",
          "Random forest"
        ],
        correctAnswer: "Ordinary least squares",
        explanation: "Ordinary least squares (OLS) is the most common method for linear regression, minimizing the sum of squared residuals.",
        difficulty: "Hard",
        points: 15
      }
    ]
  });

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(assessment.timeLimit * 60); // in seconds
  const [isStarted, setIsStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  // Timer effect
  useEffect(() => {
    if (isStarted && !isCompleted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitAssessment();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isStarted, isCompleted, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startAssessment = () => {
    setIsStarted(true);
    setStartTime(Date.now());
    toast({
      title: "Assessment Started",
      description: `You have ${assessment.timeLimit} minutes to complete this assessment.`
    });
  };

  const handleAnswerChange = (answer: string) => {
    setCurrentAnswer(answer);
  };

  const handleNextQuestion = () => {
    const currentQuestion = assessment.questions[currentQuestionIndex];
    const isCorrect = checkAnswer(currentQuestion, currentAnswer);
    
    const userAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      answer: currentAnswer,
      isCorrect,
      timeSpent: startTime ? Math.floor((Date.now() - startTime) / 1000) : 0
    };

    setUserAnswers(prev => [...prev.filter(ua => ua.questionId !== currentQuestion.id), userAnswer]);
    
    if (currentQuestionIndex < assessment.questions.length - 1) {
      // Adaptive logic: if answer is wrong and assessment is adaptive, potentially adjust difficulty
      if (assessment.isAdaptive && !isCorrect) {
        // In a real implementation, this would select easier questions
        console.log("Adapting difficulty based on incorrect answer");
      }
      
      setCurrentQuestionIndex(prev => prev + 1);
      setCurrentAnswer("");
      setStartTime(Date.now());
    } else {
      handleSubmitAssessment();
    }
  };

  const checkAnswer = (question: Question, answer: string) => {
    if (question.type === "multiple-choice" || question.type === "true-false") {
      return answer.toLowerCase() === question.correctAnswer.toString().toLowerCase();
    } else if (question.type === "short-answer") {
      const correctAnswers = Array.isArray(question.correctAnswer) 
        ? question.correctAnswer 
        : [question.correctAnswer];
      return correctAnswers.some(correct => 
        answer.toLowerCase().includes(correct.toLowerCase())
      );
    }
    return false;
  };

  const handleSubmitAssessment = () => {
    setIsCompleted(true);
    setIsStarted(false);
    calculateResults();
    toast({
      title: "Assessment Completed",
      description: "Your responses have been submitted successfully."
    });
  };

  const calculateResults = () => {
    const totalPoints = userAnswers.reduce((sum, answer) => {
      const question = assessment.questions.find(q => q.id === answer.questionId);
      return sum + (answer.isCorrect ? (question?.points || 0) : 0);
    }, 0);
    
    const percentage = Math.round((totalPoints / assessment.totalPoints) * 100);
    return { totalPoints, percentage };
  };

  const restartAssessment = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setCurrentAnswer("");
    setTimeRemaining(assessment.timeLimit * 60);
    setIsStarted(false);
    setIsCompleted(false);
    setShowResults(false);
    setStartTime(null);
  };

  const currentQuestion = assessment.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / assessment.questions.length) * 100;
  const results = isCompleted ? calculateResults() : null;

  if (!isStarted && !isCompleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="container max-w-2xl mx-auto px-6">
          <Card className="learning-card">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-gradient mb-4">
                {assessment.title}
              </CardTitle>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {assessment.description}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-primary">{assessment.totalQuestions}</div>
                  <div className="text-sm text-muted-foreground">Questions</div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-primary">{assessment.timeLimit}</div>
                  <div className="text-sm text-muted-foreground">Minutes</div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-primary">{assessment.totalPoints}</div>
                  <div className="text-sm text-muted-foreground">Total Points</div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-2xl font-bold text-primary">{assessment.passingScore}%</div>
                  <div className="text-sm text-muted-foreground">Passing Score</div>
                </div>
              </div>

              {assessment.isAdaptive && (
                <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-accent" />
                    <span className="font-medium text-accent">Adaptive Assessment</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    This assessment adapts to your performance. Question difficulty may change based on your answers.
                  </p>
                </div>
              )}

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => navigate("/")} className="flex-1">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
                <Button onClick={startAssessment} className="flex-1 bg-primary hover:bg-primary-hover">
                  Start Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (isCompleted && results) {
    const passed = results.percentage >= assessment.passingScore;
    
    return (
      <div className="min-h-screen bg-background">
        <div className="container max-w-4xl mx-auto px-6 py-8">
          <Card className="learning-card">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                {passed ? (
                  <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-success" />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-warning/20 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-8 h-8 text-warning" />
                  </div>
                )}
              </div>
              <CardTitle className="text-3xl font-bold">
                {passed ? "Congratulations!" : "Keep Learning!"}
              </CardTitle>
              <p className="text-muted-foreground">
                {passed 
                  ? "You've successfully completed the assessment!" 
                  : "You can retake this assessment to improve your score."
                }
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-3xl font-bold text-primary">{results.percentage}%</div>
                  <div className="text-sm text-muted-foreground">Final Score</div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-3xl font-bold text-primary">{results.totalPoints}</div>
                  <div className="text-sm text-muted-foreground">Points Earned</div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <div className="text-3xl font-bold text-primary">
                    {userAnswers.filter(a => a.isCorrect).length}/{assessment.questions.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Correct Answers</div>
                </div>
              </div>

              {showResults && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Question Review</h3>
                  {assessment.questions.map((question, index) => {
                    const userAnswer = userAnswers.find(ua => ua.questionId === question.id);
                    return (
                      <div key={question.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium">Question {index + 1}</h4>
                          {userAnswer?.isCorrect ? (
                            <CheckCircle className="w-5 h-5 text-success" />
                          ) : (
                            <XCircle className="w-5 h-5 text-destructive" />
                          )}
                        </div>
                        <p className="text-muted-foreground mb-3">{question.question}</p>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium">Your answer: </span>
                            <span className={userAnswer?.isCorrect ? "text-success" : "text-destructive"}>
                              {userAnswer?.answer || "No answer"}
                            </span>
                          </div>
                          <div>
                            <span className="font-medium">Correct answer: </span>
                            <span className="text-success">{question.correctAnswer.toString()}</span>
                          </div>
                          <div className="p-2 bg-muted rounded text-muted-foreground">
                            {question.explanation}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowResults(!showResults)}
                  className="flex-1"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  {showResults ? "Hide" : "Show"} Detailed Results
                </Button>
                <Button variant="outline" onClick={restartAssessment} className="flex-1">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retake Assessment
                </Button>
                <Button onClick={() => navigate("/")} className="flex-1">
                  Back to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">{assessment.title}</h1>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-sm text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {assessment.questions.length}
                </span>
                <Badge className="bg-primary text-primary-foreground">
                  {currentQuestion.difficulty}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {currentQuestion.points} points
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4" />
                <span className={timeRemaining < 300 ? "text-destructive font-bold" : "text-muted-foreground"}>
                  {formatTime(timeRemaining)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="container max-w-4xl mx-auto px-6 py-8">
        <Card className="learning-card">
          <CardHeader>
            <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentQuestion.type === "multiple-choice" && currentQuestion.options && (
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <label key={index} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <input
                      type="radio"
                      name="answer"
                      value={option}
                      checked={currentAnswer === option}
                      onChange={(e) => handleAnswerChange(e.target.value)}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-foreground">{option}</span>
                  </label>
                ))}
              </div>
            )}

            {currentQuestion.type === "true-false" && (
              <div className="space-y-3">
                {["True", "False"].map((option) => (
                  <label key={option} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <input
                      type="radio"
                      name="answer"
                      value={option.toLowerCase()}
                      checked={currentAnswer === option.toLowerCase()}
                      onChange={(e) => handleAnswerChange(e.target.value)}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-foreground">{option}</span>
                  </label>
                ))}
              </div>
            )}

            {currentQuestion.type === "short-answer" && (
              <Textarea
                placeholder="Enter your answer..."
                value={currentAnswer}
                onChange={(e) => handleAnswerChange(e.target.value)}
                className="min-h-[120px]"
              />
            )}

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                disabled={currentQuestionIndex === 0}
                onClick={() => {
                  setCurrentQuestionIndex(prev => prev - 1);
                  setCurrentAnswer("");
                }}
              >
                Previous
              </Button>
              <Button 
                onClick={handleNextQuestion}
                disabled={!currentAnswer}
                className="bg-primary hover:bg-primary-hover"
              >
                {currentQuestionIndex === assessment.questions.length - 1 ? "Submit Assessment" : "Next Question"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Assessment;