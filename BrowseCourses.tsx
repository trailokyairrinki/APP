import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, Code, Palette, Building, BookOpen, Trophy, Users, Clock } from "lucide-react";

interface BrowseCoursesProps {
  selectedClass: string;
  studentName: string;
  language: 'english' | 'punjabi' | 'hindi';
  onBack: () => void;
}

const translations = {
  english: {
    back: "Back",
    browseCareerCourses: "Browse Career Courses",
    exploreYourFuture: "Explore career paths and entrance exam preparation",
    computerScience: "Computer Science & IT",
    computerScienceDesc: "Programming, software development, and technology careers",
    designing: "Design & Creative Arts",
    designingDesc: "Graphic design, UI/UX, animation, and creative fields",
    architecture: "Architecture & Civil Engineering",
    architectureDesc: "Building design, construction, and infrastructure",
    govtExams: "Government Exams Preparation",
    govtExamsDesc: "UPSC, SSC, Banking, Railways, and other competitive exams",
    medical: "Medical & Healthcare",
    medicalDesc: "NEET preparation, medical colleges, and healthcare careers",
    engineering: "Engineering Entrance",
    engineeringDesc: "JEE Main, JEE Advanced, and engineering colleges",
    commerce: "Commerce & Business",
    commerceDesc: "CA, CS, Business administration, and finance careers",
    law: "Law & Legal Studies",
    lawDesc: "CLAT preparation, law colleges, and legal careers",
    duration: "Duration",
    difficulty: "Difficulty",
    enrolled: "students enrolled",
    startCourse: "Start Course",
    learnMore: "Learn More",
    popular: "Popular",
    trending: "Trending",
    new: "New"
  },
  punjabi: {
    back: "ਵਾਪਸ",
    browseCareerCourses: "ਕੈਰੀਅਰ ਕੋਰਸ ਵੇਖੋ",
    exploreYourFuture: "ਕੈਰੀਅਰ ਮਾਰਗ ਅਤੇ ਪ੍ਰਵੇਸ਼ ਪਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਦੀ ਖੋਜ ਕਰੋ",
    computerScience: "ਕੰਪਿਊਟਰ ਸਾਇੰਸ ਅਤੇ ਆਈਟੀ",
    computerScienceDesc: "ਪ੍ਰੋਗਰਾਮਿੰਗ, ਸਾਫਟਵੇਅਰ ਵਿਕਾਸ, ਅਤੇ ਤਕਨਾਲੋਜੀ ਕੈਰੀਅਰ",
    designing: "ਡਿਜ਼ਾਇਨ ਅਤੇ ਸਿਰਜਣਾਤਮਕ ਕਲਾ",
    designingDesc: "ਗ੍ਰਾਫਿਕ ਡਿਜ਼ਾਇਨ, UI/UX, ਐਨੀਮੇਸ਼ਨ, ਅਤੇ ਸਿਰਜਣਾਤਮਕ ਖੇਤਰ",
    architecture: "ਆਰਕੀਟੈਕਚਰ ਅਤੇ ਸਿਵਲ ਇੰਜੀਨੀਅਰਿੰਗ",
    architectureDesc: "ਇਮਾਰਤ ਡਿਜ਼ਾਇਨ, ਨਿਰਮਾਣ, ਅਤੇ ਬੁਨਿਆਦੀ ਢਾਂਚਾ",
    govtExams: "ਸਰਕਾਰੀ ਪਰੀਖਿਆ ਦੀ ਤਿਆਰੀ",
    govtExamsDesc: "UPSC, SSC, ਬੈਂਕਿੰਗ, ਰੇਲਵੇ, ਅਤੇ ਹੋਰ ਪ੍ਰਤੀਯੋਗੀ ਪਰੀਖਿਆਵਾਂ",
    medical: "ਮੈਡੀਕਲ ਅਤੇ ਸਿਹਤ ਸੰਭਾਲ",
    medicalDesc: "NEET ਦੀ ਤਿਆਰੀ, ਮੈਡੀਕਲ ਕਾਲਜ, ਅਤੇ ਸਿਹਤ ਸੰਭਾਲ ਕੈਰੀਅਰ",
    engineering: "ਇੰਜੀਨੀਅਰਿੰਗ ਪ੍ਰਵੇਸ਼",
    engineeringDesc: "JEE Main, JEE Advanced, ਅਤੇ ਇੰਜੀਨੀਅਰਿੰਗ ਕਾਲਜ",
    commerce: "ਵਪਾਰ ਅਤੇ ਕਾਰੋਬਾਰ",
    commerceDesc: "CA, CS, ਕਾਰੋਬਾਰੀ ਪ੍ਰਸ਼ਾਸਨ, ਅਤੇ ਵਿੱਤ ਕੈਰੀਅਰ",
    law: "ਕਾਨੂੰਨ ਅਤੇ ਕਾਨੂੰਨੀ ਅਧਿਐਨ",
    lawDesc: "CLAT ਦੀ ਤਿਆਰੀ, ਕਾਨੂੰਨ ਕਾਲਜ, ਅਤੇ ਕਾਨੂੰਨੀ ਕੈਰੀਅਰ",
    duration: "ਮਿਆਦ",
    difficulty: "ਮੁਸ਼ਕਿਲ",
    enrolled: "ਵਿਦਿਆਰਥੀ ਦਾਖਲ",
    startCourse: "ਕੋਰਸ ਸ਼ੁਰੂ ਕਰੋ",
    learnMore: "ਹੋਰ ਜਾਣੋ",
    popular: "ਮਸ਼ਹੂਰ",
    trending: "ਟ੍ਰੈਂਡਿੰਗ",
    new: "ਨਵਾਂ"
  },
  hindi: {
    back: "वापस",
    browseCareerCourses: "करियर कोर्स देखें",
    exploreYourFuture: "करियर पथ और प्रवेश परीक्षा की तैयारी का अन्वेषण करें",
    computerScience: "कंप्यूटर साइंस और आईटी",
    computerScienceDesc: "प्रोग्रामिंग, सॉफ्टवेयर विकास, और प्रौद्योगिकी करियर",
    designing: "डिजाइन और रचनात्मक कला",
    designingDesc: "ग्राफिक डिजाइन, UI/UX, एनिमेशन, और रचनात्मक क्षेत्र",
    architecture: "आर्किटेक्चर और सिविल इंजीनियरिंग",
    architectureDesc: "भवन डिजाइन, निर्माण, और अवसंरचना",
    govtExams: "सरकारी परीक्षा तैयारी",
    govtExamsDesc: "UPSC, SSC, बैंकिंग, रेलवे, और अन्य प्रतियोगी परीक्षाएं",
    medical: "मेडिकल और स्वास्थ्य सेवा",
    medicalDesc: "NEET तैयारी, मेडिकल कॉलेज, और स्वास्थ्य सेवा करियर",
    engineering: "इंजीनियरिंग प्रवेश",
    engineeringDesc: "JEE Main, JEE Advanced, और इंजीनियरिंग कॉलेज",
    commerce: "वाणिज्य और व्यवसाय",
    commerceDesc: "CA, CS, व्यापार प्रशासन, और वित्त करियर",
    law: "कानून और कानूनी अध्ययन",
    lawDesc: "CLAT तैयारी, लॉ कॉलेज, और कानूनी करियर",
    duration: "अवधि",
    difficulty: "कठिनाई",
    enrolled: "छात्र नामांकित",
    startCourse: "कोर्स शुरू करें",
    learnMore: "और जानें",
    popular: "लोकप्रिय",
    trending: "ट्रेंडिंग",
    new: "नया"
  }
};

