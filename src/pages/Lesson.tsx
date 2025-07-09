import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  BookmarkPlus, 
  BookmarkCheck,
  CheckCircle,
  Circle,
  StickyNote,
  Download,
  Share
} from "lucide-react";

interface LessonData {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  videoUrl: string;
  transcript: string;
  exercises: Exercise[];
  progress: number;
  isBookmarked: boolean;
  userNotes: string;
}

interface Exercise {
  id: string;
  type: "multiple-choice" | "code" | "text";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  completed: boolean;
}

const Lesson = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [lessonData, setLessonData] = useState<LessonData>({
    id: lessonId || "1",
    title: "Introduction to Machine Learning",
    description: "Learn the fundamentals of machine learning, including key concepts, algorithms, and real-world applications.",
    duration: "45 minutes",
    difficulty: "Beginner",
    videoUrl: "https://example.com/video",
    transcript: "Welcome to Introduction to Machine Learning. In this lesson, we'll explore the fundamental concepts that drive artificial intelligence and how machines can learn from data to make predictions and decisions...",
    exercises: [
      {
        id: "1",
        type: "multiple-choice",
        question: "What is the primary goal of supervised learning?",
        options: [
          "To find hidden patterns in data",
          "To predict outcomes based on labeled training data",
          "To reduce the dimensions of data",
          "To cluster similar data points"
        ],
        correctAnswer: "To predict outcomes based on labeled training data",
        explanation: "Supervised learning uses labeled training data to learn patterns and make predictions on new, unseen data.",
        completed: false
      },
      {
        id: "2",
        type: "text",
        question: "Explain the difference between classification and regression in your own words.",
        correctAnswer: "Classification predicts categories while regression predicts continuous values",
        explanation: "Classification assigns data to discrete categories (like spam/not spam), while regression predicts continuous numerical values (like house prices).",
        completed: false
      }
    ],
    progress: 65,
    isBookmarked: false,
    userNotes: ""
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  const handleBookmark = () => {
    setLessonData(prev => ({ ...prev, isBookmarked: !prev.isBookmarked }));
    toast({
      title: lessonData.isBookmarked ? "Bookmark removed" : "Bookmark added",
      description: lessonData.isBookmarked ? "Lesson removed from bookmarks" : "Lesson saved to bookmarks"
    });
  };

  const handleSaveNotes = () => {
    toast({
      title: "Notes saved",
      description: "Your notes have been saved successfully"
    });
  };

  const handleExerciseSubmit = () => {
    const exercise = lessonData.exercises[currentExercise];
    const isCorrect = userAnswer.toLowerCase().includes(exercise.correctAnswer.toLowerCase());
    
    setShowFeedback(true);
    
    if (isCorrect) {
      const updatedExercises = [...lessonData.exercises];
      updatedExercises[currentExercise].completed = true;
      setLessonData(prev => ({ ...prev, exercises: updatedExercises }));
      
      toast({
        title: "Correct!",
        description: "Great job! You got it right."
      });
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-success text-success-foreground";
      case "Intermediate": return "bg-warning text-warning-foreground";
      case "Advanced": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{lessonData.title}</h1>
                <div className="flex items-center gap-4 mt-1">
                  <Badge className={getDifficultyColor(lessonData.difficulty)}>
                    {lessonData.difficulty}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{lessonData.duration}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleBookmark}>
                {lessonData.isBookmarked ? 
                  <BookmarkCheck className="w-4 h-4 mr-2" /> : 
                  <BookmarkPlus className="w-4 h-4 mr-2" />
                }
                {lessonData.isBookmarked ? "Bookmarked" : "Bookmark"}
              </Button>
              <Button variant="outline" size="sm">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Lesson Progress</span>
              <span className="text-sm text-muted-foreground">{lessonData.progress}% Complete</span>
            </div>
            <Progress value={lessonData.progress} className="h-3" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video & Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <Card className="learning-card">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                    <Button
                      size="lg"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="bg-primary/90 hover:bg-primary text-primary-foreground"
                    >
                      {isPlaying ? 
                        <Pause className="w-8 h-8" /> : 
                        <Play className="w-8 h-8 ml-1" />
                      }
                    </Button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <Progress value={35} className="h-1" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Content Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="transcript">Transcript</TabsTrigger>
                <TabsTrigger value="exercises">Exercises</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                <Card className="learning-card">
                  <CardHeader>
                    <CardTitle>Lesson Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {lessonData.description}
                    </p>
                    <div className="mt-6 space-y-4">
                      <h4 className="font-semibold text-foreground">Learning Objectives</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-success mt-0.5" />
                          <span className="text-muted-foreground">Understand key machine learning concepts</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-success mt-0.5" />
                          <span className="text-muted-foreground">Identify different types of learning algorithms</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Circle className="w-5 h-5 text-muted-foreground mt-0.5" />
                          <span className="text-muted-foreground">Apply basic ML concepts to real problems</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="transcript" className="space-y-4">
                <Card className="learning-card">
                  <CardHeader>
                    <CardTitle>Video Transcript</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none text-muted-foreground">
                      <p>{lessonData.transcript}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="exercises" className="space-y-4">
                <Card className="learning-card">
                  <CardHeader>
                    <CardTitle>Interactive Exercises</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {lessonData.exercises.map((exercise, index) => (
                      <div key={exercise.id} className="space-y-4 p-4 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-foreground">Exercise {index + 1}</h4>
                          {exercise.completed && (
                            <Badge className="bg-success text-success-foreground">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground">{exercise.question}</p>
                        
                        {exercise.type === "multiple-choice" && exercise.options && (
                          <div className="space-y-2">
                            {exercise.options.map((option, optionIndex) => (
                              <label key={optionIndex} className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="radio"
                                  name={`exercise-${exercise.id}`}
                                  value={option}
                                  onChange={(e) => setUserAnswer(e.target.value)}
                                  className="text-primary"
                                />
                                <span className="text-sm text-foreground">{option}</span>
                              </label>
                            ))}
                          </div>
                        )}
                        
                        {exercise.type === "text" && (
                          <Textarea
                            placeholder="Enter your answer..."
                            value={currentExercise === index ? userAnswer : ""}
                            onChange={(e) => {
                              setCurrentExercise(index);
                              setUserAnswer(e.target.value);
                            }}
                            className="min-h-[100px]"
                          />
                        )}
                        
                        <div className="flex gap-2">
                          <Button 
                            onClick={handleExerciseSubmit}
                            disabled={!userAnswer || exercise.completed}
                            className="bg-primary hover:bg-primary-hover"
                          >
                            Submit Answer
                          </Button>
                          {showFeedback && currentExercise === index && (
                            <div className="flex-1 p-3 bg-muted rounded-lg">
                              <p className="text-sm text-muted-foreground">{exercise.explanation}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notes */}
            <Card className="learning-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <StickyNote className="w-5 h-5" />
                  My Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Take notes while learning..."
                  value={lessonData.userNotes}
                  onChange={(e) => setLessonData(prev => ({ ...prev, userNotes: e.target.value }))}
                  className="min-h-[200px] resize-none"
                />
                <Button onClick={handleSaveNotes} className="w-full">
                  Save Notes
                </Button>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card className="learning-card">
              <CardHeader>
                <CardTitle>Additional Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Download Slides
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Exercise Solutions
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Additional Reading
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;