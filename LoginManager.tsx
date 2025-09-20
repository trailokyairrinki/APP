import React, { useState } from "react";
import { TeacherAuth } from "./TeacherAuth";
import { StudentAuth } from "./StudentAuth";

interface LoginManagerProps {
  onLoginSuccess: () => void;
}

export const LoginManager: React.FC<LoginManagerProps> = ({ onLoginSuccess }) => {
  const [userType, setUserType] = useState<"teacher" | "student" | null>(null);

  if (userType === "teacher") {
    return (
      <TeacherAuth
        onBack={() => setUserType(null)}
        onLogin={onLoginSuccess}
      />
    );
  }

  if (userType === "student") {
    return (
      <StudentAuth
        onBack={() => setUserType(null)}
        onLogin={onLoginSuccess}
        language="english"
        onLanguageChange={() => {}}
      />
    );
  }

  return (
    <div className="p-10 space-y-4">
      <h1 className="text-2xl font-bold">Welcome to Gyan Setu</h1>
      <button onClick={() => setUserType("teacher")}>Login as Teacher</button>
      <button onClick={() => setUserType("student")}>Login as Student</button>
    </div>
  );
};
