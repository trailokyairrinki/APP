import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, BookOpen, PlayCircle, CheckCircle2, Clock } from "lucide-react";

interface ChapterSelectionProps {
  selectedClass: string;
  selectedSubject: {
    name: string;
    namePunjabi: string;
    nameHindi: string;
    chapters: number;
    progress: number;
    color: string;
  };
  studentName: string;
  language: 'english' | 'punjabi' | 'hindi';
  onBack: () => void;
  onChapterSelect: (chapterNumber: number) => void;
}

const translations = {
  english: {
    back: "Back",
    chapters: "Chapters",
    selectChapter: "Select Chapter",
    chapter: "Chapter",
    completed: "Completed",
    inProgress: "In Progress",
    notStarted: "Not Started",
    continueChapter: "Continue Chapter",
    startChapter: "Start Chapter",
    minutes: "minutes",
    estimatedTime: "Estimated Time",
    difficulty: "Difficulty",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard"
  },
  punjabi: {
    back: "ਵਾਪਸ",
    chapters: "ਅਧਿਆਇ",
    selectChapter: "ਅਧਿਆਇ ਚੁਣੋ",
    chapter: "ਅਧਿਆਇ",
    completed: "ਮੁਕੰਮਲ",
    inProgress: "ਜਾਰੀ ਹੈ",
    notStarted: "ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਇਆ",
    continueChapter: "ਅਧਿਆਇ ਜਾਰੀ ਰੱਖੋ",
    startChapter: "ਅਧਿਆਇ ਸ਼ੁਰੂ ਕਰੋ",
    minutes: "ਮਿੰਟ",
    estimatedTime: "ਅੰਦਾਜ਼ਿਤ ਸਮਾਂ",
    difficulty: "ਮੁਸ਼ਕਿਲ",
    easy: "ਆਸਾਨ",
    medium: "ਮੱਧਮ",
    hard: "ਔਖਾ"
  },
  hindi: {
    back: "वापस",
    chapters: "अध्याय",
    selectChapter: "अध्याय चुनें",
    chapter: "अध्याय",
    completed: "पूर्ण",
    inProgress: "प्रगति में",
    notStarted: "शुरू नहीं हुआ",
    continueChapter: "अध्याय जारी रखें",
    startChapter: "अध्याय शुरू करें",
    minutes: "मिनट",
    estimatedTime: "अनुमानित समय",
    difficulty: "कठिनाई",
    easy: "आसान",
    medium: "मध्यम",
    hard: "कठिन"
  }
};

// Mock chapter data with different completion statuses
const generateChapterData = (totalChapters: number, subjectProgress: number) => {
  const chapters = [];
  const completedChapters = Math.floor((totalChapters * subjectProgress) / 100);
  
  for (let i = 1; i <= totalChapters; i++) {
    const difficulties = ['easy', 'medium', 'hard'];
    const difficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
    const estimatedTime = difficulty === 'easy' ? 20 + Math.floor(Math.random() * 10) : 
                         difficulty === 'medium' ? 30 + Math.floor(Math.random() * 15) : 
                         40 + Math.floor(Math.random() * 20);
    
    let status;
    if (i <= completedChapters) {
      status = 'completed';
    } else if (i === completedChapters + 1) {
      status = 'inProgress';
    } else {
      status = 'notStarted';
    }

    chapters.push({
      number: i,
      status,
      difficulty,
      estimatedTime,
      progress: status === 'completed' ? 100 : status === 'inProgress' ? Math.floor(Math.random() * 80) + 10 : 0
    });
  }
  
  return chapters;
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

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="w-5 h-5 text-green-600" />;
    case 'inProgress':
      return <PlayCircle className="w-5 h-5 text-blue-600" />;
    default:
      return <Clock className="w-5 h-5 text-gray-400" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 border-green-200';
    case 'inProgress':
      return 'bg-blue-100 border-blue-200';
    default:
      return 'bg-gray-50 border-gray-200';
  }
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return 'bg-green-100 text-green-700';
    case 'medium':
      return 'bg-yellow-100 text-yellow-700';
    case 'hard':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

export function ChapterSelection({ 
  selectedClass, 
  selectedSubject, 
  studentName, 
  language, 
  onBack, 
  onChapterSelect 
}: ChapterSelectionProps) {
  const t = translations[language];
  const subjectName = language === 'english' ? selectedSubject.name : 
                     language === 'punjabi' ? selectedSubject.namePunjabi : 
                     selectedSubject.nameHindi;
  
  // Generate chapter data based on subject's total chapters and progress
  const chapters = generateChapterData(selectedSubject.chapters, selectedSubject.progress);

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
          </div>
          
          <div className="w-16" /> {/* Spacer for centering */}
        </div>

        {/* Subject Header Card */}
        <Card className={`p-6 bg-gradient-to-r from-${selectedSubject.color}-600 to-${selectedSubject.color}-700 text-white border-0`}>
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl">{subjectName}</h1>
              <p className="text-${selectedSubject.color}-100">
                {t.selectChapter} • {chapters.length} {t.chapters}
              </p>
            </div>
            <div className="text-center">
              <div className={`bg-${selectedSubject.color}-500 rounded-lg p-4`}>
                <BookOpen className="w-8 h-8 mx-auto mb-1" />
                <p className="text-sm">{selectedSubject.progress}% {t.completed}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Chapters Grid */}
        <div className="space-y-4">
          <h2 className="text-xl text-blue-900">{t.chapters}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapters.map((chapter) => (
              <Card 
                key={chapter.number} 
                className={`p-4 hover:shadow-lg transition-all cursor-pointer ${getStatusColor(chapter.status)}`}
                onClick={() => onChapterSelect(chapter.number)}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(chapter.status)}
                      <div>
                        <h3 className="text-blue-900">
                          {t.chapter} {chapter.number}
                        </h3>
                        <p className="text-sm text-blue-600">
                          {chapter.estimatedTime} {t.minutes}
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className={getDifficultyColor(chapter.difficulty)}
                    >
                      {t[chapter.difficulty as keyof typeof t]}
                    </Badge>
                  </div>
                  
                  {chapter.status !== 'notStarted' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-blue-600">
                          {chapter.status === 'completed' ? t.completed : t.inProgress}
                        </span>
                        <span className="text-sm text-blue-600">{chapter.progress}%</span>
                      </div>
                      <div className="w-full bg-white rounded-full h-2">
                        <div 
                          className={`bg-${selectedSubject.color}-500 h-2 rounded-full transition-all`}
                          style={{ width: `${chapter.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  <Button 
                    size="sm" 
                    className={`w-full ${
                      chapter.status === 'completed' 
                        ? `bg-green-600 hover:bg-green-700` 
                        : chapter.status === 'inProgress'
                          ? `bg-${selectedSubject.color}-600 hover:bg-${selectedSubject.color}-700`
                          : `bg-gray-600 hover:bg-gray-700`
                    }`}
                  >
                    <PlayCircle className="w-4 h-4 mr-1" />
                    {chapter.status === 'notStarted' ? t.startChapter : t.continueChapter}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}