import { useState } from 'react';
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ArrowLeft, User, Globe } from "lucide-react";

interface NameInputProps {
  onBack: () => void;
  onSubmit: (name: string) => void;
  language: 'english' | 'punjabi' | 'hindi';
  onLanguageChange: (lang: 'english' | 'punjabi' | 'hindi') => void;
}

const translations = {
  english: {
    title: "Welcome Student!",
    subtitle: "Please enter your name to personalize your learning experience",
    nameLabel: "Your Name",
    placeholder: "Enter your full name",
    continue: "Continue",
    back: "Back",
    language: "Language",
    error: "Please enter your name"
  },
  punjabi: {
    title: "ਸੁਆਗਤ ਵਿਦਿਆਰਥੀ!",
    subtitle: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ ਤਾਂ ਜੋ ਤੁਹਾਡਾ ਸਿੱਖਣ ਦਾ ਤਜਰਬਾ ਨਿੱਜੀ ਬਣ ਸਕੇ",
    nameLabel: "ਤੁਹਾਡਾ ਨਾਮ",
    placeholder: "ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਦਰਜ ਕਰੋ",
    continue: "ਜਾਰੀ ਰੱਖੋ",
    back: "ਵਾਪਸ",
    language: "ਭਾਸ਼ਾ",
    error: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ"
  },
  hindi: {
    title: "स्वागत छात्र!",
    subtitle: "कृपया अपना नाम दर्ज करें ताकि आपका सीखने का अनुभव व्यक्तिगत बन सके",
    nameLabel: "आपका नाम",
    placeholder: "अपना पूरा नाम दर्ज करें",
    continue: "जारी रखें",
    back: "वापस",
    language: "भाषा",
    error: "कृपया अपना नाम दर्ज करें"
  }
};

export function NameInput({ onBack, onSubmit, language, onLanguageChange }: NameInputProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const t = translations[language];

  const handleSubmit = () => {
    if (!name.trim()) {
      setError(t.error);
      return;
    }
    setError("");
    onSubmit(name.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-cyan-700 hover:bg-cyan-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.back}
          </Button>
          
          {/* Language Switcher */}
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-600" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as 'english' | 'punjabi' | 'hindi')}
              className="bg-white border border-cyan-200 rounded-md px-2 py-1 text-sm text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="english">English</option>
              <option value="punjabi">ਪੰਜਾਬੀ</option>
              <option value="hindi">हिंदी</option>
            </select>
          </div>
        </div>

        {/* Welcome Section */}
        <Card className="p-6 bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-0 text-center">
          <div className="space-y-3">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl">{t.title}</h1>
            <p className="text-cyan-100 text-sm leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </Card>

        {/* Name Input Form */}
        <Card className="p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-cyan-900">{t.nameLabel}</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              onKeyPress={handleKeyPress}
              placeholder={t.placeholder}
              className="w-full border-cyan-200 focus:border-cyan-500 focus:ring-cyan-500"
            />
            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}
          </div>

          <Button 
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white py-6 rounded-xl shadow-lg transform transition-all hover:scale-105"
          >
            <span className="text-lg">{t.continue}</span>
          </Button>
        </Card>

        <p className="text-xs text-cyan-600 text-center">
          {language === 'english' 
            ? "Your information is secure and will only be used to personalize your learning experience"
            : language === 'punjabi'
            ? "ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸੁਰੱਖਿਤ ਹੈ ਅਤੇ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਸਿੱਖਣ ਦੇ ਤਜਰਬੇ ਨੂੰ ਨਿੱਜੀ ਬਣਾਉਣ ਲਈ ਵਰਤੀ ਜਾਵੇਗੀ"
            : "आपकी जानकारी सुरक्षित है और केवल आपके सीखने के अनुभव को व्यक्तिगत बनाने के लिए उपयोग की जाएगी"
          }
        </p>
      </div>
    </div>
  );
}