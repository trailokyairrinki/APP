import { Button } from "./ui/button";
import { GraduationCap, BookOpen } from "lucide-react";

interface LandingPageProps {
  onLoginClick: () => void;
}

export function LandingPage({ onLoginClick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Logo and Title */}
        <div className="space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-4xl text-blue-900 tracking-wide">
              ज्ञान सेतु
            </h1>
            <h2 className="text-2xl text-blue-800 tracking-wide">
              Gyan Setu
            </h2>
            <p className="text-blue-700 text-sm leading-relaxed">
              Empowering Rural Education Through Digital Learning
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3 text-blue-700">
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm">Quality Education for All</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <GraduationCap className="w-4 h-4" />
            <span className="text-sm">Interactive Learning Platform</span>
          </div>
        </div>

        {/* Login Button */}
        <div className="pt-4">
          <Button 
            onClick={onLoginClick}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-6 rounded-xl shadow-lg transform transition-all hover:scale-105"
          >
            <span className="text-lg">Start Learning</span>
          </Button>
        </div>

        <p className="text-xs text-blue-600 mt-4">
          Connecting rural students to quality education
        </p>
      </div>
    </div>
  );
}