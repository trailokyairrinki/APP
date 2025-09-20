import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Book, PlayCircle, Trophy, Calendar, ArrowLeft, User, Flame, Clock, FileText } from "lucide-react";
import { AIChatbot } from "./AIchatbot";

interface StudentDashboardProps {
  selectedClass: string;
  studentName: string;
  language: 'english' | 'punjabi' | 'hindi';
  onBack: () => void;
  onSubjectSelect: (subject: {
    name: string;
    namePunjabi: string;
    nameHindi: string;
    chapters: number;
    progress: number;
    color: string;
  }) => void;
  onBrowseCourses: () => void;
  onAchievements: () => void;
  onSchedule: () => void;
  onReport: () => void;
}

const translations = {
  english: {
    back: "Back",
    dayStreak: "Day Login Streak",
    subjects: "Subjects",
    avgProgress: "Avg Progress", 
    loginStreak: "Login Streak",
    lastLogin: "Last Login",
    yourSubjects: "Your Subjects",
    chapters: "chapters",
    progress: "Progress",
    complete: "Complete",
    continueLearning: "Continue Learning",
    quickActions: "Quick Actions",
    browseCourses: "Browse Courses",
    viewSchedule: "View Schedule",
    achievements: "Achievements", 
    report: "Report",
    welcomeToClass: "Welcome to",
    continueJourney: "Continue your learning journey with quality education"
  },
  punjabi: {
    back: "ਵਾਪਸ",
    dayStreak: "ਦਿਨ ਲਾਗਇਨ ਸਟ੍ਰੀਕ",
    subjects: "ਵਿਸ਼ੇ",
    avgProgress: "ਔਸਤ ਪ੍ਰਗਤੀ",
    loginStreak: "ਲਾਗਇਨ ਸਟ੍ਰੀਕ", 
    lastLogin: "ਆਖਰੀ ਲਾਗਇਨ",
    yourSubjects: "ਤੁਹਾਡੇ ਵਿਸ਼ੇ",
    chapters: "ਅਧਿਆਇ",
    progress: "ਪ੍ਰਗਤੀ",
    complete: "ਮੁਕੰਮਲ",
    continueLearning: "ਸਿੱਖਣਾ ਜਾਰੀ ਰੱਖੋ",
    quickActions: "ਤੇਜ਼ ਕਿਰਿਆਵਾਂ",
    browseCourses: "ਕੋਰਸ ਵੇਖੋ",
    viewSchedule: "ਸਮਾਂ-ਸਾਰਣੀ ਵੇਖੋ",
    achievements: "ਪ੍ਰਾਪਤੀਆਂ",
    report: "ਰਿਪੋਰਟ",
    welcomeToClass: "ਵਿੱਚ ਸੁਆਗਤ ਹੈ",
    continueJourney: "ਗੁਣਵੱਤਾ ਸਿੱਖਿਆ ਨਾਲ ਆਪਣੀ ਸਿੱਖਣ ਦੀ ਯਾਤਰਾ ਜਾਰੀ ਰੱਖੋ"
  },
  hindi: {
    back: "वापस",
    dayStreak: "दिन लॉगिन स्ट्रीक",
    subjects: "विषय",
    avgProgress: "औसत प्रगति",
    loginStreak: "लॉगिन स्ट्रीक",
    lastLogin: "अंतिम लॉगिन",
    yourSubjects: "आपके विषय",
    chapters: "अध्याय",
    progress: "प्रगति",
    complete: "पूर्ण",
    continueLearning: "सीखना जारी रखें",
    quickActions: "त्वरित कार्य",
    browseCourses: "कोर्स देखें",
    viewSchedule: "समय-सारणी देखें",
    achievements: "उपलब्धियां",
    report: "रिपोर्ट",
    welcomeToClass: "में आपका स्वागत है",
    continueJourney: "गुणवत्तापूर्ण शिक्षा के साथ अपनी सीखने की यात्रा जारी रखें"
  }
};

