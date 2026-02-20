import React, { useState } from "react";
import { motion } from "motion/react";
import { Calculator } from "./Calculator";
import { ExamState } from "../hooks/useCBTLogic";
import { Clock, Calculator as CalculatorIcon, Flag, ChevronLeft, ChevronRight, Menu } from "lucide-react";

interface ExamInterfaceProps {
  state: ExamState;
  onSelectOption: (questionId: string, option: string) => void;
  onLockQuestion: (questionId: string) => void;
  onToggleFlag: (questionId: string) => void;
  onChangeSubject: (index: number) => void;
  onChangeQuestion: (index: number) => void;
  onSubmit: () => void;
}

export const ExamInterface: React.FC<ExamInterfaceProps> = ({
  state,
  onSelectOption,
  onLockQuestion,
  onToggleFlag,
  onChangeSubject,
  onChangeQuestion,
  onSubmit,
}) => {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProcessingNext, setIsProcessingNext] = useState(false);

  const currentSubject = state.selectedSubjects[state.currentSubjectIndex];
  const questions = state.questionsBySubject[currentSubject] || [];
  const currentQuestion = questions[state.currentQuestionIndex];

  if (!currentQuestion) {
    return <div className="flex items-center justify-center h-screen">Loading Question...</div>;
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const isAnswered = (qId: string) => !!state.answers[qId];
  const isFlagged = (qId: string) => !!state.flaggedQuestions[qId];
  const isLocked = (qId: string) => !!state.lockedQuestions?.[qId];

  const handleNext = () => {
    if (isProcessingNext) return;

    const hasAnswer = isAnswered(currentQuestion.id);
    const locked = isLocked(currentQuestion.id);

    // If answered but not yet locked, lock it and show feedback first
    if (hasAnswer && !locked) {
      onLockQuestion(currentQuestion.id);
      setIsProcessingNext(true);
      
      // Delay moving to next question to allow user to see feedback
      setTimeout(() => {
        onChangeQuestion(Math.min(questions.length - 1, state.currentQuestionIndex + 1));
        setIsProcessingNext(false);
      }, 1500);
    } else {
      // If already locked or skipped, move immediately
      onChangeQuestion(Math.min(questions.length - 1, state.currentQuestionIndex + 1));
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-100 font-sans text-slate-900 overflow-hidden">
      {/* Header */}
      <header className="bg-blue-900 text-white shadow-md z-20">
        <div className="flex items-center justify-between px-4 py-2 md:px-6 md:py-3">
          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <h1 className="text-lg font-bold tracking-tight">JAMB CBT</h1>
              <p className="text-xs text-blue-200">Joint Admissions and Matriculation Board</p>
            </div>
            <button
              className="md:hidden p-2 hover:bg-blue-800 rounded-lg"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu size={24} />
            </button>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center bg-blue-800 px-4 py-2 rounded-lg border border-blue-700 shadow-inner">
              <Clock size={20} className="mr-2 text-yellow-400" />
              <span className={`font-mono text-xl font-bold ${state.timeLeft < 300 ? "text-red-400 animate-pulse" : "text-white"}`}>
                {formatTime(state.timeLeft)}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                <img src="https://picsum.photos/seed/candidate/200" alt="Candidate" className="w-full h-full object-cover" />
              </div>
              <div className="text-sm">
                <p className="font-semibold">John Doe</p>
                <p className="text-blue-300 text-xs">Reg: 2024987654AB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Subject Tabs */}
        <div className="flex overflow-x-auto bg-blue-800 px-4 md:px-6 scrollbar-hide">
          {state.selectedSubjects.map((subject, index) => (
            <button
              key={subject}
              onClick={() => onChangeSubject(index)}
              className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
                state.currentSubjectIndex === index
                  ? "text-white bg-blue-900 border-t-2 border-x-2 border-blue-700 rounded-t-lg -mb-px z-10"
                  : "text-blue-300 hover:text-white hover:bg-blue-700/50"
              }`}
            >
              {subject}
            </button>
          ))}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar (Question Grid) */}
        <aside
          className={`absolute md:relative z-10 w-64 bg-white border-r border-slate-200 h-full flex flex-col transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-semibold text-slate-700 mb-2">Question Navigator</h3>
            <div className="flex space-x-2 text-xs">
              <div className="flex items-center"><span className="w-3 h-3 bg-green-500 rounded-full mr-1"></span> Ans</div>
              <div className="flex items-center"><span className="w-3 h-3 bg-slate-200 rounded-full mr-1"></span> Unans</div>
              <div className="flex items-center"><span className="w-3 h-3 bg-red-100 border border-red-400 rounded-full mr-1"></span> Flag</div>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => {
                    onChangeQuestion(idx);
                    setIsSidebarOpen(false); // Close sidebar on mobile selection
                  }}
                  className={`
                    h-10 w-full rounded-lg text-sm font-medium transition-all border
                    ${
                      state.currentQuestionIndex === idx
                        ? "ring-2 ring-blue-500 ring-offset-1 z-10"
                        : ""
                    }
                    ${
                      isFlagged(q.id)
                        ? "bg-red-50 border-red-300 text-red-700"
                        : isAnswered(q.id)
                        ? "bg-green-500 border-green-600 text-white shadow-sm"
                        : "bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200"
                    }
                  `}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
          
          <div className="p-4 border-t border-slate-200 bg-slate-50">
             <button
              onClick={() => setIsCalculatorOpen(true)}
              className="w-full flex items-center justify-center space-x-2 bg-slate-800 text-white py-2 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <CalculatorIcon size={18} />
              <span>Calculator</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden bg-slate-50 relative w-full">
          {/* Question Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-4xl mx-auto w-full">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Question {state.currentQuestionIndex + 1} of {questions.length}
                </span>
                <button
                  onClick={() => onToggleFlag(currentQuestion.id)}
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                    isFlagged(currentQuestion.id) ? "text-red-600" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Flag size={16} fill={isFlagged(currentQuestion.id) ? "currentColor" : "none"} />
                  <span>{isFlagged(currentQuestion.id) ? "Flagged" : "Flag Question"}</span>
                </button>
              </div>

              <div className="prose prose-slate max-w-none mb-8">
                <p className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed">
                  {currentQuestion.question}
                </p>
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const optionLabel = String.fromCharCode(65 + idx); // A, B, C, D
                  const isSelected = state.answers[currentQuestion.id] === option;
                  const locked = isLocked(currentQuestion.id);
                  const isCorrect = option === currentQuestion.correctAnswer;
                  
                  let containerClass = "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50";
                  let labelClass = "bg-slate-100 text-slate-500 group-hover:bg-blue-200 group-hover:text-blue-700";
                  let textClass = "text-slate-700";

                  if (locked) {
                    if (isSelected && isCorrect) {
                      containerClass = "border-green-500 bg-green-50";
                      labelClass = "bg-green-500 text-white";
                      textClass = "text-green-900 font-medium";
                    } else if (isSelected && !isCorrect) {
                      containerClass = "border-red-500 bg-red-50";
                      labelClass = "bg-red-500 text-white";
                      textClass = "text-red-900 font-medium";
                    } else if (!isSelected && isCorrect) {
                       containerClass = "border-green-500 bg-green-50 ring-2 ring-green-200";
                       labelClass = "bg-green-500 text-white";
                       textClass = "text-green-900 font-medium";
                    } else {
                       containerClass = "border-slate-100 bg-slate-50 opacity-60";
                    }
                  } else if (isSelected) {
                    containerClass = "border-blue-500 bg-blue-50 shadow-md";
                    labelClass = "bg-blue-500 text-white";
                    textClass = "text-blue-900 font-medium";
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => !locked && onSelectOption(currentQuestion.id, option)}
                      disabled={locked}
                      className={`w-full flex items-center p-4 rounded-xl border-2 transition-all group text-left ${containerClass}`}
                    >
                      <span
                        className={`
                          w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold mr-4 transition-colors
                          ${labelClass}
                        `}
                      >
                        {optionLabel}
                      </span>
                      <span className={`text-lg ${textClass}`}>
                        {option}
                      </span>
                      {locked && isSelected && isCorrect && (
                        <span className="ml-auto text-green-600 font-bold text-sm">CORRECT</span>
                      )}
                      {locked && isSelected && !isCorrect && (
                        <span className="ml-auto text-red-600 font-bold text-sm">WRONG</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {isLocked(currentQuestion.id) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl"
                >
                  <h4 className="font-semibold text-blue-900 mb-1">Explanation:</h4>
                  <p className="text-blue-800">{currentQuestion.explanation}</p>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Footer Navigation */}
          <div className="bg-white border-t border-slate-200 p-4 shadow-lg z-20">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
              <button
                onClick={() => onChangeQuestion(Math.max(0, state.currentQuestionIndex - 1))}
                disabled={state.currentQuestionIndex === 0 || isProcessingNext}
                className="flex items-center px-4 py-2 text-slate-600 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                <ChevronLeft size={20} className="mr-1" />
                Previous
              </button>

              <div className="flex gap-2">
                 <button
                  onClick={() => onChangeQuestion(Math.min(questions.length - 1, state.currentQuestionIndex + 1))}
                  disabled={state.currentQuestionIndex === questions.length - 1 || isProcessingNext}
                  className="px-4 py-2 text-slate-600 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors border border-slate-300 rounded-lg hover:bg-slate-50 hidden md:block"
                >
                  Skip
                </button>
                <button
                  onClick={onSubmit}
                  disabled={isProcessingNext}
                  className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                >
                  Submit
                </button>
              </div>

              <button
                onClick={handleNext}
                disabled={state.currentQuestionIndex === questions.length - 1 && isLocked(currentQuestion.id)}
                className={`flex items-center px-4 py-2 text-white disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors rounded-lg shadow-sm ${
                  isProcessingNext ? "bg-blue-400 cursor-wait" : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {isProcessingNext ? "Checking..." : "Next"}
                {!isProcessingNext && <ChevronRight size={20} className="ml-1" />}
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Calculator Modal */}
      <Calculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
    </div>
  );
};
