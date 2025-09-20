import { useState } from "react";
import { ArrowLeft, User, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { toast } from "sonner";

interface StudentAuthProps {
  onBack: () => void;
  onLogin: () => void;
  language: "english" | "punjabi" | "hindi";
  onLanguageChange: (lang: "english" | "punjabi" | "hindi") => void;
}

const translations = {
  english: {
    title: "Student Login",
    subtitle: "Access your learning dashboard",
    username: "Student ID / Username",
    password: "Password",
    loginButton: "Login",
    forgotPassword: "Forgot Password?",
    noAccount: "Don't have an account?",
    signUp: "Sign Up",
    usernamePlaceholder: "Enter your student ID",
    passwordPlaceholder: "Enter your password",
    loginSuccess: "Login successful! Welcome back.",
    loginError: "Invalid credentials. Please try again.",
    requiredField: "This field is required"
  },
  punjabi: {
    title: "ਵਿਦਿਆਰਥੀ ਲਾਗਇਨ",
    subtitle: "ਆਪਣੇ ਸਿੱਖਣ ਡੈਸ਼ਬੋਰਡ ਤੱਕ ਪਹੁੰਚ ਕਰੋ",
    username: "ਵਿਦਿਆਰਥੀ ਆਈਡੀ / ਯੂਜ਼ਰਨੇਮ",
    password: "ਪਾਸਵਰਡ",
    loginButton: "ਲਾਗਇਨ",
    forgotPassword: "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?",
    noAccount: "ਕੋਈ ਖਾਤਾ ਨਹੀਂ ਹੈ?",
    signUp: "ਸਾਈਨ ਅਪ",
    usernamePlaceholder: "ਆਪਣੀ ਵਿਦਿਆਰਥੀ ਆਈਡੀ ਦਾਖਲ ਕਰੋ",
    passwordPlaceholder: "ਆਪਣਾ ਪਾਸਵਰਡ ਦਾਖਲ ਕਰੋ",
    loginSuccess: "ਲਾਗਇਨ ਸਫਲ! ਵਾਪਸ ਆਉਣ ਲਈ ਧੰਨਵਾਦ।",
    loginError: "ਗਲਤ ਪ੍ਰਮਾਣ ਪੱਤਰ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    requiredField: "ਇਹ ਖੇਤਰ ਲਾਜ਼ਮੀ ਹੈ"
  },
  hindi: {
    title: "छात्र लॉगिन",
    subtitle: "अपने शिक्षण डैशबोर्ड तक पहुंचें",
    username: "छात्र आईडी / उपयोगकर्ता नाम",
    password: "पासवर्ड",
    loginButton: "लॉगिन",
    forgotPassword: "पासवर्ड भूल गए?",
    noAccount: "कोई खाता नहीं है?",
    signUp: "साइन अप",
    usernamePlaceholder: "अपनी छात्र आईडी दर्ज करें",
    passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
    loginSuccess: "लॉगिन सफल! वापस आपका स्वागत है।",
    loginError: "गलत क्रेडेंशियल। कृपया पुनः प्रयास करें।",
    requiredField: "यह फ़ील्ड आवश्यक है"
  }
};

export function StudentAuth({ onBack, onLogin, language, onLanguageChange }: StudentAuthProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const t = translations[language];

  const validateForm = () => {
    const newErrors: { username?: string; password?: string } = {};
    
    if (!username.trim()) {
      newErrors.username = t.requiredField;
    }
    
    if (!password.trim()) {
      newErrors.password = t.requiredField;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock authentication - in real app, this would be an API call
      if (username.toLowerCase() === "student" && password === "password") {
        toast.success(t.loginSuccess);
        onLogin();
      } else {
        toast.error(t.loginError);
        setErrors({ password: t.loginError });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          
          {/* Language Selector */}
          <div className="flex gap-1">
            {(["english", "punjabi", "hindi"] as const).map((lang) => (
              <Button
                key={lang}
                variant={language === lang ? "default" : "outline"}
                size="sm"
                onClick={() => onLanguageChange(lang)}
                className="px-3 py-1"
              >
                {lang === "english" ? "EN" : lang === "punjabi" ? "ਪੰ" : "हि"}
              </Button>
            ))}
          </div>
        </div>

        {/* Login Card */}
        <Card className="w-full shadow-lg">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl">{t.title}</CardTitle>
            <CardDescription>{t.subtitle}</CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Username Field */}
              <div className="space-y-2">
                <Label htmlFor="username">{t.username}</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="username"
                    type="text"
                    placeholder={t.usernamePlaceholder}
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (errors.username) {
                        setErrors({ ...errors, username: undefined });
                      }
                    }}
                    className={`pl-10 ${errors.username ? 'border-red-500' : ''}`}
                  />
                </div>
                {errors.username && (
                  <p className="text-sm text-red-500">{errors.username}</p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password">{t.password}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder={t.passwordPlaceholder}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) {
                        setErrors({ ...errors, password: undefined });
                      }
                    }}
                    className={`pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password}</p>
                )}
              </div>

              {/* Login Button */}
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : t.loginButton}
              </Button>

              {/* Demo Credentials */}
              <div className="mt-4 p-3 bg-blue-50 rounded-md">
                <p className="text-sm text-blue-700 mb-1">Demo Credentials:</p>
                <p className="text-xs text-blue-600">Username: student</p>
                <p className="text-xs text-blue-600">Password: password</p>
              </div>

              {/* Links */}
              <div className="text-center space-y-2">
                <Button variant="link" className="text-sm p-0">
                  {t.forgotPassword}
                </Button>
                <div className="text-sm text-gray-600">
                  {t.noAccount}{" "}
                  <Button variant="link" className="p-0 h-auto">
                    {t.signUp}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}