const courses = [
  {
    title: "computerScience",
    description: "computerScienceDesc",
    icon: Code,
    color: "blue",
    duration: "12 months",
    difficulty: "Medium",
    enrolled: "25,000+",
    badge: "popular"
  },
  {
    title: "designing",
    description: "designingDesc",
    icon: Palette,
    color: "purple",
    duration: "8 months",
    difficulty: "Easy",
    enrolled: "18,000+",
    badge: "trending"
  },
  {
    title: "architecture",
    description: "architectureDesc",
    icon: Building,
    color: "orange",
    duration: "10 months",
    difficulty: "Hard",
    enrolled: "12,000+",
    badge: null
  },
  {
    title: "govtExams",
    description: "govtExamsDesc",
    icon: Trophy,
    color: "green",
    duration: "18 months",
    difficulty: "Hard",
    enrolled: "45,000+",
    badge: "popular"
  },
  {
    title: "medical",
    description: "medicalDesc",
    icon: BookOpen,
    color: "red",
    duration: "24 months",
    difficulty: "Hard",
    enrolled: "35,000+",
    badge: "popular"
  },
  {
    title: "engineering",
    description: "engineeringDesc",
    icon: Building,
    color: "teal",
    duration: "20 months",
    difficulty: "Hard",
    enrolled: "50,000+",
    badge: "popular"
  },
  {
    title: "commerce",
    description: "commerceDesc",
    icon: Users,
    color: "indigo",
    duration: "15 months",
    difficulty: "Medium",
    enrolled: "22,000+",
    badge: "trending"
  },
  {
    title: "law",
    description: "lawDesc",
    icon: BookOpen,
    color: "amber",
    duration: "16 months",
    difficulty: "Hard",
    enrolled: "15,000+",
    badge: "new"
  }
];

