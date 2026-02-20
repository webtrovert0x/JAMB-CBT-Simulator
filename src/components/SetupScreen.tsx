import React, { useState } from "react";
import { motion } from "motion/react";

interface SetupScreenProps {
  onStart: (subjects: string[]) => void;
}

const AVAILABLE_SUBJECTS = [
  "Mathematics",
  "Biology",
  "Chemistry",
  "Physics",
  "Government",
  "Economics",
  "Literature",
];

export const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [error, setError] = useState("");

  const handleSubjectToggle = (subject: string) => {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(selectedSubjects.filter((s) => s !== subject));
    } else {
      if (selectedSubjects.length < 3) {
        setSelectedSubjects([...selectedSubjects, subject]);
      } else {
        setError("You can only select 3 additional subjects.");
      }
    }
  };

  const handleStart = () => {
    if (selectedSubjects.length !== 3) {
      setError("Please select exactly 3 subjects in addition to English.");
      return;
    }
    onStart(["Use of English", ...selectedSubjects]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full border border-slate-200"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">JAMB CBT Simulator</h1>
          <p className="text-slate-500">Select your subjects to begin the exam.</p>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100 mb-4">
            <span className="font-medium text-blue-900">Use of English</span>
            <span className="text-xs font-semibold bg-blue-200 text-blue-800 px-2 py-1 rounded-full">Compulsory</span>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700 mb-2">Select 3 other subjects:</p>
            {AVAILABLE_SUBJECTS.map((subject) => (
              <button
                key={subject}
                onClick={() => handleSubjectToggle(subject)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                  selectedSubjects.includes(subject)
                    ? "bg-blue-600 border-blue-600 text-white shadow-md"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{subject}</span>
                {selectedSubjects.includes(subject) && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="text-red-600 text-sm mb-4 bg-red-50 p-3 rounded-lg border border-red-100"
          >
            {error}
          </motion.div>
        )}

        <button
          onClick={handleStart}
          disabled={selectedSubjects.length !== 3}
          className={`w-full py-3 rounded-xl font-semibold text-lg transition-all ${
            selectedSubjects.length === 3
              ? "bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          Start Examination
        </button>
      </motion.div>
    </div>
  );
};
