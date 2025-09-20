import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { User, Users, ArrowLeft } from "lucide-react";

interface RoleSelectionProps {
  onBack: () => void;
  onStudentLogin: () => void;
  onTeacherLogin: () => void;
}

export function RoleSelection({ onBack, onStudentLogin, onTeacherLogin }: RoleSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="mb-4 text-green-700 hover:bg-green-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <h1 className="text-2xl text-green-900">
            Choose Your Role
          </h1>
          <p className="text-green-700 text-sm">
            Select how you want to access Gyan Setu
          </p>
        </div>

        {/* Role Cards */}
        <div className="space-y-4">
          {/* Student Card */}
          <Card className="p-6 border-2 border-green-200 hover:border-green-400 transition-all cursor-pointer transform hover:scale-105 bg-white/80 backdrop-blur-sm">
            <Button 
              onClick={onStudentLogin}
              variant="ghost"
              className="w-full h-auto p-0 flex flex-col items-center space-y-4 text-green-800 hover:bg-transparent"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-center space-y-2">
                <h3 className="text-lg text-green-900">Student Login</h3>
                <p className="text-sm text-green-700 leading-relaxed">
                  Access courses, assignments, and track your learning progress
                </p>
              </div>
            </Button>
          </Card>

          {/* Teacher Card */}
          <Card className="p-6 border-2 border-green-200 hover:border-green-400 transition-all cursor-pointer transform hover:scale-105 bg-white/80 backdrop-blur-sm">
            <Button 
              onClick={onTeacherLogin}
              variant="ghost"
              className="w-full h-auto p-0 flex flex-col items-center space-y-4 text-green-800 hover:bg-transparent"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-center space-y-2">
                <h3 className="text-lg text-green-900">Teacher Login</h3>
                <p className="text-sm text-green-700 leading-relaxed">
                  Manage classes, create content, and monitor student progress
                </p>
              </div>
            </Button>
          </Card>
        </div>

        <p className="text-xs text-green-600 text-center mt-4">
          Secure and personalized learning experience
        </p>
      </div>
    </div>
  );
}