// Mock data for different classes and their subjects
const classSubjects = {
  "class-1": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 8, progress: 45, color: "blue" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 10, progress: 55, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 12, progress: 60, color: "orange" },
    { name: "Environmental Studies", namePunjabi: "ਵਾਤਾਵਰਣ ਅਧਿਐਨ", nameHindi: "पर्यावरण अध्ययन", chapters: 6, progress: 70, color: "green" },
  ],
  "class-2": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 10, progress: 50, color: "blue" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 12, progress: 60, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 14, progress: 65, color: "orange" },
    { name: "Environmental Studies", namePunjabi: "ਵਾਤਾਵਰਣ ਅਧਿਐਨ", nameHindi: "पर्यावरण अध्ययन", chapters: 8, progress: 75, color: "green" },
  ],
  "class-3": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 12, progress: 55, color: "blue" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 14, progress: 65, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 16, progress: 70, color: "orange" },
    { name: "Environmental Studies", namePunjabi: "ਵਾਤਾਵਰਣ ਅਧਿਐਨ", nameHindi: "पर्यावरण अध्ययन", chapters: 10, progress: 60, color: "green" },
  ],
  "class-4": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 14, progress: 60, color: "blue" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 16, progress: 68, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 18, progress: 72, color: "orange" },
    { name: "Environmental Studies", namePunjabi: "ਵਾਤਾਵਰਣ ਅਧਿਐਨ", nameHindi: "पर्यावरण अध्ययन", chapters: 12, progress: 65, color: "green" },
  ],
  "class-5": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 15, progress: 65, color: "blue" },
    { name: "Science", namePunjabi: "ਵਿਗਿਆਨ", nameHindi: "विज्ञान", chapters: 10, progress: 58, color: "green" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 18, progress: 70, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 16, progress: 75, color: "orange" },
    { name: "Social Studies", namePunjabi: "ਸਮਾਜਿਕ ਅਧਿਐਨ", nameHindi: "सामाजिक अध्ययन", chapters: 12, progress: 62, color: "red" },
  ],
  "class-6": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 15, progress: 68, color: "blue" },
    { name: "Science", namePunjabi: "ਵਿਗਿਆਨ", nameHindi: "विज्ञान", chapters: 12, progress: 45, color: "green" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 18, progress: 78, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 16, progress: 55, color: "orange" },
    { name: "Social Studies", namePunjabi: "ਸਮਾਜਿਕ ਅਧਿਐਨ", nameHindi: "सामाजिक अध्ययन", chapters: 14, progress: 60, color: "red" },
  ],
  "class-7": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 16, progress: 72, color: "blue" },
    { name: "Science", namePunjabi: "ਵਿਗਿਆਨ", nameHindi: "विज्ञान", chapters: 14, progress: 58, color: "green" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 20, progress: 65, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 18, progress: 70, color: "orange" },
    { name: "Social Studies", namePunjabi: "ਸਮਾਜਿਕ ਅਧਿਐਨ", nameHindi: "सामाजिक अध्ययन", chapters: 15, progress: 48, color: "red" },
  ],
  "class-8": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 18, progress: 75, color: "blue" },
    { name: "Science", namePunjabi: "ਵਿਗਿਆਨ", nameHindi: "विज्ञान", chapters: 16, progress: 62, color: "green" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 22, progress: 68, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 20, progress: 73, color: "orange" },
    { name: "Social Studies", namePunjabi: "ਸਮਾਜਿਕ ਅਧਿਐਨ", nameHindi: "सामाजिक अध्ययन", chapters: 17, progress: 55, color: "red" },
  ],
  "class-9": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 20, progress: 80, color: "blue" },
    { name: "Physics", namePunjabi: "ਭੌਤਿਕ ਵਿਗਿਆਨ", nameHindi: "भौतिक विज्ञान", chapters: 12, progress: 65, color: "green" },
    { name: "Chemistry", namePunjabi: "ਰਸਾਇਣ ਵਿਗਿਆਨ", nameHindi: "रसायन विज्ञान", chapters: 10, progress: 70, color: "teal" },
    { name: "Biology", namePunjabi: "ਜੀਵ ਵਿਗਿਆਨ", nameHindi: "जीव विज्ञान", chapters: 14, progress: 58, color: "emerald" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 24, progress: 72, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 22, progress: 68, color: "orange" },
  ],
  "class-10": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 22, progress: 85, color: "blue" },
    { name: "Physics", namePunjabi: "ਭੌਤਿਕ ਵਿਗਿਆਨ", nameHindi: "भौतिक विज्ञान", chapters: 14, progress: 78, color: "green" },
    { name: "Chemistry", namePunjabi: "ਰਸਾਇਣ ਵਿਗਿਆਨ", nameHindi: "रसायन विज्ञान", chapters: 12, progress: 82, color: "teal" },
    { name: "Biology", namePunjabi: "ਜੀਵ ਵਿਗਿਆਨ", nameHindi: "जीव विज्ञान", chapters: 16, progress: 75, color: "emerald" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 26, progress: 80, color: "purple" },
    { name: "Hindi", namePunjabi: "ਹਿੰਦੀ", nameHindi: "हिंदी", chapters: 24, progress: 73, color: "orange" },
  ],
  "class-11": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 24, progress: 65, color: "blue" },
    { name: "Physics", namePunjabi: "ਭੌਤਿਕ ਵਿਗਿਆਨ", nameHindi: "भौतिक विज्ञान", chapters: 18, progress: 58, color: "green" },
    { name: "Chemistry", namePunjabi: "ਰਸਾਇਣ ਵਿਗਿਆਨ", nameHindi: "रसायन विज्ञान", chapters: 16, progress: 62, color: "teal" },
    { name: "Biology", namePunjabi: "ਜੀਵ ਵਿਗਿਆਨ", nameHindi: "जीव विज्ञान", chapters: 20, progress: 55, color: "emerald" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 28, progress: 68, color: "purple" },
  ],
  "class-12": [
    { name: "Mathematics", namePunjabi: "ਗਣਿਤ", nameHindi: "गणित", chapters: 26, progress: 70, color: "blue" },
    { name: "Physics", namePunjabi: "ਭੌਤਿਕ ਵਿਗਿਆਨ", nameHindi: "भौतिक विज्ञान", chapters: 20, progress: 65, color: "green" },
    { name: "Chemistry", namePunjabi: "ਰਸਾਇਣ ਵਿਗਿਆਨ", nameHindi: "रसायन विज्ञान", chapters: 18, progress: 68, color: "teal" },
    { name: "Biology", namePunjabi: "ਜੀਵ ਵਿਗਿਆਨ", nameHindi: "जीव विज्ञान", chapters: 22, progress: 62, color: "emerald" },
    { name: "English", namePunjabi: "ਅੰਗਰੇਜ਼ੀ", nameHindi: "अंग्रेजी", chapters: 30, progress: 75, color: "purple" },
  ],
};

