import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, Trophy, Medal, Award, Star, Target, TrendingUp } from "lucide-react";

interface AchievementsProps {
  selectedClass: string;
  studentName: string;
  language: 'english' | 'punjabi' | 'hindi';
  onBack: () => void;
}

const translations = {
  english: {
    back: "Back",
    achievements: "Achievements",
    yourScoresAndRewards: "Your Scores and Rewards",
    quizScores: "Quiz Scores",
    mockTestScores: "Mock Test Scores",
    badges: "Badges Earned",
    overallPerformance: "Overall Performance",
    averageScore: "Average Score",
    testsCompleted: "Tests Completed",
    currentStreak: "Current Streak",
    bestScore: "Best Score",
    recentQuizzes: "Recent Quizzes",
    recentMockTests: "Recent Mock Tests",
    subject: "Subject",
    score: "Score",
    date: "Date",
    status: "Status",
    passed: "Passed",
    failed: "Failed",
    excellent: "Excellent",
    good: "Good",
    needsImprovement: "Needs Improvement",
    days: "days",
    noTestsTaken: "No tests taken yet",
    startTaking: "Start taking quizzes to see your achievements here!",
    goldMedal: "Gold Medal",
    silverMedal: "Silver Medal",
    bronzeMedal: "Bronze Medal",
    perfectScore: "Perfect Score",
    consistent: "Consistent Performer",
    quickLearner: "Quick Learner"
  },
  punjabi: {
    back: "ਵਾਪਸ",
    achievements: "ਪ੍ਰਾਪਤੀਆਂ",
    yourScoresAndRewards: "ਤੁਹਾਡੇ ਸਕੋਰ ਅਤੇ ਇਨਾਮ",
    quizScores: "ਕਵਿਜ਼ ਸਕੋਰ",
    mockTestScores: "ਮੌਕ ਟੈਸਟ ਸਕੋਰ",
    badges: "ਪ੍ਰਾਪਤ ਬੈਜ",
    overallPerformance: "ਸਮੁੱਚੀ ਕਾਰਗੁਜ਼ਾਰੀ",
    averageScore: "ਔਸਤ ਸਕੋਰ",
    testsCompleted: "ਮੁਕੰਮਲ ਕੀਤੇ ਟੈਸਟ",
    currentStreak: "ਵਰਤਮਾਨ ਸਟ੍ਰੀਕ",
    bestScore: "ਬਿਹਤਰੀਨ ਸਕੋਰ",
    recentQuizzes: "ਤਾਜ਼ਾ ਕਵਿਜ਼",
    recentMockTests: "ਤਾਜ਼ਾ ਮੌਕ ਟੈਸਟ",
    subject: "ਵਿਸ਼ਾ",
    score: "ਸਕੋਰ",
    date: "ਤਾਰੀਖ",
    status: "ਸਥਿਤੀ",
    passed: "ਪਾਸ",
    failed: "ਫੇਲ੍ਹ",
    excellent: "ਸ਼ਾਨਦਾਰ",
    good: "ਚੰਗਾ",
    needsImprovement: "ਸੁਧਾਰ ਦੀ ਲੋੜ",
    days: "ਦਿਨ",
    noTestsTaken: "ਅਜੇ ਕੋਈ ਟੈਸਟ ਨਹੀਂ ਲਿਆ",
    startTaking: "ਆਪਣੀਆਂ ਪ੍ਰਾਪਤੀਆਂ ਇੱਥੇ ਵੇਖਣ ਲਈ ਕਵਿਜ਼ ਲੈਣਾ ਸ਼ੁਰੂ ਕਰੋ!",
    goldMedal: "ਸੁਨਹਿਰੀ ਮੈਡਲ",
    silverMedal: "ਚਾਂਦੀ ਮੈਡਲ",
    bronzeMedal: "ਕਾਂਸੀ ਮੈਡਲ",
    perfectScore: "ਸੰਪੂਰਨ ਸਕੋਰ",
    consistent: "ਨਿਰੰਤਰ ਕਾਰਗੁਜ਼ਾਰ",
    quickLearner: "ਤੇਜ਼ ਸਿਖਿਆਰਥੀ"
  },
  hindi: {
    back: "वापस",
    achievements: "उपलब्धियां",
    yourScoresAndRewards: "आपके स्कोर और पुरस्कार",
    quizScores: "क्विज़ स्कोर",
    mockTestScores: "मॉक टेस्ट स्कोर",
    badges: "अर्जित बैज",
    overallPerformance: "समग्र प्रदर्शन",
    averageScore: "औसत स्कोर",
    testsCompleted: "पूर्ण किए गए टेस्ट",
    currentStreak: "वर्तमान स्ट्रीक",
    bestScore: "सर्वश्रेष्ठ स्कोर",
    recentQuizzes: "हाल की क्विज़",
    recentMockTests: "हाल के मॉक टेस्ट",
    subject: "विषय",
    score: "स्कोर",
    date: "दिनांक",
    status: "स्थिति",
    passed: "उत्तीर्ण",
    failed: "अनुत्तीर्ण",
    excellent: "उत्कृष्ट",
    good: "अच्छा",
    needsImprovement: "सुधार की आवश्यकता",
    days: "दिन",
    noTestsTaken: "अभी तक कोई टेस्ट नहीं लिया",
    startTaking: "अपनी उपलब्धियां यहां देखने के लिए क्विज़ लेना शुरू करें!",
    goldMedal: "स्वर्ण पदक",
    silverMedal: "रजत पदक",
    bronzeMedal: "कांस्य पदक",
    perfectScore: "परफेक्ट स्कोर",
    consistent: "निरंतर प्रदर्शनकर्ता",
    quickLearner: "तेज़ शिक्षार्थी"
  }
};

