import { useState, useEffect, useCallback } from "react";
import { Question, QuestionBank, shuffleQuestions, getQuestionsBySubject } from "../data/QuestionBank";

export interface ExamState {
  status: "setup" | "active" | "completed";
  selectedSubjects: string[];
  currentSubjectIndex: number;
  currentQuestionIndex: number;
  timeLeft: number; // in seconds
  answers: Record<string, string>; // questionId -> selectedOption
  flaggedQuestions: Record<string, boolean>; // questionId -> isFlagged
  lockedQuestions: Record<string, boolean>; // questionId -> isLocked
  questionsBySubject: Record<string, Question[]>;
}

const INITIAL_TIME = 120 * 60; // 120 minutes in seconds

export const useCBTLogic = () => {
  const [state, setState] = useState<ExamState>({
    status: "setup",
    selectedSubjects: [],
    currentSubjectIndex: 0,
    currentQuestionIndex: 0,
    timeLeft: INITIAL_TIME,
    answers: {},
    flaggedQuestions: {},
    lockedQuestions: {},
    questionsBySubject: {},
  });

  // Timer Logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (state.status === "active" && state.timeLeft > 0) {
      timer = setInterval(() => {
        setState((prev) => {
          if (prev.timeLeft <= 1) {
            return { ...prev, status: "completed", timeLeft: 0 };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [state.status, state.timeLeft]);

  const startExam = (subjects: string[]) => {
    // Ensure "Use of English" is always first or present
    const finalSubjects = subjects.includes("Use of English")
      ? subjects
      : ["Use of English", ...subjects.slice(0, 3)];

    // Prepare questions
    const questionsMap: Record<string, Question[]> = {};
    finalSubjects.forEach((sub) => {
      const qs = getQuestionsBySubject(QuestionBank, sub);
      // Shuffle questions for this session
      questionsMap[sub] = shuffleQuestions(qs);
    });

    setState({
      status: "active",
      selectedSubjects: finalSubjects,
      currentSubjectIndex: 0,
      currentQuestionIndex: 0,
      timeLeft: INITIAL_TIME,
      answers: {},
      flaggedQuestions: {},
      lockedQuestions: {},
      questionsBySubject: questionsMap,
    });
  };

  const selectOption = (questionId: string, option: string) => {
    setState((prev) => {
      // Prevent changing answer if locked
      if (prev.lockedQuestions[questionId]) return prev;
      return {
        ...prev,
        answers: { ...prev.answers, [questionId]: option },
      };
    });
  };

  const lockQuestion = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      lockedQuestions: { ...prev.lockedQuestions, [questionId]: true },
    }));
  };

  const toggleFlag = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      flaggedQuestions: {
        ...prev.flaggedQuestions,
        [questionId]: !prev.flaggedQuestions[questionId],
      },
    }));
  };

  const changeSubject = (index: number) => {
    setState((prev) => ({
      ...prev,
      currentSubjectIndex: index,
      currentQuestionIndex: 0, // Reset to first question of new subject
    }));
  };

  const changeQuestion = (index: number) => {
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: index,
    }));
  };

  const submitExam = () => {
    setState((prev) => ({ ...prev, status: "completed" }));
  };

  const calculateScore = () => {
    let totalScore = 0;
    const breakdown: Record<string, { score: number; total: number }> = {};

    state.selectedSubjects.forEach((sub) => {
      const questions = state.questionsBySubject[sub] || [];
      let subjectScore = 0;
      questions.forEach((q) => {
        if (state.answers[q.id] === q.correctAnswer) {
          subjectScore++;
        }
      });
      
      // JAMB Scoring Logic (approximate):
      // English is over 60, others over 40. Total 180 questions.
      // Final score is over 400.
      // Usually: (Total Correct / Total Questions) * 400
      // Or subject specific weighting. We'll use simple sum for now, then scale.
      
      breakdown[sub] = { score: subjectScore, total: questions.length };
      totalScore += subjectScore;
    });

    // Scale to 400
    // Total possible questions = 60 + 40 + 40 + 40 = 180
    const finalScore = Math.round((totalScore / 180) * 400);

    return { finalScore, breakdown };
  };

  return {
    state,
    startExam,
    selectOption,
    lockQuestion,
    toggleFlag,
    changeSubject,
    changeQuestion,
    submitExam,
    calculateScore,
  };
};
