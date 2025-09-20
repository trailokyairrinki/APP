import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Users, BookOpen, FileText, BarChart3, ArrowLeft, User, Plus } from "lucide-react";

interface TeacherDashboardProps {
  onBack: () => void;
}

export function TeacherDashboard({ onBack }: TeacherDashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-green-700 hover:bg-green-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-green-600" />
            <span className="text-green-900">Welcome, Teacher!</span>
          </div>
        </div>

        {/* Welcome Section */}
        <Card className="p-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl">Teacher Dashboard</h1>
              <p className="text-green-100">Manage your classes and track student progress</p>
            </div>
            <Button className="bg-white text-green-600 hover:bg-green-50">
              <Plus className="w-4 h-4 mr-2" />
              Create Course
            </Button>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 text-center">
            <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-green-900">156</p>
              <p className="text-sm text-green-600">Total Students</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <BookOpen className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-green-900">12</p>
              <p className="text-sm text-green-600">Active Courses</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <FileText className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-green-900">24</p>
              <p className="text-sm text-green-600">Pending Reviews</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-green-900">87%</p>
              <p className="text-sm text-green-600">Avg. Performance</p>
            </div>
          </Card>
        </div>

        {/* Recent Courses and Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Courses */}
          <div className="space-y-4">
            <h2 className="text-xl text-green-900">My Courses</h2>
            
            <div className="space-y-3">
              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h3 className="text-green-900">Mathematics Class 10</h3>
                    <p className="text-sm text-green-600">45 students enrolled</p>
                    <div className="flex gap-2">
                      <Badge variant="secondary">Active</Badge>
                      <Badge variant="outline">12 lessons</Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-green-300 text-green-700">
                    Manage
                  </Button>
                </div>
              </Card>

              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h3 className="text-green-900">Science Class 9</h3>
                    <p className="text-sm text-green-600">38 students enrolled</p>
                    <div className="flex gap-2">
                      <Badge variant="secondary">Active</Badge>
                      <Badge variant="outline">15 lessons</Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-green-300 text-green-700">
                    Manage
                  </Button>
                </div>
              </Card>

              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h3 className="text-green-900">Hindi Literature</h3>
                    <p className="text-sm text-green-600">52 students enrolled</p>
                    <div className="flex gap-2">
                      <Badge variant="secondary">Active</Badge>
                      <Badge variant="outline">8 lessons</Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-green-300 text-green-700">
                    Manage
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="space-y-4">
            <h2 className="text-xl text-green-900">Recent Activity</h2>
            
            <div className="space-y-3">
              <Card className="p-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-green-900">New assignment submitted</p>
                    <p className="text-xs text-green-600">Mathematics Class 10 - Algebra Quiz</p>
                    <p className="text-xs text-green-500">2 hours ago</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-green-900">New student enrolled</p>
                    <p className="text-xs text-green-600">Science Class 9 - Priya Sharma joined</p>
                    <p className="text-xs text-green-500">5 hours ago</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-green-900">Weekly progress report ready</p>
                    <p className="text-xs text-green-600">Hindi Literature - Performance summary</p>
                    <p className="text-xs text-green-500">1 day ago</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-xl text-green-900">Quick Actions</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center gap-2 border-green-200 hover:bg-green-50">
              <Plus className="w-6 h-6 text-green-600" />
              <span className="text-sm">Create Course</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center gap-2 border-blue-200 hover:bg-blue-50">
              <FileText className="w-6 h-6 text-blue-600" />
              <span className="text-sm">Grade Assignments</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center gap-2 border-purple-200 hover:bg-purple-50">
              <BarChart3 className="w-6 h-6 text-purple-600" />
              <span className="text-sm">View Analytics</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center gap-2 border-yellow-200 hover:bg-yellow-50">
              <Users className="w-6 h-6 text-yellow-600" />
              <span className="text-sm">Manage Students</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}