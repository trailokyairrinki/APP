import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ArrowLeft, FileText, User, Calendar, TrendingUp, BookOpen, Target, Clock, Star, MessageCircle } from "lucide-react";

interface ReportProps {
  selectedClass: string;
  studentName: string;
  language: 'english' | 'punjabi' | 'hindi';
  onBack: () => void;
}

const translations = {
  english: {
    back: "Back",
    performanceReport: "Performance Report",
    yourAcademicProgress: "Your Academic Progress and Teacher's Feedback",
    overallPerformance: "Overall Performance",
    subjectWisePerformance: "Subject-wise Performance",
    teacherRemarks: "Teacher's Remarks",
    attendanceRecord: "Attendance Record",
    strengthsAndAreas: "Strengths & Areas for Improvement",
    upcomingGoals: "Upcoming Goals",
    overallGrade: "Overall Grade",
    attendanceRate: "Attendance Rate",
    assignmentsCompleted: "Assignments Completed",
    averageScore: "Average Score",
    excellent: "Excellent",
    good: "Good",
    needsImprovement: "Needs Improvement",
    strengths: "Strengths",
    areasForImprovement: "Areas for Improvement",
    recommendations: "Recommendations",
    nextMilestones: "Next Milestones",
    subjectPerformance: "Subject Performance",
    recentFeedback: "Recent Feedback",
    weeklyProgress: "Weekly Progress",
    studyHours: "Study Hours",
    thisWeek: "This Week",
    lastWeek: "Last Week",
    improvementTrend: "Improvement Trend",
    positive: "Positive",
    stable: "Stable",
    declining: "Declining",
    teacherComments: "Teacher Comments",
    parentMeeting: "Parent-Teacher Meeting",
    scheduledFor: "Scheduled for"
  },
  punjabi: {
    back: "ਵਾਪਸ",
    performanceReport: "ਪ੍ਰਦਰਸ਼ਨ ਰਿਪੋਰਟ",
    yourAcademicProgress: "ਤੁਹਾਡੀ ਅਕਾਦਮਿਕ ਪ੍ਰਗਤੀ ਅਤੇ ਅਧਿਆਪਕ ਦੀ ਪ੍ਰਤੀਕਿਰਿਆ",
    overallPerformance: "ਸਮੁੱਚਾ ਪ੍ਰਦਰਸ਼ਨ",
    subjectWisePerformance: "ਵਿਸ਼ੇ ਅਨੁਸਾਰ ਪ੍ਰਦਰਸ਼ਨ",
    teacherRemarks: "ਅਧਿਆਪਕ ਦੀਆਂ ਟਿੱਪਣੀਆਂ",
    attendanceRecord: "ਹਾਜ਼ਰੀ ਰਿਕਾਰਡ",
    strengthsAndAreas: "ਸ਼ਕਤੀਆਂ ਅਤੇ ਸੁਧਾਰ ਦੇ ਖੇਤਰ",
    upcomingGoals: "ਆਉਣ ਵਾਲੇ ਟੀਚੇ",
    overallGrade: "ਸਮੁੱਚਾ ਗ੍ਰੇਡ",
    attendanceRate: "ਹਾਜ਼ਰੀ ਦਰ",
    assignmentsCompleted: "ਮੁਕੰਮਲ ਕੀਤੇ ਕੰਮ",
    averageScore: "ਔਸਤ ਸਕੋਰ",
    excellent: "ਸ਼ਾਨਦਾਰ",
    good: "ਚੰਗਾ",
    needsImprovement: "ਸੁਧਾਰ ਦੀ ਲੋੜ",
    strengths: "ਸ਼ਕਤੀਆਂ",
    areasForImprovement: "ਸੁਧਾਰ ਦੇ ਖੇਤਰ",
    recommendations: "ਸਿਫਾਰਸ਼ਾਂ",
    nextMilestones: "ਅਗਲੇ ਮੀਲ ਪੱਥਰ",
    subjectPerformance: "ਵਿਸ਼ੇ ਪ੍ਰਦਰਸ਼ਨ",
    recentFeedback: "ਤਾਜ਼ਾ ਪ੍ਰਤੀਕਿਰਿਆ",
    weeklyProgress: "ਸਾਪਤਾਹਿਕ ਪ੍ਰਗਤੀ",
    studyHours: "ਅਧਿਐਨ ਘੰਟੇ",
    thisWeek: "ਇਸ ਹਫ਼ਤੇ",
    lastWeek: "ਪਿਛਲੇ ਹਫ਼ਤੇ",
    improvementTrend: "ਸੁਧਾਰ ਦਾ ਰੁਝਾਨ",
    positive: "ਸਕਾਰਾਤਮਕ",
    stable: "ਸਥਿਰ",
    declining: "ਘਟ ਰਿਹਾ",
    teacherComments: "ਅਧਿਆਪਕ ਦੀਆਂ ਟਿੱਪਣੀਆਂ",
    parentMeeting: "ਮਾਤਾ-ਪਿਤਾ-ਅਧਿਆਪਕ ਮੁਲਾਕਾਤ",
    scheduledFor: "ਲਈ ਨਿਯਤ"
  },
  hindi: {
    back: "वापस",
    performanceReport: "प्रदर्शन रिपोर्ट",
    yourAcademicProgress: "आपकी शैक्षणिक प्रगति और शिक्षक की प्रतिक्रिया",
    overallPerformance: "समग्र प्रदर्शन",
    subjectWisePerformance: "विषयवार प्रदर्शन",
    teacherRemarks: "शिक्षक की टिप्पणियां",
    attendanceRecord: "उपस्थिति रिकॉर्ड",
    strengthsAndAreas: "शक्तियां और सुधार के क्षेत्र",
    upcomingGoals: "आगामी लक्ष्य",
    overallGrade: "समग्र ग्रेड",
    attendanceRate: "उपस्थिति दर",
    assignmentsCompleted: "पूर्ण किए गए कार्य",
    averageScore: "औसत स्कोर",
    excellent: "उत्कृष्ट",
    good: "अच्छा",
    needsImprovement: "सुधार की आवश्यकता",
    strengths: "शक्तियां",
    areasForImprovement: "सुधार के क्षेत्र",
    recommendations: "सिफारिशें",
    nextMilestones: "अगले मील के पत्थर",
    subjectPerformance: "विषय प्रदर्शन",
    recentFeedback: "हाल की प्रतिक्रिया",
    weeklyProgress: "साप्ताहिक प्रगति",
    studyHours: "अध्ययन घंटे",
    thisWeek: "इस सप्ताह",
    lastWeek: "पिछले सप्ताह",
    improvementTrend: "सुधार की प्रवृत्ति",
    positive: "सकारात्मक",
    stable: "स्थिर",
    declining: "घट रहा",
    teacherComments: "शिक्षक की टिप्पणियां",
    parentMeeting: "अभिभावक-शिक्षक बैठक",
    scheduledFor: "के लिए निर्धारित"
  }
};

