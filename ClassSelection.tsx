import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, GraduationCap, Globe } from "lucide-react";

interface ClassSelectionProps {
  onBack: () => void;
  onClassSelect: (classLevel: string) => void;
  language: 'english' | 'punjabi' | 'hindi';
  studentName: string;
}

const translations = {
  english: {
    title: "Choose Your Class",
    subtitle: "Select your current class to access personalized learning content",
    back: "Back",
    selectClass: "Select Class",
    changeNote: "You can change your class selection anytime in settings"
  },
  punjabi: {
    title: "ਆਪਣੀ ਜਮਾਤ ਚੁਣੋ",
    subtitle: "ਨਿੱਜੀ ਸਿੱਖਣ ਸਮੱਗਰੀ ਤੱਕ ਪਹੁੰਚ ਲਈ ਆਪਣੀ ਮੌਜੂਦਾ ਜਮਾਤ ਚੁਣੋ",
    back: "ਵਾਪਸ",
    selectClass: "ਜਮਾਤ ਚੁਣੋ",
    changeNote: "ਤੁਸੀਂ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਕਿਸੇ ਵੀ ਸਮੇਂ ਆਪਣੀ ਜਮਾਤ ਬਦਲ ਸਕਦੇ ਹੋ"
  },
  hindi: {
    title: "अपनी कक्षा चुनें",
    subtitle: "व्यक्तिगत सीखने की सामग्री तक पहुंच के लिए अपनी वर्तमान कक्षा का चयन करें",
    back: "वापस",
    selectClass: "कक्षा चुनें",
    changeNote: "आप सेटिंग्स में कभी भी अपनी कक्षा का चयन बदल सकते हैं"
  }
};

