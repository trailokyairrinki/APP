import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ArrowLeft, Calendar, Clock, Plus, Edit3, Trash2, BookOpen, User, Users } from "lucide-react";

interface ScheduleProps {
  selectedClass: string;
  studentName: string;
  language: 'english' | 'punjabi' | 'hindi';
  onBack: () => void;
}

const translations = {
  english: {
    back: "Back",
    schedule: "Schedule",
    myLearningSchedule: "My Learning Schedule",
    createSchedule: "Create New Schedule",
    teacherSchedule: "Teacher's Schedule",
    mySchedule: "My Schedule",
    todaySchedule: "Today's Schedule",
    weeklySchedule: "Weekly Schedule",
    addActivity: "Add Activity",
    editSchedule: "Edit Schedule",
    subject: "Subject",
    time: "Time",
    duration: "Duration",
    status: "Status",
    pending: "Pending",
    completed: "Completed",
    inProgress: "In Progress",
    minutes: "minutes",
    hour: "hour",
    hours: "hours",
    monday: "Monday",
    tuesday: "Tuesday", 
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    saturday: "Saturday",
    sunday: "Sunday",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    noScheduleYet: "No schedule created yet",
    createYourFirst: "Create your first learning schedule",
    createdBy: "Created by",
    you: "You",
    teacher: "Teacher",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    activityTitle: "Activity Title",
    selectTime: "Select Time",
    selectSubject: "Select Subject",
    notes: "Notes"
  },
  punjabi: {
    back: "ਵਾਪਸ",
    schedule: "ਸਮਾਂ-ਸਾਰਣੀ",
    myLearningSchedule: "ਮੇਰੀ ਸਿੱਖਣ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ",
    createSchedule: "ਨਵੀਂ ਸਮਾਂ-ਸਾਰਣੀ ਬਣਾਓ",
    teacherSchedule: "ਅਧਿਆਪਕ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ",
    mySchedule: "ਮੇਰੀ ਸਮਾਂ-ਸਾਰਣੀ",
    todaySchedule: "ਅੱਜ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ",
    weeklySchedule: "ਸਾਪਤਾਹਿਕ ਸਮਾਂ-ਸਾਰਣੀ",
    addActivity: "ਗਤੀਵਿਧੀ ਸ਼ਾਮਲ ਕਰੋ",
    editSchedule: "ਸਮਾਂ-ਸਾਰਣੀ ਦਾ ਸੰਪਾਦਨ ਕਰੋ",
    subject: "ਵਿਸ਼ਾ",
    time: "ਸਮਾਂ",
    duration: "ਮਿਆਦ",
    status: "ਸਥਿਤੀ",
    pending: "ਬਕਾਇਆ",
    completed: "ਮੁਕੰਮਲ",
    inProgress: "ਜਾਰੀ ਹੈ",
    minutes: "ਮਿੰਟ",
    hour: "ਘੰਟਾ",
    hours: "ਘੰਟੇ",
    monday: "ਸੋਮਵਾਰ",
    tuesday: "ਮੰਗਲਵਾਰ",
    wednesday: "ਬੁੱਧਵਾਰ",
    thursday: "ਵੀਰਵਾਰ",
    friday: "ਸ਼ੁੱਕਰਵਾਰ",
    saturday: "ਸ਼ਨੀਵਾਰ",
    sunday: "ਐਤਵਾਰ",
    morning: "ਸਵੇਰ",
    afternoon: "ਦੁਪਹਿਰ",
    evening: "ਸ਼ਾਮ",
    noScheduleYet: "ਅਜੇ ਕੋਈ ਸਮਾਂ-ਸਾਰਣੀ ਨਹੀਂ ਬਣਾਈ",
    createYourFirst: "ਆਪਣੀ ਪਹਿਲੀ ਸਿੱਖਣ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਬਣਾਓ",
    createdBy: "ਦੁਆਰਾ ਬਣਾਈ ਗਈ",
    you: "ਤੁਸੀਂ",
    teacher: "ਅਧਿਆਪਕ",
    save: "ਸੁਰੱਖਿਅਤ ਕਰੋ",
    cancel: "ਰੱਦ ਕਰੋ",
    delete: "ਮਿਟਾਓ",
    edit: "ਸੰਪਾਦਨ",
    activityTitle: "ਗਤੀਵਿਧੀ ਸਿਰਲੇਖ",
    selectTime: "ਸਮਾਂ ਚੁਣੋ",
    selectSubject: "ਵਿਸ਼ਾ ਚੁਣੋ",
    notes: "ਨੋਟਸ"
  },
  hindi: {
    back: "वापस",
    schedule: "समय-सारणी",
    myLearningSchedule: "मेरी शिक्षण समय-सारणी",
    createSchedule: "नई समय-सारणी बनाएं",
    teacherSchedule: "शिक्षक की समय-सारणी",
    mySchedule: "मेरी समय-सारणी",
    todaySchedule: "आज की समय-सारणी",
    weeklySchedule: "साप्ताहिक समय-सारणी",
    addActivity: "गतिविधि जोड़ें",
    editSchedule: "समय-सारणी संपादित करें",
    subject: "विषय",
    time: "समय",
    duration: "अवधि",
    status: "स्थिति",
    pending: "बकाया",
    completed: "पूर्ण",
    inProgress: "प्रगति में",
    minutes: "मिनट",
    hour: "घंटा",
    hours: "घंटे",
    monday: "सोमवार",
    tuesday: "मंगलवार",
    wednesday: "बुधवार", 
    thursday: "गुरुवार",
    friday: "शुक्रवार",
    saturday: "शनिवार",
    sunday: "रविवार",
    morning: "सुबह",
    afternoon: "दोपहर",
    evening: "शाम",
    noScheduleYet: "अभी तक कोई समय-सारणी नहीं बनाई",
    createYourFirst: "अपनी पहली शिक्षण समय-सारणी बनाएं",
    createdBy: "���्वारा बनाई गई",
    you: "आप",
    teacher: "शिक्षक",
    save: "सहेजें",
    cancel: "रद्द करें",
    delete: "हटाएं",
    edit: "संपादित करें",
    activityTitle: "गतिविधि शीर्षक",
    selectTime: "समय चुनें",
    selectSubject: "विषय चुनें",
    notes: "टिप्पणी"
  }
};