// Mock report data
const generateReportData = (selectedClass: string, studentName: string, language: 'english' | 'punjabi' | 'hindi') => {
  const subjects = [
    { name: "Mathematics", score: 85, grade: "A", trend: "positive", remarks: language === 'english' ? "Excellent problem-solving skills" : language === 'punjabi' ? "ਸ਼ਾਨਦਾਰ ਸਮੱਸਿਆ ਹੱਲ ਕਰਨ ਦੇ ਹੁਨਰ" : "उत्कृष्ट समस्या-समाधान कौशल" },
    { name: "Physics", score: 78, grade: "B+", trend: "stable", remarks: language === 'english' ? "Good understanding of concepts" : language === 'punjabi' ? "ਸੰਕਲਪਾਂ ਦੀ ਚੰਗੀ ਸਮਝ" : "अवधारणाओं की अच्छी समझ" },
    { name: "Chemistry", score: 82, grade: "A", trend: "positive", remarks: language === 'english' ? "Improved in practical work" : language === 'punjabi' ? "ਪ੍ਰੈਕਟੀਕਲ ਕੰਮ ਵਿੱਚ ਸੁਧਾਰ" : "प्रैक्टिकल कार्य में सुधार" },
    { name: "English", score: 88, grade: "A", trend: "positive", remarks: language === 'english' ? "Excellent writing and communication" : language === 'punjabi' ? "ਸ਼ਾਨਦਾਰ ਲਿਖਣ ਅਤੇ ਸੰਚਾਰ" : "उत्कृष्ट लेखन और संचार" }
  ];

  const teacherComments = {
    english: [
      { teacher: "Ms. Sarah Johnson", subject: "Mathematics", comment: `${studentName} shows exceptional analytical thinking and consistently submits quality work. Keep up the excellent performance!`, date: "2024-01-15" },
      { teacher: "Mr. David Chen", subject: "Physics", comment: `Good progress in understanding complex concepts. ${studentName} should focus more on numerical problem solving.`, date: "2024-01-12" },
      { teacher: "Dr. Priya Sharma", subject: "Chemistry", comment: `Significant improvement in laboratory techniques. ${studentName} demonstrates good safety awareness and attention to detail.`, date: "2024-01-10" }
    ],
    punjabi: [
      { teacher: "ਅਧਿਆਪਿਕਾ ਸਰਾਹ ਜਾਨਸਨ", subject: "ਗਣਿਤ", comment: `${studentName} ਅਸਾਧਾਰਣ ਵਿਸ਼ਲੇਸ਼ਣਾਤਮਕ ਸੋਚ ਅਤੇ ਗੁਣਵੱਤਾ ਕੰਮ ਦਿਖਾਉਂਦਾ ਹੈ। ਸ਼ਾਨਦਾਰ ਪ੍ਰਦਰਸ਼ਨ ਜਾਰੀ ਰੱਖੋ!`, date: "2024-01-15" },
      { teacher: "ਅਧਿਆਪਕ ਡੇਵਿਡ ਚੈਨ", subject: "ਭੌਤਿਕ ਵਿਗਿਆਨ", comment: `ਗੁੰਝਲਦਾਰ ਸੰਕਲਪਾਂ ਦੀ ਸਮਝ ਵਿੱਚ ਚੰਗੀ ਪ੍ਰਗਤੀ। ${studentName} ਨੂੰ ਸੰਖਿਆਤਮਕ ਸਮੱਸਿਆ ਹੱਲ ਕਰਨ 'ਤੇ ਜ਼ਿਆਦਾ ਧਿਆਨ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ।`, date: "2024-01-12" },
      { teacher: "ਡਾ. ਪ੍ਰਿਆ ਸ਼ਰਮਾ", subject: "ਰਸਾਇਣ ਵਿਗਿਆਨ", comment: `ਪ੍ਰਯੋਗਸ਼ਾਲਾ ਤਕਨੀਕਾਂ ਵਿੱਚ ਮਹੱਤਵਪੂਰਨ ਸੁਧਾਰ। ${studentName} ਚੰਗੀ ਸੁਰੱਖਿਆ ਜਾਗਰੂਕਤਾ ਅਤੇ ਵੇਰਵਿਆਂ 'ਤੇ ਧਿਆਨ ਦਿਖਾਉਂਦਾ ਹੈ।`, date: "2024-01-10" }
    ],
    hindi: [
      { teacher: "श्रीमती सारा जॉनसन", subject: "गणित", comment: `${studentName} असाधारण विश्लेषणात्मक सोच और लगातार गुणवत्तापूर्ण कार्य दिखाता है। उत्कृष्ट प्रदर्शन जारी रखें!`, date: "2024-01-15" },
      { teacher: "श्री डेविड चेन", subject: "भौतिकी", comment: `जटिल अवधारणाओं की समझ में अच्छी प्रगति। ${studentName} को संख्यात्मक समस्या समाधान पर अधिक ध्यान देना चाहिए।`, date: "2024-01-12" },
      { teacher: "डॉ. प्रिया शर्मा", subject: "रसायन विज्ञान", comment: `प्रयोगशाला तकनीकों में महत्वपूर्ण सुधार। ${studentName} अच्छी सुरक्षा जागरूकता और विवरण पर ध्यान दिखाता है।`, date: "2024-01-10" }
    ]
  };

  return {
    overallGrade: "A",
    overallScore: 83,
    attendanceRate: 95,
    assignmentsCompleted: 18,
    totalAssignments: 20,
    studyHoursThisWeek: 25,
    studyHoursLastWeek: 22,
    subjects,
    teacherComments: teacherComments[language],
    strengths: language === 'english' ? [
      "Strong analytical and problem-solving abilities",
      "Excellent written communication skills", 
      "Good time management and organization",
      "Active participation in class discussions"
    ] : language === 'punjabi' ? [
      "ਮਜ਼ਬੂਤ ਵਿਸ਼ਲੇਸ਼ਣਾਤਮਕ ਅਤੇ ਸਮੱਸਿਆ ਹੱਲ ਕਰਨ ਦੀ ਸਮਰੱਥਾ",
      "ਸ਼ਾਨਦਾਰ ਲਿਖਤੀ ਸੰਚਾਰ ਕੌਸ਼ਲ",
      "ਚੰਗਾ ਸਮਾਂ ਪ੍ਰਬੰਧਨ ਅਤੇ ਸੰਗਠਨ",
      "ਜਮਾਤੀ ਚਰਚਾਵਾਂ ਵਿੱਚ ਸਰਗਰਮ ਭਾਗੀਦਾਰੀ"
    ] : [
      "मजबूत विश्लेषणात्मक और समस्या-समाधान क्षमताएं",
      "उत्कृष्ट लिखित संचार कौशल",
      "अच्छा समय प्रबंधन और संगठन",
      "कक्षा चर्चा में सक्रिय भागीदारी"
    ],
    areasForImprovement: language === 'english' ? [
      "Numerical problem solving in Physics",
      "Speed in mathematical calculations",
      "Practical application of theoretical concepts"
    ] : language === 'punjabi' ? [
      "ਭੌਤਿਕ ਵਿਗਿਆਨ ਵਿੱਚ ਸੰਖਿਆਤਮਕ ਸਮੱਸਿਆ ਹੱਲ",
      "ਗਣਿਤੀ ਗਣਨਾਵਾਂ ਵਿੱਚ ਗਤੀ",
      "ਸਿਧਾਂਤਕ ਸੰਕਲਪਾਂ ਦਾ ਵਿਹਾਰਕ ਉਪਯੋਗ"
    ] : [
      "भौतिकी में संख्यात्मक समस्या समाधान",
      "गणितीय गणनाओं में गति",
      "सैद्धांतिक अवधारणाओं का व्यावहारिक अनुप्रयोग"
    ],
    nextGoals: language === 'english' ? [
      "Complete Chapter 5 in Mathematics by end of month",
      "Improve Physics numerical solving speed",
      "Prepare for upcoming quarterly assessments",
      "Join additional study group for Chemistry"
    ] : language === 'punjabi' ? [
      "ਮਹੀਨੇ ਦੇ ਅੰਤ ਤੱਕ ਗਣਿਤ ਵਿੱਚ ਅਧਿਆਇ 5 ਪੂਰਾ ਕਰੋ",
      "ਭੌਤਿਕ ਵਿਗਿਆਨ ਸੰਖਿਆਤਮਕ ਹੱਲ ਕਰਨ ਦੀ ਗਤੀ ਸੁਧਾਰੋ",
      "ਆਉਣ ਵਾਲੇ ਤਿਮਾਹੀ ਮੁਲਾਂਕਣਾਂ ਦੀ ਤਿਆਰੀ ਕਰੋ",
      "ਰਸਾਇਣ ਵਿਗਿਆਨ ਲਈ ਵਾਧੂ ਅਧਿਐਨ ਸਮੂਹ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ"
    ] : [
      "महीने के अंत तक गणित में अध्याय 5 पूरा करें",
      "भौतिकी संख्यात्मक हल करने की गति में सुधार करें",
      "आगामी तिमाही मूल्यांकन की तैयारी करें",
      "रसायन विज्ञान के लिए अतिरिक्त अध्ययन समूह में शामिल हों"
    ]
  };
};

