import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import { Link } from "react-router-dom";

const Result = () => {
  const { score } = useContext(QuizContext);
  return (
    <div className="result">
      <h2>Your Score: {score} / 10</h2>
      <Link to="/">Go Home</Link>
      <Link to="/profile">Profile</Link>
    </div>
  );
};

export default Result;
