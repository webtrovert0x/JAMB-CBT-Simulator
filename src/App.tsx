import React from "react";
import { SetupScreen } from "./components/SetupScreen";
import { ExamInterface } from "./components/ExamInterface";
import { ResultScreen } from "./components/ResultScreen";
import { useCBTLogic } from "./hooks/useCBTLogic";

export default function App() {
  const {
    state,
    startExam,
    selectOption,
    lockQuestion,
    toggleFlag,
    changeSubject,
    changeQuestion,
    submitExam,
    calculateScore,
  } = useCBTLogic();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {state.status === "setup" && <SetupScreen onStart={startExam} />}
      
      {state.status === "active" && (
        <ExamInterface
          state={state}
          onSelectOption={selectOption}
          onLockQuestion={lockQuestion}
          onToggleFlag={toggleFlag}
          onChangeSubject={changeSubject}
          onChangeQuestion={changeQuestion}
          onSubmit={submitExam}
        />
      )}

      {state.status === "completed" && (
        <ResultScreen
          score={calculateScore().finalScore}
          breakdown={calculateScore().breakdown}
          onRestart={() => window.location.reload()}
        />
      )}
    </div>
  );
}