// Mock data for achievements
const generateMockData = (selectedClass: string) => {
  const isHigherClass = selectedClass === 'class-11' || selectedClass === 'class-12';
  
  const quizzes = [
    { subject: "Mathematics", score: 85, date: "2024-01-15", status: "passed" },
    { subject: "Physics", score: 92, date: "2024-01-14", status: "passed" },
    { subject: "Chemistry", score: 78, date: "2024-01-13", status: "passed" },
    { subject: "Biology", score: 65, date: "2024-01-12", status: "failed" },
    { subject: "English", score: 88, date: "2024-01-11", status: "passed" }
  ];

  const mockTests = [
    { subject: "JEE Main Mock", score: 75, date: "2024-01-10", status: "passed" },
    { subject: "NEET Practice", score: 82, date: "2024-01-08", status: "passed" },
    { subject: "Board Exam Mock", score: 89, date: "2024-01-05", status: "passed" }
  ];

  const badges = [
    { name: "goldMedal", icon: Trophy, color: "yellow", earned: true },
    { name: "silverMedal", icon: Medal, color: "gray", earned: true },
    { name: "perfectScore", icon: Target, color: "green", earned: true },
    { name: "consistent", icon: TrendingUp, color: "blue", earned: true },
    { name: "quickLearner", icon: Star, color: "purple", earned: false },
    { name: "bronzeMedal", icon: Award, color: "orange", earned: false }
  ];

  return {
    quizzes: isHigherClass ? quizzes.slice(0, 3) : quizzes,
    mockTests: isHigherClass ? mockTests : [],
    badges,
    stats: {
      averageScore: 82,
      testsCompleted: isHigherClass ? 8 : 12,
      currentStreak: 7,
      bestScore: 95
    }
  };
};

const getScoreColor = (score: number) => {
  if (score >= 90) return "text-green-600";
  if (score >= 75) return "text-blue-600";
  if (score >= 60) return "text-yellow-600";
  return "text-red-600";
};

const getScoreLabel = (score: number, t: any) => {
  if (score >= 90) return t.excellent;
  if (score >= 75) return t.good;
  return t.needsImprovement;
};