const getClassDisplayName = (classId: string, language: 'english' | 'punjabi' | 'hindi') => {
  const englishMap: { [key: string]: string } = {
    "class-1": "Class 1", "class-2": "Class 2", "class-3": "Class 3", "class-4": "Class 4",
    "class-5": "Class 5", "class-6": "Class 6", "class-7": "Class 7", "class-8": "Class 8",
    "class-9": "Class 9", "class-10": "Class 10", "class-11": "Class 11", "class-12": "Class 12",
  };
  const punjabiMap: { [key: string]: string } = {
    "class-1": "ਜਮਾਤ 1", "class-2": "ਜਮਾਤ 2", "class-3": "ਜਮਾਤ 3", "class-4": "ਜਮਾਤ 4",
    "class-5": "ਜਮਾਤ 5", "class-6": "ਜਮਾਤ 6", "class-7": "ਜਮਾਤ 7", "class-8": "ਜਮਾਤ 8",
    "class-9": "ਜਮਾਤ 9", "class-10": "ਜਮਾਤ 10", "class-11": "ਜਮਾਤ 11", "class-12": "ਜਮਾਤ 12",
  };
  const hindiMap: { [key: string]: string } = {
    "class-1": "कक्षा 1", "class-2": "कक्षा 2", "class-3": "कक्षा 3", "class-4": "कक्षा 4",
    "class-5": "कक्षा 5", "class-6": "कक्षा 6", "class-7": "कक्षा 7", "class-8": "कक्षा 8",
    "class-9": "कक्षा 9", "class-10": "कक्षा 10", "class-11": "कक्षा 11", "class-12": "कक्षा 12",
  };
  return language === 'english' ? (englishMap[classId] || "Class") : 
         language === 'punjabi' ? (punjabiMap[classId] || "ਜਮਾਤ") : 
         (hindiMap[classId] || "कक्षा");
};