const getGradeColor = (grade: string) => {
  if (grade.startsWith('A')) return 'text-green-600';
  if (grade.startsWith('B')) return 'text-blue-600';
  if (grade.startsWith('C')) return 'text-yellow-600';
  return 'text-red-600';
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'positive':
      return <TrendingUp className="w-4 h-4 text-green-600" />;
    case 'stable':
      return <Target className="w-4 h-4 text-blue-600" />;
    case 'declining':
      return <TrendingUp className="w-4 h-4 text-red-600 transform rotate-180" />;
    default:
      return null;
  }
};

export function Report({ selectedClass, studentName, language, onBack }: ReportProps) {
  const t = translations[language];
  const reportData = generateReportData(selectedClass, studentName, language);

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
            <h1 className="text-lg text-blue-900">{t.performanceReport}</h1>
          </div>
          
          <div className="w-16" />
        </div>

        {/* Header Card */}
        <Card className="p-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl">{t.performanceReport}</h1>
              <p className="text-purple-100">{t.yourAcademicProgress}</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-500 rounded-lg p-4">
                <FileText className="w-8 h-8 mx-auto mb-1" />
                <p className="text-sm">Grade {reportData.overallGrade}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Overall Performance Stats */}
        <div className="space-y-4">
          <h2 className="text-xl text-blue-900">{t.overallPerformance}</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
                  <Star className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-sm text-blue-600">{t.overallGrade}</p>
                <p className={`text-2xl ${getGradeColor(reportData.overallGrade)}`}>{reportData.overallGrade}</p>
              </div>
            </Card>

            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-sm text-blue-600">{t.averageScore}</p>
                <p className="text-2xl text-blue-900">{reportData.overallScore}%</p>
              </div>
            </Card>

            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mx-auto">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <p className="text-sm text-blue-600">{t.attendanceRate}</p>
                <p className="text-2xl text-blue-900">{reportData.attendanceRate}%</p>
              </div>
            </Card>

            <Card className="p-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                </div>
                <p className="text-sm text-blue-600">{t.assignmentsCompleted}</p>
                <p className="text-2xl text-blue-900">{reportData.assignmentsCompleted}/{reportData.totalAssignments}</p>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject-wise Performance */}
          <div className="space-y-4">
            <h2 className="text-xl text-blue-900">{t.subjectWisePerformance}</h2>
            
            <div className="space-y-3">
              {reportData.subjects.map((subject, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-blue-900">{subject.name}</h3>
                        <p className="text-sm text-blue-600">{subject.remarks}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getTrendIcon(subject.trend)}
                      <Badge className={getGradeColor(subject.grade)} variant="secondary">
                        {subject.grade}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={subject.score} className="w-full" />
                  <p className="text-sm text-blue-600 mt-1">{subject.score}%</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Teacher's Comments */}
          <div className="space-y-4">
            <h2 className="text-xl text-blue-900">{t.teacherComments}</h2>
            
            <div className="space-y-3">
              {reportData.teacherComments.map((comment, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-blue-900">{comment.teacher}</h4>
                        <Badge variant="outline" className="text-xs">{comment.subject}</Badge>
                      </div>
                      <p className="text-sm text-blue-700 mb-2">{comment.comment}</p>
                      <p className="text-xs text-blue-500">{comment.date}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Strengths and Areas for Improvement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg text-blue-900 mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-green-600" />
              {t.strengths}
            </h3>
            <ul className="space-y-2">
              {reportData.strengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <span className="text-sm text-blue-700">{strength}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg text-blue-900 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-600" />
              {t.areasForImprovement}
            </h3>
            <ul className="space-y-2">
              {reportData.areasForImprovement.map((area, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                  <span className="text-sm text-blue-700">{area}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Weekly Progress and Next Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg text-blue-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              {t.weeklyProgress}
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-600">{t.thisWeek}</span>
                <span className="text-blue-900">{reportData.studyHoursThisWeek} hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-600">{t.lastWeek}</span>
                <span className="text-blue-900">{reportData.studyHoursLastWeek} hours</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-blue-600">{t.improvementTrend}</span>
                <Badge className="bg-green-100 text-green-700">
                  {t.positive} (+{reportData.studyHoursThisWeek - reportData.studyHoursLastWeek}h)
                </Badge>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg text-blue-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              {t.nextMilestones}
            </h3>
            <ul className="space-y-2">
              {reportData.nextGoals.map((goal, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-sm text-blue-700">{goal}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Parent-Teacher Meeting Info */}
        <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg text-green-900 mb-1">{t.parentMeeting}</h3>
              <p className="text-green-700">
                {t.scheduledFor}: {language === 'english' ? 'February 15, 2024 at 4:00 PM' : 
                                  language === 'punjabi' ? '15 ਫਰਵਰੀ, 2024 ਸ਼ਾਮ 4:00 ਵਜੇ' : 
                                  '15 फरवरी, 2024 शाम 4:00 बजे'}
              </p>
            </div>
            <Button className="bg-green-600 hover:bg-green-700">
              {language === 'english' ? 'Join Meeting' : 
               language === 'punjabi' ? 'ਮੀਟਿੰਗ ਜੁਆਇਨ ਕਰੋ' : 
               'मीटिंग जॉइन करें'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}