const getBadgeStyle = (badge: string | null) => {
  switch (badge) {
    case 'popular':
      return 'bg-red-100 text-red-700';
    case 'trending':
      return 'bg-green-100 text-green-700';
    case 'new':
      return 'bg-blue-100 text-blue-700';
    default:
      return '';
  }
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Easy':
      return 'text-green-600';
    case 'Medium':
      return 'text-yellow-600';
    case 'Hard':
      return 'text-red-600';
    default:
      return 'text-gray-600';
  }
};

export function BrowseCourses({ selectedClass, studentName, language, onBack }: BrowseCoursesProps) {
  const t = translations[language];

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
            <h1 className="text-lg text-blue-900">{t.browseCareerCourses}</h1>
          </div>
          
          <div className="w-16" />
        </div>

        {/* Header Card */}
        <Card className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0">
          <div className="text-center space-y-2">
            <h1 className="text-2xl">{t.browseCareerCourses}</h1>
            <p className="text-blue-100">{t.exploreYourFuture}</p>
          </div>
        </Card>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-blue-300"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 bg-${course.color}-100 rounded-lg flex items-center justify-center`}>
                    <course.icon className={`w-6 h-6 text-${course.color}-600`} />
                  </div>
                  {course.badge && (
                    <Badge className={getBadgeStyle(course.badge)}>
                      {t[course.badge as keyof typeof t]}
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg text-blue-900">
                    {t[course.title as keyof typeof t]}
                  </h3>
                  <p className="text-sm text-blue-600">
                    {t[course.description as keyof typeof t]}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-blue-600">{t.duration}</p>
                    <p className="text-blue-900">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-blue-600">{t.difficulty}</p>
                    <p className={getDifficultyColor(course.difficulty)}>
                      {course.difficulty}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-blue-600">
                  <Users className="w-4 h-4" />
                  <span>{course.enrolled} {t.enrolled}</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    size="sm"
                    className={`flex-1 bg-${course.color}-600 hover:bg-${course.color}-700`}
                    onClick={() => {
                      console.log(`Starting course: ${course.title}`);
                    }}
                  >
                    {t.startCourse}
                  </Button>
                  <Button 
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      console.log(`Learn more about: ${course.title}`);
                    }}
                  >
                    {t.learnMore}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg text-green-900">
              {language === 'english' ? 'Choose Your Path Wisely' : 
               language === 'punjabi' ? 'ਆਪਣਾ ਰਸਤਾ ਸਮਝਦਾਰੀ ਨਾਲ ਚੁਣੋ' : 
               'अपना रास्ता बुद्धिमानी से चुनें'}
            </h3>
            <p className="text-green-700 max-w-2xl mx-auto">
              {language === 'english' ? 'These courses are designed to help you prepare for your future career. Each course includes comprehensive study materials, expert guidance, and practice tests.' : 
               language === 'punjabi' ? 'ਇਹ ਕੋਰਸ ਤੁਹਾਨੂੰ ਤੁਹਾਡੇ ਭਵਿੱਖ ਦੇ ਕੈਰੀਅਰ ਦੀ ਤਿਆਰੀ ਵਿੱਚ ਮਦਦ ਕਰਨ ਲਈ ਤਿਆਰ ਕੀਤੇ ਗਏ ਹਨ। ਹਰ ਕੋਰਸ ਵਿੱਚ ਵਿਆਪਕ ਅਧਿਐਨ ਸਾਮਗਰੀ, ਮਾਹਰ ਮਾਰਗਦਰਸ਼ਨ, ਅਤੇ ਅਭਿਆਸ ਟੈਸਟ ਸ਼ਾਮਲ ਹਨ।' : 
               'ये कोर्स आपके भविष्य के करियर की तैयारी में आपकी मदद करने के लिए डिज़ाइन किए गए हैं। प्रत्येक कोर्स में व्यापक अध्ययन सामग्री, विशेषज्ञ मार्गदर्शन, और अभ्यास परीक्षाएं शामिल हैं।'}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}