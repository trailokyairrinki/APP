import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { RoleSelection } from "./components/RoleSelection";
import { StudentAuth } from "./components/StudentAuth";
import { TeacherAuth } from "./components/TeacherAuth";
import { NameInput } from "./components/NameInput";
import { ClassSelection } from "./components/ClassSelection";
import { StudentDashboard } from "./components/StudentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ChapterSelection } from "./components/ChapterSelection";
import { ChapterContent } from "./components/ChapterContent";
import { BrowseCourses } from "./components/BrowseCourses";
import { Achievements } from "./components/Achievements";
import { Schedule } from "./components/Schedule";
import { Report } from "./components/Report";
import { LoginManager } from "./components/LoginManager"; 


type Page =
  | "landing"
  | "role-selection"
  | "student-auth"
  | "teacher-auth"
  | "name-input"
  | "class-selection"
  | "student-dashboard"
  | "teacher-dashboard"
  | "chapter-selection"
  | "chapter-content"
  | "browse-courses"
  | "achievements"
  | "schedule"
  | "report";

export default function App() {
  const [currentPage, setCurrentPage] =
    useState<Page>("landing");
  const [selectedClass, setSelectedClass] =
    useState<string>("");
  const [studentName, setStudentName] = useState<string>("");
  const [language, setLanguage] = useState<
    "english" | "punjabi" | "hindi"
  >("english");
  const [selectedSubject, setSelectedSubject] = useState<{
    name: string;
    namePunjabi: string;
    nameHindi: string;
    chapters: number;
    progress: number;
    color: string;
  } | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<
    number | null
  >(null);

  const handleLoginClick = () => {
    setCurrentPage("role-selection");
  };

  const handleBack = () => {
    setCurrentPage("landing");
  };

  const handleRoleSelectionBack = () => {
    setCurrentPage("landing");
  };

  const handleStudentLogin = () => {
    setCurrentPage("student-auth");
  };

  const handleNameSubmit = (name: string) => {
    setStudentName(name);
    setCurrentPage("class-selection");
  };

  const handleStudentAuthBack = () => {
    setCurrentPage("role-selection");
  };

  const handleStudentAuthLogin = () => {
    setCurrentPage("name-input");
  };

  const handleTeacherAuthBack = () => {
    setCurrentPage("role-selection");
  };

  const handleTeacherAuthLogin = () => {
    setCurrentPage("teacher-dashboard");
  };

  const handleNameInputBack = () => {
    setCurrentPage("student-auth");
  };

  const handleClassSelect = (classLevel: string) => {
    setSelectedClass(classLevel);
    setCurrentPage("student-dashboard");
  };

  const handleClassSelectionBack = () => {
    setCurrentPage("name-input");
  };

  const handleLanguageChange = (
    lang: "english" | "punjabi" | "hindi",
  ) => {
    setLanguage(lang);
  };

  const handleTeacherLogin = () => {
    setCurrentPage("teacher-auth");
  };

  const handleStudentDashboardBack = () => {
    setCurrentPage("class-selection");
  };

  const handleTeacherDashboardBack = () => {
    setCurrentPage("teacher-auth");
  };

  const handleSubjectSelect = (subject: {
    name: string;
    namePunjabi: string;
    nameHindi: string;
    chapters: number;
    progress: number;
    color: string;
  }) => {
    setSelectedSubject(subject);
    setCurrentPage("chapter-selection");
  };

  const handleChapterSelectionBack = () => {
    setCurrentPage("student-dashboard");
  };

  const handleChapterSelect = (chapterNumber: number) => {
    setSelectedChapter(chapterNumber);
    setCurrentPage("chapter-content");
  };

  const handleBrowseCourses = () => {
    setCurrentPage("browse-courses");
  };

  const handleAchievements = () => {
    setCurrentPage("achievements");
  };

  const handleSchedule = () => {
    setCurrentPage("schedule");
  };

  const handleReport = () => {
    setCurrentPage("report");
  };

  const handleChapterContentBack = () => {
    setCurrentPage("chapter-selection");
  };

  const handleBrowseCoursesBack = () => {
    setCurrentPage("student-dashboard");
  };

  const handleAchievementsBack = () => {
    setCurrentPage("student-dashboard");
  };

  const handleScheduleBack = () => {
    setCurrentPage("student-dashboard");
  };

  const handleReportBack = () => {
    setCurrentPage("student-dashboard");
  };

  switch (currentPage) {
    case "landing":
      return <LandingPage onLoginClick={handleLoginClick} />;

    case "role-selection":
      return (
        <RoleSelection
          onBack={handleRoleSelectionBack}
          onStudentLogin={handleStudentLogin}
          onTeacherLogin={handleTeacherLogin}
        />
      );

    case "student-auth":
      return (
        <StudentAuth
          onBack={handleStudentAuthBack}
          onLogin={handleStudentAuthLogin}
          language={language}
          onLanguageChange={handleLanguageChange}
        />
      );

    case "teacher-auth":
      return (
        <TeacherAuth
          onBack={handleTeacherAuthBack}
          onLogin={handleTeacherAuthLogin}
        />
      );

    case "name-input":
      return (
        <NameInput
          onBack={handleNameInputBack}
          onSubmit={handleNameSubmit}
          language={language}
          onLanguageChange={handleLanguageChange}
        />
      );

    case "class-selection":
      return (
        <ClassSelection
          onBack={handleClassSelectionBack}
          onClassSelect={handleClassSelect}
          language={language}
          studentName={studentName}
        />
      );

    case "student-dashboard":
      return (
        <StudentDashboard
          selectedClass={selectedClass}
          studentName={studentName}
          language={language}
          onBack={handleStudentDashboardBack}
          onSubjectSelect={handleSubjectSelect}
          onBrowseCourses={handleBrowseCourses}
          onAchievements={handleAchievements}
          onSchedule={handleSchedule}
          onReport={handleReport}
        />
      );

    case "teacher-dashboard":
      return (
        <TeacherDashboard onBack={handleTeacherDashboardBack} />
      );

    case "chapter-selection":
      return selectedSubject ? (
        <ChapterSelection
          selectedClass={selectedClass}
          selectedSubject={selectedSubject}
          studentName={studentName}
          language={language}
          onBack={handleChapterSelectionBack}
          onChapterSelect={handleChapterSelect}
        />
      ) : (
        <StudentDashboard
          selectedClass={selectedClass}
          studentName={studentName}
          language={language}
          onBack={handleStudentDashboardBack}
          onSubjectSelect={handleSubjectSelect}
          onBrowseCourses={handleBrowseCourses}
          onAchievements={handleAchievements}
          onSchedule={handleSchedule}
          onReport={handleReport}
        />
      );

    case "chapter-content":
      return selectedSubject && selectedChapter ? (
        <ChapterContent
          selectedClass={selectedClass}
          selectedSubject={selectedSubject}
          selectedChapter={selectedChapter}
          studentName={studentName}
          language={language}
          onBack={handleChapterContentBack}
        />
      ) : (
        <StudentDashboard
          selectedClass={selectedClass}
          studentName={studentName}
          language={language}
          onBack={handleStudentDashboardBack}
          onSubjectSelect={handleSubjectSelect}
          onBrowseCourses={handleBrowseCourses}
          onAchievements={handleAchievements}
          onSchedule={handleSchedule}
          onReport={handleReport}
        />
      );

    case "browse-courses":
      return (
        <BrowseCourses
          selectedClass={selectedClass}
          studentName={studentName}
          language={language}
          onBack={handleBrowseCoursesBack}
        />
      );

    case "achievements":
      return (
        <Achievements
          selectedClass={selectedClass}
          studentName={studentName}
          language={language}
          onBack={handleAchievementsBack}
        />
      );

    case "schedule":
      return (
        <Schedule
          selectedClass={selectedClass}
          studentName={studentName}
          language={language}
          onBack={handleScheduleBack}
        />
      );

    case "report":
      return (
        <Report
          selectedClass={selectedClass}
          studentName={studentName}
          language={language}
          onBack={handleReportBack}
        />
      );

    default:
      return <LandingPage onLoginClick={handleLoginClick} />;
  }
}