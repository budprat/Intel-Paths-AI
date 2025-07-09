import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  BookOpen, 
  Clock, 
  Target, 
  TrendingUp, 
  Award, 
  Calendar,
  Play,
  ChevronRight,
  Star,
  Users,
  Zap
} from "lucide-react";

const Dashboard = () => {
  const learningPaths = [
    {
      id: 1,
      title: "Advanced Mathematics",
      progress: 72,
      lessons: 24,
      completed: 17,
      nextLesson: "Calculus Fundamentals",
      difficulty: "Advanced",
      estimatedTime: "45 min",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      title: "Data Science Essentials",
      progress: 45,
      lessons: 32,
      completed: 14,
      nextLesson: "Statistical Analysis",
      difficulty: "Intermediate",
      estimatedTime: "60 min",
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 3,
      title: "Web Development",
      progress: 89,
      lessons: 28,
      completed: 25,
      nextLesson: "React Hooks",
      difficulty: "Beginner",
      estimatedTime: "30 min",
      color: "from-green-500 to-green-600"
    }
  ];

  const achievements = [
    { name: "Quick Learner", icon: Zap, color: "text-yellow-500" },
    { name: "Streak Master", icon: Star, color: "text-orange-500" },
    { name: "Problem Solver", icon: Target, color: "text-blue-500" },
    { name: "Team Player", icon: Users, color: "text-green-500" }
  ];

  const upcomingEvents = [
    { time: "2:00 PM", title: "AI Tutoring Session", type: "session" },
    { time: "4:30 PM", title: "Study Group Meeting", type: "group" },
    { time: "Tomorrow", title: "Math Assessment", type: "assessment" }
  ];

  return (
    <section id="dashboard" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Your Learning Dashboard</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Track your progress, continue your learning journey, and discover personalized recommendations
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="learning-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">89%</div>
                    <div className="text-sm text-muted-foreground">Overall Progress</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="learning-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">47h</div>
                    <div className="text-sm text-muted-foreground">Learning Time</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="learning-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">156</div>
                    <div className="text-sm text-muted-foreground">Lessons Completed</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="learning-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-sm text-muted-foreground">Achievements</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard Content */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Learning Paths */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">Continue Learning</h3>
                <Button variant="outline" size="sm">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-4">
                {learningPaths.map((path) => (
                  <Card key={path.id} className="learning-card group hover:shadow-lg cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${path.color}`}></div>
                          <h4 className="font-semibold">{path.title}</h4>
                          <span className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                            {path.difficulty}
                          </span>
                        </div>
                        <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => window.location.href = `/lesson/${path.id}`}>
                          <Play className="w-4 h-4 mr-1" />
                          Continue
                        </Button>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>{path.completed} of {path.lessons} lessons</span>
                          <span>{path.progress}% complete</span>
                        </div>
                        
                        <Progress value={path.progress} className="h-2" />
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Next: <span className="text-foreground font-medium">{path.nextLesson}</span>
                          </span>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {path.estimatedTime}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* AI Tutor */}
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary" />
                    AI Tutor
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Need help with a concept? Chat with your AI tutor for personalized assistance.
                  </p>
                   <Button className="w-full" onClick={() => window.location.href = '/assessment/1'}>
                    Take Assessment
                  </Button>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-warning" />
                    Recent Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                      <achievement.icon className={`w-5 h-5 ${achievement.color}`} />
                      <span className="text-sm font-medium">{achievement.name}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Upcoming
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                      <div className="text-sm font-medium text-primary min-w-[4rem]">
                        {event.time}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{event.title}</div>
                        <div className="text-xs text-muted-foreground capitalize">{event.type}</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;