import { createContext, useState } from "react";

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  return (
    <QuizContext.Provider
      value={{
        score,
        setScore,
        currentQuestion,
        setCurrentQuestion,
        answers,
        setAnswers,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
