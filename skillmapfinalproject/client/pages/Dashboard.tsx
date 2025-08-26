import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { 
  Plus,
  BookOpen,
  TrendingUp,
  Target,
  Award,
  Calendar,
  Clock,
  User,
  Settings,
  BarChart3,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function Dashboard() {
  const { state: authState } = useAuth();
  const { state: appState } = useApp();
  const user = authState.user;

  // Mock user progress data
  const userStats = {
    roadmapsCreated: 3,
    skillsLearned: 12,
    coursesCompleted: 8,
    progressPercentage: 68
  };

  const recentRoadmaps = [
    {
      id: 1,
      title: 'Full Stack Developer',
      progress: 45,
      lastUpdated: '2 days ago',
      status: 'in-progress'
    },
    {
      id: 2,
      title: 'Data Science Career',
      progress: 78,
      lastUpdated: '1 week ago',
      status: 'in-progress'
    },
    {
      id: 3,
      title: 'UX Designer Transition',
      progress: 100,
      lastUpdated: '2 weeks ago',
      status: 'completed'
    }
  ];

  const upcomingTasks = [
    {
      id: 1,
      title: 'Complete React Fundamentals Course',
      type: 'course',
      dueDate: 'Tomorrow',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Practice JavaScript Algorithms',
      type: 'practice',
      dueDate: 'This week',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Read "Clean Code" Chapter 3',
      type: 'reading',
      dueDate: 'Next week',
      priority: 'low'
    }
  ];

  return (
    <div className="pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-lg text-gray-600 mt-2">
                Continue your career journey and track your progress
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex space-x-4">
              <Link to="/">
                <Button className="bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500">
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Roadmap
                </Button>
              </Link>
              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Roadmaps Created</p>
                  <p className="text-3xl font-bold text-gray-900">{userStats.roadmapsCreated}</p>
                </div>
                <div className="p-3 bg-brand-100 rounded-full">
                  <Target className="h-6 w-6 text-brand-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Skills Learned</p>
                  <p className="text-3xl font-bold text-gray-900">{userStats.skillsLearned}</p>
                </div>
                <div className="p-3 bg-teal-100 rounded-full">
                  <BookOpen className="h-6 w-6 text-teal-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Courses Completed</p>
                  <p className="text-3xl font-bold text-gray-900">{userStats.coursesCompleted}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Overall Progress</p>
                  <p className="text-3xl font-bold text-gray-900">{userStats.progressPercentage}%</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Roadmaps */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Your Roadmaps</CardTitle>
                  <CardDescription>Continue your learning journey</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentRoadmaps.map((roadmap) => (
                  <div key={roadmap.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{roadmap.title}</h3>
                      <Badge 
                        variant={roadmap.status === 'completed' ? 'default' : 'secondary'}
                        className={roadmap.status === 'completed' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {roadmap.status === 'completed' ? 'Completed' : 'In Progress'}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Progress: {roadmap.progress}%</span>
                        <span>Updated {roadmap.lastUpdated}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-brand-600 to-teal-400 h-2 rounded-full transition-all"
                          style={{ width: `${roadmap.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <Button size="sm" variant="outline">
                        Continue
                      </Button>
                      <Button size="sm" variant="ghost">
                        <BarChart3 className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Tasks */}
          <div>
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl">Upcoming Tasks</CardTitle>
                <CardDescription>Stay on track with your goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                      <Badge
                        variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'}
                      >
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {task.dueDate}
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">
                  View All Tasks
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm mt-6">
              <CardHeader>
                <CardTitle className="text-xl">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate New Roadmap
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Browse Resources
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <User className="mr-2 h-4 w-4" />
                  Update Profile
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-8">
          <Card className="shadow-lg border-0 bg-gradient-to-r from-brand-50 to-teal-50">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Ready for Your Next Challenge?
                  </h2>
                  <p className="text-gray-600">
                    Based on your progress, we recommend exploring advanced topics in your field.
                  </p>
                </div>
                <Link to="/">
                  <Button className="bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500">
                    Explore Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