const getClassData = (language: 'english' | 'punjabi' | 'hindi') => {
  const englishClasses = [
    { id: "class-1", name: "Class 1", description: "Foundation learning and basic concepts", color: "bg-pink-500" },
    { id: "class-2", name: "Class 2", description: "Building fundamental skills", color: "bg-rose-500" },
    { id: "class-3", name: "Class 3", description: "Developing core knowledge", color: "bg-orange-500" },
    { id: "class-4", name: "Class 4", description: "Expanding learning horizons", color: "bg-amber-500" },
    { id: "class-5", name: "Class 5", description: "Primary education completion", color: "bg-yellow-500" },
    { id: "class-6", name: "Class 6", description: "Basic concepts and fundamentals", color: "bg-lime-500" },
    { id: "class-7", name: "Class 7", description: "Building on core knowledge", color: "bg-green-500" },
    { id: "class-8", name: "Class 8", description: "Intermediate level concepts", color: "bg-emerald-500" },
    { id: "class-9", name: "Class 9", description: "Advanced topics introduction", color: "bg-teal-500" },
    { id: "class-10", name: "Class 10", description: "Board exam preparation", color: "bg-cyan-500" },
    { id: "class-11", name: "Class 11", description: "Higher secondary foundation", color: "bg-blue-500" },
    { id: "class-12", name: "Class 12", description: "College preparation", color: "bg-indigo-500" },
  ];

  const punjabiClasses = [
    { id: "class-1", name: "ਜਮਾਤ 1", description: "ਬੁਨਿਆਦੀ ਸਿੱਖਿਆ ਅਤੇ ਮੂਲ ਸਿਧਾਂਤ", color: "bg-pink-500" },
    { id: "class-2", name: "ਜਮਾਤ 2", description: "ਬੁਨਿਆਦੀ ਹੁਨਰਾਂ ਦਾ ਵਿਕਾਸ", color: "bg-rose-500" },
    { id: "class-3", name: "ਜਮਾਤ 3", description: "ਮੁੱਖ ਗਿਆਨ ਦਾ ਵਿਕਾਸ", color: "bg-orange-500" },
    { id: "class-4", name: "ਜਮਾਤ 4", description: "ਸਿੱਖਣ ਦੇ ਖੇਤਰ ਦਾ ਵਿਸਤਾਰ", color: "bg-amber-500" },
    { id: "class-5", name: "ਜਮਾਤ 5", description: "ਪ੍ਰਾਇਮਰੀ ਸਿੱਖਿਆ ਦੀ ਸਮਾਪਤੀ", color: "bg-yellow-500" },
    { id: "class-6", name: "ਜਮਾਤ 6", description: "ਬੁਨਿਆਦੀ ਸਿਧਾਂਤ ਅਤੇ ਮੂਲ ਗੱਲਾਂ", color: "bg-lime-500" },
    { id: "class-7", name: "ਜਮਾਤ 7", description: "ਮੁੱਖ ਗਿਆਨ 'ਤੇ ਨਿਰਮਾਣ", color: "bg-green-500" },
    { id: "class-8", name: "ਜਮਾਤ 8", description: "ਮੱਧਮ ਪੱਧਰ ਦੇ ਸਿਧਾਂਤ", color: "bg-emerald-500" },
    { id: "class-9", name: "ਜਮਾਤ 9", description: "ਉੱਨਤ ਵਿਸ਼ਿਆਂ ਦੀ ਸ਼ੁਰੂਆਤ", color: "bg-teal-500" },
    { id: "class-10", name: "ਜਮਾਤ 10", description: "ਬੋਰਡ ਪਰੀਖਿਆ ਦੀ ਤਿਆਰੀ", color: "bg-cyan-500" },
    { id: "class-11", name: "ਜਮਾਤ 11", description: "ਉੱਚ ਸੈਕੰਡਰੀ ਬੁਨਿਆਦ", color: "bg-blue-500" },
    { id: "class-12", name: "ਜਮਾਤ 12", description: "ਕਾਲਜ ਦੀ ਤਿਆਰੀ", color: "bg-indigo-500" },
  ];

  const hindiClasses = [
    { id: "class-1", name: "कक्षा 1", description: "आधारभूत शिक्षा और मूल सिद्धांत", color: "bg-pink-500" },
    { id: "class-2", name: "कक्षा 2", description: "आधारभूत कौशल का विकास", color: "bg-rose-500" },
    { id: "class-3", name: "कक्षा 3", description: "मुख्य ज्ञान का विकास", color: "bg-orange-500" },
    { id: "class-4", name: "कक्षा 4", description: "सीखने के क्षेत्र का विस्तार", color: "bg-amber-500" },
    { id: "class-5", name: "कक्षा 5", description: "प्राथमिक शिक्षा की समाप्ति", color: "bg-yellow-500" },
    { id: "class-6", name: "कक्षा 6", description: "आधारभूत सिद्धांत और मूल बातें", color: "bg-lime-500" },
    { id: "class-7", name: "कक्षा 7", description: "मुख्य ज्ञान पर निर्माण", color: "bg-green-500" },
    { id: "class-8", name: "कक्षा 8", description: "मध्यम स्तर के सिद्धांत", color: "bg-emerald-500" },
    { id: "class-9", name: "कक्षा 9", description: "उन्नत विषयों की शुरुआत", color: "bg-teal-500" },
    { id: "class-10", name: "कक्षा 10", description: "बोर्ड परीक्षा की तैयारी", color: "bg-cyan-500" },
    { id: "class-11", name: "कक्षा 11", description: "उच्च माध्यमिक आधार", color: "bg-blue-500" },
    { id: "class-12", name: "कक्षा 12", description: "कॉलेज की तैयारी", color: "bg-indigo-500" },
  ];

  return language === 'english' ? englishClasses : language === 'punjabi' ? punjabiClasses : hindiClasses;
};

export function ClassSelection({ onBack, onClassSelect, language, studentName }: ClassSelectionProps) {
  const t = translations[language];
  const classes = getClassData(language);
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-purple-700 hover:bg-purple-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.back}
          </Button>
          
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-purple-600" />
            <span className="text-purple-900">
              {language === 'english' ? `Hi ${studentName}!` : language === 'punjabi' ? `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${studentName}!` : `नमस्ते ${studentName}!`}
            </span>
          </div>
        </div>

        {/* Welcome Section */}
        <Card className="p-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 text-center">
          <div className="space-y-2">
            <h1 className="text-2xl">{t.title}</h1>
            <p className="text-purple-100">{t.subtitle}</p>
          </div>
        </Card>

        {/* Class Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map((classItem) => (
            <Card 
              key={classItem.id}
              className="p-6 hover:shadow-lg transition-all cursor-pointer transform hover:scale-105 border-2 border-purple-200 hover:border-purple-400"
              onClick={() => onClassSelect(classItem.id)}
            >
              <div className="text-center space-y-4">
                <div className={`w-16 h-16 ${classItem.color} rounded-full flex items-center justify-center mx-auto`}>
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg text-purple-900">{classItem.name}</h3>
                  <p className="text-sm text-purple-600 leading-relaxed">
                    {classItem.description}
                  </p>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                >
                  {t.selectClass}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <p className="text-xs text-purple-600 text-center mt-4">
          {t.changeNote}
        </p>
      </div>
    </div>
  );
}