export function StudentDashboard({ selectedClass, studentName, language, onBack, onSubjectSelect, onBrowseCourses, onAchievements, onSchedule, onReport }: StudentDashboardProps) {
  const subjects = classSubjects[selectedClass as keyof typeof classSubjects] || [];
  const loginStreak = 7; // Mock login streak
  const lastLogin = language === 'english' ? "Today" : language === 'punjabi' ? "ਅੱਜ" : "आज";
  const t = translations[language];
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-blue-700 hover:bg-blue-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.back}
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              <span className="text-blue-900">
                {language === 'english' ? `Hi ${studentName}!` : language === 'punjabi' ? `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${studentName}!` : `नमस्ते ${studentName}!`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-blue-900">
                {language === 'english' ? `${loginStreak} day streak!` : language === 'punjabi' ? `${loginStreak} ਦਿਨ ਸਟ੍ਰੀਕ!` : `${loginStreak} दिन स्ट्रीक!`}
              </span>
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <Card className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl">{t.welcomeToClass} {getClassDisplayName(selectedClass, language)}</h1>
              <p className="text-blue-100">{t.continueJourney}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-2 text-orange-200 mb-1">
                <Flame className="w-6 h-6" />
                <span className="text-2xl">{loginStreak}</span>
              </div>
              <p className="text-xs text-blue-200">{t.dayStreak}</p>
            </div>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 text-center">
            <Book className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-blue-900">{subjects.length}</p>
              <p className="text-sm text-blue-600">{t.subjects}</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-blue-900">{Math.round(subjects.reduce((acc, sub) => acc + sub.progress, 0) / subjects.length)}%</p>
              <p className="text-sm text-blue-600">{t.avgProgress}</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <Flame className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-blue-900">{loginStreak}</p>
              <p className="text-sm text-blue-600">{t.loginStreak}</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="space-y-1">
              <p className="text-2xl text-blue-900">{lastLogin}</p>
              <p className="text-sm text-blue-600">{t.lastLogin}</p>
            </div>
          </Card>
        </div>

        {/* Subjects */}
        <div className="space-y-4">
          <h2 className="text-xl text-blue-900">{t.yourSubjects}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map((subject, index) => (
              <Card 
                key={index} 
                className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => onSubjectSelect(subject)}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-${subject.color}-100 rounded-lg flex items-center justify-center`}>
                      <Book className={`w-6 h-6 text-${subject.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-blue-900">{language === 'english' ? subject.name : language === 'punjabi' ? subject.namePunjabi : (subject as any).nameHindi}</h3>
                      <p className="text-sm text-blue-600">{subject.chapters} {t.chapters}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-600">{t.progress}</span>
                      <Badge variant="secondary">{subject.progress}% {t.complete}</Badge>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-${subject.color}-500 h-2 rounded-full transition-all`}
                        style={{ width: `${subject.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    className={`w-full bg-${subject.color}-600 hover:bg-${subject.color}-700`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSubjectSelect(subject);
                    }}
                  >
                    <PlayCircle className="w-4 h-4 mr-1" />
                    {t.continueLearning}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-xl text-blue-900">{t.quickActions}</h2>
          
          <div className={`grid grid-cols-2 ${selectedClass === 'class-11' || selectedClass === 'class-12' ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-4`}>
            {/* Only show Browse Courses for Class 11 and 12 */}
            {(selectedClass === 'class-11' || selectedClass === 'class-12') && (
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center gap-2 border-blue-200 hover:bg-blue-50"
                onClick={onBrowseCourses}
              >
                <Book className="w-6 h-6 text-blue-600" />
                <span className="text-sm">{t.browseCourses}</span>
              </Button>
            )}
            
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center gap-2 border-green-200 hover:bg-green-50"
              onClick={onSchedule}
            >
              <Calendar className="w-6 h-6 text-green-600" />
              <span className="text-sm">{t.viewSchedule}</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center gap-2 border-yellow-200 hover:bg-yellow-50"
              onClick={onAchievements}
            >
              <Trophy className="w-6 h-6 text-yellow-600" />
              <span className="text-sm">{t.achievements}</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="h-20 flex flex-col items-center gap-2 border-purple-200 hover:bg-purple-50"
              onClick={onReport}
            >
              <FileText className="w-6 h-6 text-purple-600" />
              <span className="text-sm">{t.report}</span>
            </Button>
          </div>
        </div>
      </div>
      
      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  );
}