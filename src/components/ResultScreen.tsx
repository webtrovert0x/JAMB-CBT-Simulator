import React from "react";
import { motion } from "motion/react";

interface ResultScreenProps {
  score: number;
  breakdown: Record<string, { score: number; total: number }>;
  onRestart: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ score, breakdown, onRestart }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full border border-slate-200"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Examination Result</h1>
          <p className="text-slate-500">Here is a summary of your performance.</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 mb-8 text-center border border-blue-100">
          <p className="text-sm font-medium text-blue-600 uppercase tracking-wider mb-1">Total Score</p>
          <div className="text-5xl font-bold text-blue-900">{score} <span className="text-2xl text-blue-400">/ 400</span></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {Object.entries(breakdown).map(([subject, data]) => {
            const subjectData = data as { score: number; total: number };
            return (
            <div key={subject} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h3 className="font-semibold text-slate-800 mb-2">{subject}</h3>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">Correct Answers</span>
                <span className="font-bold text-slate-900">{subjectData.score} / {subjectData.total}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${(subjectData.score / subjectData.total) * 100}%` }}
                ></div>
              </div>
            </div>
          );
          })}
        </div>

        <button
          onClick={onRestart}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl"
        >
          Take Another Exam
        </button>
      </motion.div>
    </div>
  );
};
