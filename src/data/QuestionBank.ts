export interface Question {
  id: string;
  subject: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const subjects = [
  { name: "Use of English", count: 4 },
  { name: "Mathematics", count: 4 },
  { name: "Biology", count: 4 },
  { name: "Chemistry", count: 4 },
  { name: "Physics", count: 4 },
  { name: "Government", count: 4 },
  { name: "Economics", count: 4 },
  { name: "Literature", count: 4 },
];

// Helper to generate dummy questions
const generateQuestions = (): Question[] => {
  const questions: Question[] = [];
  let idCounter = 1;

  subjects.forEach((sub) => {
    for (let i = 1; i <= sub.count; i++) {
      let q: Question = {
        id: `q-${sub.name}-${i}`,
        subject: sub.name,
        question: `Sample Question ${i} for ${sub.name}: What is the capital of Nigeria?`,
        options: ["Lagos", "Abuja", "Kano", "Port Harcourt"],
        correctAnswer: "Abuja",
        explanation: "Abuja is the capital city of Nigeria.",
      };

      // Add some variety based on subject
      if (sub.name === "Mathematics") {
        q.question = `Solve for x: ${i}x + 5 = 15`;
        q.options = ["2", "5", "10", "1"];
        q.correctAnswer = "2"; // Simplified logic, just a placeholder
        q.explanation = "Subtract 5 from both sides, then divide by the coefficient.";
      } else if (sub.name === "Use of English") {
        if (i <= 10) {
          q.question = `Choose the option nearest in meaning to the underlined word: The man was *impeccable* in his dress.`;
          q.options = ["Faultless", "Dirty", "Casual", "Expensive"];
          q.correctAnswer = "Faultless";
        } else {
          q.question = `Choose the option opposite in meaning to the underlined word: The project was *terminated*.`;
          q.options = ["Commenced", "Ended", "Destroyed", "Finished"];
          q.correctAnswer = "Commenced";
        }
      }

      questions.push(q);
    }
  });

  return questions;
};

export const QuestionBank: Question[] = generateQuestions();

export const shuffleQuestions = (questions: Question[]): Question[] => {
  // Fisher-Yates shuffle
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const getQuestionsBySubject = (allQuestions: Question[], subject: string) => {
  return allQuestions.filter((q) => q.subject === subject);
};