// Mock schedule data
const mockScheduleData = [
  {
    id: 1,
    title: "Mathematics - Algebra",
    subject: "Mathematics", 
    time: "09:00",
    duration: 60,
    status: "completed",
    createdBy: "teacher",
    day: "monday",
    notes: "Focus on quadratic equations"
  },
  {
    id: 2,
    title: "Physics - Motion", 
    subject: "Physics",
    time: "11:00",
    duration: 45,
    status: "inProgress", 
    createdBy: "you",
    day: "monday",
    notes: "Chapter 2 exercises"
  },
  {
    id: 3,
    title: "English - Grammar",
    subject: "English",
    time: "14:00", 
    duration: 30,
    status: "pending",
    createdBy: "teacher",
    day: "monday",
    notes: "Tenses practice"
  },
  {
    id: 4,
    title: "Chemistry Lab",
    subject: "Chemistry",
    time: "10:00",
    duration: 90,
    status: "pending",
    createdBy: "teacher", 
    day: "tuesday",
    notes: "Organic compounds"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-700';
    case 'inProgress':
      return 'bg-blue-100 text-blue-700';
    case 'pending':
      return 'bg-yellow-100 text-yellow-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

const subjects = [
  "Mathematics", "Physics", "Chemistry", "Biology", "English", "Hindi", "History", "Geography"
];

export function Schedule({ selectedClass, studentName, language, onBack }: ScheduleProps) {
  const [view, setView] = useState<'today' | 'weekly' | 'create'>('today');
  const [scheduleItems, setScheduleItems] = useState(mockScheduleData);
  const [newActivity, setNewActivity] = useState({
    title: '',
    subject: '',
    time: '',
    duration: 60,
    notes: ''
  });

  const t = translations[language];
  
  const todayItems = scheduleItems.filter(item => item.day === 'monday'); // Mock today as Monday
  const weeklyItems = scheduleItems;

  const handleSaveActivity = () => {
    if (newActivity.title && newActivity.subject && newActivity.time) {
      const newItem = {
        id: scheduleItems.length + 1,
        title: newActivity.title,
        subject: newActivity.subject,
        time: newActivity.time,
        duration: newActivity.duration,
        status: 'pending' as const,
        createdBy: 'you' as const,
        day: 'monday' as const, // Default to today
        notes: newActivity.notes
      };
      
      setScheduleItems([...scheduleItems, newItem]);
      setNewActivity({ title: '', subject: '', time: '', duration: 60, notes: '' });
      setView('today');
    }
  };

  const handleDeleteActivity = (id: number) => {
    setScheduleItems(scheduleItems.filter(item => item.id !== id));
  };

  const toggleStatus = (id: number) => {
    setScheduleItems(scheduleItems.map(item => {
      if (item.id === id) {
        const statusOrder = ['pending', 'inProgress', 'completed'];
        const currentIndex = statusOrder.indexOf(item.status);
        const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
        return { ...item, status: nextStatus as 'pending' | 'inProgress' | 'completed' };
      }
      return item;
    }));
  };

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
            <h1 className="text-lg text-blue-900">{t.schedule}</h1>
          </div>
          
          <div className="w-16" />
        </div>

        {/* Header Card */}
        <Card className="p-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl">{t.myLearningSchedule}</h1>
              <p className="text-green-100">
                {language === 'english' ? 'Plan your study time effectively' : 
                 language === 'punjabi' ? 'ਆਪਣੇ ਅਧਿਐਨ ਸਮੇਂ ਦੀ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਯੋਜਨਾ ਬਣਾਓ' : 
                 'अपने अध्ययन समय की प्रभावी योजना बनाएं'}
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-500 rounded-lg p-4">
                <Calendar className="w-8 h-8 mx-auto mb-1" />
                <p className="text-sm">{todayItems.length} {language === 'english' ? 'activities' : language === 'punjabi' ? 'ਗਤੀਵਿਧੀਆਂ' : 'गतिविधियां'}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Navigation Tabs */}
        <div className="flex gap-2 flex-wrap">
          <Button 
            variant={view === 'today' ? 'default' : 'outline'}
            onClick={() => setView('today')}
            className="flex-1 sm:flex-none"
          >
            <Calendar className="w-4 h-4 mr-2" />
            {t.todaySchedule}
          </Button>
          <Button 
            variant={view === 'weekly' ? 'default' : 'outline'}
            onClick={() => setView('weekly')}
            className="flex-1 sm:flex-none"
          >
            <Clock className="w-4 h-4 mr-2" />
            {t.weeklySchedule}
          </Button>
          <Button 
            variant={view === 'create' ? 'default' : 'outline'}
            onClick={() => setView('create')}
            className="flex-1 sm:flex-none"
          >
            <Plus className="w-4 h-4 mr-2" />
            {t.createSchedule}
          </Button>
        </div>

        {/* Content based on view */}
        {view === 'today' && (
          <div className="space-y-4">
            <h2 className="text-xl text-blue-900">{t.todaySchedule}</h2>
            
            {todayItems.length > 0 ? (
              <div className="space-y-4">
                {todayItems.map((item) => (
                  <Card key={item.id} className="p-4 hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Clock className="w-6 h-6 text-blue-600" />
                          </div>
                          <p className="text-sm text-blue-600 mt-1">{item.time}</p>
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-blue-900 mb-1">{item.title}</h3>
                          <p className="text-sm text-blue-600 mb-2">
                            {item.duration} {t.minutes} • {item.subject}
                          </p>
                          {item.notes && (
                            <p className="text-xs text-blue-500">{item.notes}</p>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className={getStatusColor(item.status)}>
                              {t[item.status as keyof typeof t]}
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-blue-500">
                              {item.createdBy === 'teacher' ? <Users className="w-3 h-3" /> : <User className="w-3 h-3" />}
                              {t.createdBy} {item.createdBy === 'you' ? t.you : t.teacher}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleStatus(item.id)}
                          className="text-xs"
                        >
                          {item.status === 'pending' ? 'Start' : 
                           item.status === 'inProgress' ? 'Complete' : 'Reset'}
                        </Button>
                        {item.createdBy === 'you' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteActivity(item.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-blue-600 mb-2">{t.noScheduleYet}</p>
                <p className="text-sm text-blue-500">{t.createYourFirst}</p>
                <Button 
                  className="mt-4"
                  onClick={() => setView('create')}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {t.createSchedule}
                </Button>
              </Card>
            )}
          </div>
        )}

        {view === 'weekly' && (
          <div className="space-y-4">
            <h2 className="text-xl text-blue-900">{t.weeklySchedule}</h2>
            
            <div className="grid gap-4">
              {['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].map(day => {
                const dayItems = weeklyItems.filter(item => item.day === day);
                return (
                  <Card key={day} className="p-4">
                    <h3 className="text-lg text-blue-900 mb-3">
                      {t[day as keyof typeof t]}
                    </h3>
                    
                    {dayItems.length > 0 ? (
                      <div className="space-y-2">
                        {dayItems.map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-blue-600">{item.time}</span>
                              <span className="text-blue-900">{item.title}</span>
                              <Badge className={getStatusColor(item.status)} variant="secondary">
                                {t[item.status as keyof typeof t]}
                              </Badge>
                            </div>
                            <span className="text-sm text-blue-600">{item.duration} {t.minutes}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-blue-500 text-sm">
                        {language === 'english' ? 'No activities scheduled' : 
                         language === 'punjabi' ? 'ਕੋਈ ਗਤੀਵਿਧੀ ਨਿਯਤ ਨਹੀਂ' : 
                         'कोई गतिविधि निर्धारित नहीं'}
                      </p>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {view === 'create' && (
          <div className="space-y-4">
            <h2 className="text-xl text-blue-900">{t.createSchedule}</h2>
            
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-blue-700 mb-2">{t.activityTitle}</label>
                  <Input 
                    placeholder={language === 'english' ? 'e.g. Mathematics - Chapter 5' : 
                                language === 'punjabi' ? 'ਜਿਵੇਂ ਗਣਿਤ - ਅਧਿਆਇ 5' : 
                                'जैसे गणित - अध्याय 5'}
                    value={newActivity.title}
                    onChange={(e) => setNewActivity({...newActivity, title: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-blue-700 mb-2">{t.selectSubject}</label>
                    <select 
                      className="w-full p-2 border border-gray-300 rounded-lg"
                      value={newActivity.subject}
                      onChange={(e) => setNewActivity({...newActivity, subject: e.target.value})}
                    >
                      <option value="">{t.selectSubject}</option>
                      {subjects.map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-blue-700 mb-2">{t.selectTime}</label>
                    <Input 
                      type="time"
                      value={newActivity.time}
                      onChange={(e) => setNewActivity({...newActivity, time: e.target.value})}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-blue-700 mb-2">
                    {t.duration} ({newActivity.duration} {t.minutes})
                  </label>
                  <input 
                    type="range"
                    min="15"
                    max="120"
                    step="15"
                    value={newActivity.duration}
                    onChange={(e) => setNewActivity({...newActivity, duration: parseInt(e.target.value)})}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-blue-700 mb-2">{t.notes}</label>
                  <Input 
                    placeholder={language === 'english' ? 'Additional notes (optional)' : 
                                language === 'punjabi' ? 'ਵਾਧੂ ਨੋਟਸ (ਵਿਕਲਪਿਕ)' : 
                                'अतिरिक्त टिप्पणी (वैकल्पिक)'}
                    value={newActivity.notes}
                    onChange={(e) => setNewActivity({...newActivity, notes: e.target.value})}
                  />
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSaveActivity} className="flex-1">
                    {t.save}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setView('today')}
                    className="flex-1"
                  >
                    {t.cancel}
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}