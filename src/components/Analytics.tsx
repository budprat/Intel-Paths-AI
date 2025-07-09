import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Award, 
  BookOpen, 
  Brain,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Users,
  CheckCircle,
  ArrowUp,
  ArrowDown
} from "lucide-react";

const Analytics = () => {
  const skillAreas = [
    { name: "Mathematics", current: 85, target: 90, change: "+5%" },
    { name: "Science", current: 78, target: 85, change: "+3%" },
    { name: "Programming", current: 92, target: 95, change: "+8%" },
    { name: "Language Arts", current: 76, target: 80, change: "+2%" },
    { name: "History", current: 82, target: 85, change: "+4%" }
  ];

  const weeklyProgress = [
    { day: "Mon", hours: 2.5, completed: 4 },
    { day: "Tue", hours: 3.2, completed: 6 },
    { day: "Wed", hours: 1.8, completed: 3 },
    { day: "Thu", hours: 4.1, completed: 8 },
    { day: "Fri", hours: 2.9, completed: 5 },
    { day: "Sat", hours: 3.8, completed: 7 },
    { day: "Sun", hours: 2.2, completed: 4 }
  ];

  const learningInsights = [
    {
      icon: Brain,
      title: "Peak Learning Time",
      value: "2:00 PM - 4:00 PM",
      description: "You're most productive during afternoon hours",
      color: "text-purple-500"
    },
    {
      icon: Target,
      title: "Accuracy Rate",
      value: "94.2%",
      description: "Excellent problem-solving consistency",
      color: "text-green-500"
    },
    {
      icon: Zap,
      title: "Learning Streak",
      value: "15 days",
      description: "Keep up the momentum!",
      color: "text-yellow-500"
    },
    {
      icon: Users,
      title: "Peer Ranking",
      value: "Top 10%",
      description: "Among learners in your cohort",
      color: "text-blue-500"
    }
  ];

  const recentAchievements = [
    { name: "Math Wizard", date: "Today", points: 100 },
    { name: "Problem Solver", date: "Yesterday", points: 75 },
    { name: "Study Streak", date: "2 days ago", points: 50 },
    { name: "Quick Learner", date: "3 days ago", points: 80 }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Learning Analytics</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive insights into your learning journey with AI-powered analytics
            </p>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="learning-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">87.3%</div>
                    <div className="text-sm text-muted-foreground">Overall Progress</div>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <ArrowUp className="w-3 h-3" />
                      +12% this month
                    </div>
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
                    <div className="text-2xl font-bold">42.5h</div>
                    <div className="text-sm text-muted-foreground">This Month</div>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <ArrowUp className="w-3 h-3" />
                      +8h from last month
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="learning-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">184</div>
                    <div className="text-sm text-muted-foreground">Lessons Completed</div>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <ArrowUp className="w-3 h-3" />
                      +23 this week
                    </div>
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
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-sm text-muted-foreground">Points Earned</div>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <ArrowUp className="w-3 h-3" />
                      +156 this week
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Analytics */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Skill Progress */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Skill Area Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skillAreas.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {skill.change}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {skill.current}% / {skill.target}%
                          </span>
                        </div>
                      </div>
                      <Progress value={skill.current} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Weekly Activity */}
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Weekly Learning Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-2">
                    {weeklyProgress.map((day, index) => (
                      <div key={index} className="text-center space-y-2">
                        <div className="text-xs text-muted-foreground font-medium">{day.day}</div>
                        <div 
                          className="w-full bg-primary/20 rounded-lg flex items-end justify-center text-xs font-medium text-primary"
                          style={{ height: `${Math.max(day.hours * 20, 20)}px` }}
                        >
                          {day.hours}h
                        </div>
                        <div className="text-xs text-muted-foreground">{day.completed} tasks</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Learning Insights */}
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-primary" />
                    AI Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {learningInsights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-muted flex items-center justify-center ${insight.color}`}>
                        <insight.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{insight.title}</div>
                        <div className="font-bold text-lg">{insight.value}</div>
                        <div className="text-xs text-muted-foreground">{insight.description}</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Achievements */}
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-warning" />
                    Recent Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentAchievements.map((achievement, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{achievement.name}</div>
                        <div className="text-xs text-muted-foreground">{achievement.date}</div>
                      </div>
                      <Badge className="bg-warning/10 text-warning border-warning/20">
                        +{achievement.points} pts
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Study Goals */}
              <Card className="learning-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Monthly Goals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Study Hours</span>
                      <span>42.5 / 60h</span>
                    </div>
                    <Progress value={71} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Lessons Completed</span>
                      <span>184 / 200</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Skill Assessments</span>
                      <span>8 / 10</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;