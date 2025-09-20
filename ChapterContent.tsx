import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, BookOpen, Eye, Trophy, Clock, Play } from "lucide-react";

interface ChapterContentProps {
  selectedClass: string;
  selectedSubject: {
    name: string;
    namePunjabi: string;
    nameHindi: string;
    chapters: number;
    progress: number;
    color: string;
  };
  selectedChapter: number;
  studentName: string;
  language: 'english' | 'punjabi' | 'hindi';
  onBack: () => void;
}

const translations = {
  english: {
    back: "Back",
    chapter: "Chapter",
    selectLearningMethod: "Select Learning Method",
    notesAndStudyMaterial: "Notes and Study Material",
    notesDescription: "Comprehensive notes, textbook content, and reference materials",
    visualAids: "Visual Aids",
    visualDescription: "Interactive diagrams, videos, and multimedia content",
    quiz: "Quiz",
    quizDescription: "Test your knowledge with practice questions",
    mockTests: "Mock Tests",
    mockTestDescription: "Full-length practice tests for board exam preparation",
    minutes: "minutes",
    estimatedTime: "Estimated Time",
    difficulty: "Difficulty Level",
    medium: "Medium",
    startLearning: "Start Learning",
    takeQuiz: "Take Quiz",
    takeMockTest: "Take Mock Test"
  },
  punjabi: {
    back: "ਵਾਪਸ",
    chapter: "ਅਧਿਆਇ",
    selectLearningMethod: "ਸਿੱਖਣ ਦਾ ਤਰੀਕਾ ਚੁਣੋ",
    notesAndStudyMaterial: "ਨੋਟਸ ਅਤੇ ਅਧਿਐਨ ਸਾਮਗਰੀ",
    notesDescription: "ਵਿਸਤ੍ਰਿਤ ਨੋਟਸ, ਪਾਠ-ਪੁਸਤਕ ਸਮੱਗਰੀ, ਅਤੇ ਸੰਦਰਭ ਸਾਮਗਰੀ",
    visualAids: "ਦਿਰਸ਼ ਸਹਾਇਤਾ",
    visualDescription: "ਇੰਟਰਐਕਟਿਵ ਚਿੱਤਰ, ਵੀਡੀਓ, ਅਤੇ ਮਲਟੀਮੀਡੀਆ ਸਮੱਗਰੀ",
    quiz: "ਕਵਿਜ਼",
    quizDescription: "ਅਭਿਆਸ ਸਵਾਲਾਂ ਨਾਲ ਆਪਣੇ ਗਿਆਨ ਦੀ ਜਾਂਚ ਕਰੋ",
    mockTests: "ਮੌਕ ਟੈਸਟ",
    mockTestDescription: "ਬੋਰਡ ਪਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਲਈ ਪੂਰੇ ਅਭਿਆਸ ਟੈਸਟ",
    minutes: "ਮਿੰਟ",
    estimatedTime: "ਅੰਦਾਜ਼ਿਤ ਸਮਾਂ",
    difficulty: "ਮੁਸ਼ਕਿਲ ਪੱਧਰ",
    medium: "ਮੱਧਮ",
    startLearning: "ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰੋ",
    takeQuiz: "ਕਵਿਜ਼ ਲਓ",
    takeMockTest: "ਮੌਕ ਟੈਸਟ ਲਓ"
  },
  hindi: {
    back: "वापस",
    chapter: "अध्याय",
    selectLearningMethod: "सीखने की विधि चुनें",
    notesAndStudyMaterial: "नोट्स और अध्ययन सामग्री",
    notesDescription: "विस्तृत नोट्स, पाठ्यपुस्तक सामग्री, और संदर्भ सामग्री",
    visualAids: "दृश्य सहायता",
    visualDescription: "इंटरैक्टिव चित्र, वीडियो, और मल्टीमीडिया सामग्री",
    quiz: "क्विज़",
    quizDescription: "अभ्यास प्रश्नों के साथ अपने ज्ञान का परीक्षण करें",
    mockTests: "मॉक टेस्ट",
    mockTestDescription: "बोर्ड परीक्षा की तैयारी के लिए पूर्ण अभ्यास परीक्षा",
    minutes: "मिनट",
    estimatedTime: "अनुमानित समय",
    difficulty: "कठिनाई स्तर",
    medium: "मध्यम",
    startLearning: "सीखना शुरू करें",
    takeQuiz: "क्विज़ लें",
    takeMockTest: "मॉक टेस्ट लें"
  }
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

export function ChapterContent({ 
  selectedClass, 
  selectedSubject, 
  selectedChapter,
  studentName, 
  language, 
  onBack
}: ChapterContentProps) {
  const t = translations[language];
  const subjectName = language === 'english' ? selectedSubject.name : 
                     language === 'punjabi' ? selectedSubject.namePunjabi : 
                     selectedSubject.nameHindi;

  // Determine if this is class 11-12 for mock tests vs quiz
  const isHigherClass = selectedClass === 'class-11' || selectedClass === 'class-12';

  const learningOptions = [
    {
      title: t.notesAndStudyMaterial,
      description: t.notesDescription,
      icon: BookOpen,
      color: selectedSubject.color,
      estimatedTime: 25,
      action: t.startLearning
    },
    {
      title: t.visualAids,
      description: t.visualDescription,
      icon: Eye,
      color: 'purple',
      estimatedTime: 20,
      action: t.startLearning
    },
    {
      title: isHigherClass ? t.mockTests : t.quiz,
      description: isHigherClass ? t.mockTestDescription : t.quizDescription,
      icon: Trophy,
      color: isHigherClass ? 'red' : 'green',
      estimatedTime: isHigherClass ? 60 : 15,
      action: isHigherClass ? t.takeMockTest : t.takeQuiz
    }
  ];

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
          
          <div className="text-center">
            <h1 className="text-lg text-blue-900">
              {getClassDisplayName(selectedClass, language)} - {subjectName}
            </h1>
            <p className="text-sm text-blue-600">
              {t.chapter} {selectedChapter}
            </p>
          </div>
          
          <div className="w-16" />
        </div>

        {/* Chapter Header Card */}
        <Card className={`p-6 bg-gradient-to-r from-${selectedSubject.color}-600 to-${selectedSubject.color}-700 text-white border-0`}>
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl">
                {t.chapter} {selectedChapter}
              </h1>
              <p className="text-${selectedSubject.color}-100">
                {t.selectLearningMethod}
              </p>
            </div>
            <div className="text-center">
              <div className={`bg-${selectedSubject.color}-500 rounded-lg p-4`}>
                <BookOpen className="w-8 h-8 mx-auto mb-1" />
                <p className="text-sm">{subjectName}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Learning Options */}
        <div className="space-y-4">
          <h2 className="text-xl text-blue-900">{t.selectLearningMethod}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {learningOptions.map((option, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-blue-300"
              >
                <div className="space-y-4">
                  <div className="text-center">
                    <div className={`w-16 h-16 bg-${option.color}-100 rounded-full flex items-center justify-center mx-auto mb-3`}>
                      <option.icon className={`w-8 h-8 text-${option.color}-600`} />
                    </div>
                    <h3 className="text-lg text-blue-900 mb-2">{option.title}</h3>
                    <p className="text-sm text-blue-600 mb-4">{option.description}</p>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-sm text-blue-600 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>{option.estimatedTime} {t.minutes}</span>
                  </div>

                  <Button 
                    className={`w-full bg-${option.color}-600 hover:bg-${option.color}-700`}
                    onClick={() => {
                      // Handle option selection
                      console.log(`Selected ${option.title} for Chapter ${selectedChapter}`);
                    }}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {option.action}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 text-center">
            <div className="space-y-2">
              <div className={`w-8 h-8 bg-${selectedSubject.color}-100 rounded-lg flex items-center justify-center mx-auto`}>
                <BookOpen className={`w-5 h-5 text-${selectedSubject.color}-600`} />
              </div>
              <p className="text-sm text-blue-600">{t.difficulty}</p>
              <p className="text-blue-900">{t.medium}</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <div className="space-y-2">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-blue-600">{t.estimatedTime}</p>
              <p className="text-blue-900">45 {t.minutes}</p>
            </div>
          </Card>
          
          <Card className="p-4 text-center">
            <div className="space-y-2">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                <Trophy className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm text-blue-600">Progress</p>
              <p className="text-blue-900">0%</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}