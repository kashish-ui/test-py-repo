import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import QuestionCard from "../components/QuestionCard";
import { questions } from "../data/questions";
import Result from "../components/Result";

const Quiz = () => {
  const { currentQuestion, setCurrentQuestion, score, setScore } = useContext(QuizContext);

  const handleAnswerSubmit = (answer) => {
    if (answer === questions[currentQuestion].answer) setScore(score + 1);
    if (currentQuestion < questions.length - 1) setCurrentQuestion(currentQuestion + 1);
    else setCurrentQuestion(currentQuestion + 1);
  };

  if (currentQuestion >= questions.length) return <Result />;

  return <QuestionCard questionData={questions[currentQuestion]} onAnswerSubmit={handleAnswerSubmit} />;
};

export default Quiz;
