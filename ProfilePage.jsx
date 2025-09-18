import { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

const ProfilePage = () => {
  const { score, currentQuestion } = useContext(QuizContext);
  return (
    <div className="profile">
      <h2>Profile Summary</h2>
      <p>Total Questions Attempted: {currentQuestion}</p>
      <p>Total Score: {score}</p>
    </div>
  );
};

export default ProfilePage;