export function Achievements({ selectedClass, studentName, language, onBack }: AchievementsProps) {
  const t = translations[language];
  const data = generateMockData(selectedClass);
  const isHigherClass = selectedClass === 'class-11' || selectedClass === 'class-12';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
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
          
          <div className="text-center">
            <h1 className="text-lg text-blue-900">{t.achievements}</h1>
          </div>
          
          <div className="w-16" />
        </div>

        {/* Header Card */}
        <Card className="p-6 bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
          <div className="text-center space-y-2">
            <Trophy className="w-12 h-12 mx-auto mb-4" />
            <h1 className="text-2xl">{t.achievements}</h1>
            <p className="text-yellow-100">{t.yourScoresAndRewards}</p>
          </div>
        </Card>

        {/* Overall Performance Stats */}
        <div className="space-y-4">
          <h2 className="text-xl text-blue-900">{t.overallPerformance}</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-sm text-blue-600">{t.averageScore}</p>
                <p className="text-2xl text-blue-900">{data.stats.averageScore}%</p>
              </div>
            </Card>

            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
                  <Trophy className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-sm text-blue-600">{t.testsCompleted}</p>
                <p className="text-2xl text-blue-900">{data.stats.testsCompleted}</p>
              </div>
            </Card>

            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mx-auto">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                </div>
                <p className="text-sm text-blue-600">{t.currentStreak}</p>
                <p className="text-2xl text-blue-900">{data.stats.currentStreak} {t.days}</p>
              </div>
            </Card>

            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                  <Star className="w-5 h-5 text-purple-600" />
                </div>
                <p className="text-sm text-blue-600">{t.bestScore}</p>
                <p className="text-2xl text-blue-900">{data.stats.bestScore}%</p>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quiz/Mock Test Scores */}
          <div className="space-y-4">
            <h2 className="text-xl text-blue-900">
              {isHigherClass ? t.mockTestScores : t.quizScores}
            </h2>
            
            {(isHigherClass ? data.mockTests : data.quizzes).length > 0 ? (
              <Card className="p-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-sm text-blue-600 pb-2 border-b">
                    <span>{t.subject}</span>
                    <span>{t.score}</span>
                    <span>{t.date}</span>
                    <span>{t.status}</span>
                  </div>
                  
                  {(isHigherClass ? data.mockTests : data.quizzes).map((test, index) => (
                    <div key={index} className="grid grid-cols-4 gap-4 text-sm items-center">
                      <span className="text-blue-900">{test.subject}</span>
                      <span className={getScoreColor(test.score)}>{test.score}%</span>
                      <span className="text-blue-600">{test.date}</span>
                      <Badge 
                        variant="secondary" 
                        className={test.status === 'passed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
                      >
                        {test.status === 'passed' ? t.passed : t.failed}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            ) : (
              <Card className="p-8 text-center">
                <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-blue-600 mb-2">{t.noTestsTaken}</p>
                <p className="text-sm text-blue-500">{t.startTaking}</p>
              </Card>
            )}
          </div>

          {/* Badges */}
          <div className="space-y-4">
            <h2 className="text-xl text-blue-900">{t.badges}</h2>
            
            <div className="grid grid-cols-2 gap-4">
              {data.badges.map((badge, index) => (
                <Card 
                  key={index}
                  className={`p-4 text-center ${badge.earned ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' : 'bg-gray-50 border-gray-200'}`}
                >
                  <div className="space-y-3">
                    <div className={`w-12 h-12 ${badge.earned ? `bg-${badge.color}-100` : 'bg-gray-100'} rounded-full flex items-center justify-center mx-auto`}>
                      <badge.icon className={`w-6 h-6 ${badge.earned ? `text-${badge.color}-600` : 'text-gray-400'}`} />
                    </div>
                    <div>
                      <h3 className={`text-sm ${badge.earned ? 'text-blue-900' : 'text-gray-500'}`}>
                        {t[badge.name as keyof typeof t]}
                      </h3>
                      {badge.earned && (
                        <Badge variant="secondary" className="mt-1 bg-green-100 text-green-700">
                          Earned
                        </Badge>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Analysis */}
        {data.quizzes.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg text-blue-900 mb-4">Performance Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-3xl text-green-600 mb-1">
                  {data.quizzes.filter(q => q.score >= 90).length}
                </p>
                <p className="text-sm text-blue-600">{t.excellent} Scores</p>
              </div>
              <div className="text-center">
                <p className="text-3xl text-blue-600 mb-1">
                  {data.quizzes.filter(q => q.score >= 75 && q.score < 90).length}
                </p>
                <p className="text-sm text-blue-600">{t.good} Scores</p>
              </div>
              <div className="text-center">
                <p className="text-3xl text-yellow-600 mb-1">
                  {data.quizzes.filter(q => q.score < 75).length}
                </p>
                <p className="text-sm text-blue-600">{t.needsImprovement}</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}