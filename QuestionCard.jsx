import { useState, useEffect } from "react";

const QuestionCard = ({ questionData, onAnswerSubmit }) => {
  const [selected, setSelected] = useState(null);
  const [timer, setTimer] = useState(30);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (timer === 0) {
      handleSubmit(null);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleSubmit = (answer = selected) => {
    if (!answer) answer = null;
    const isCorrect = answer === questionData.answer;
    setFeedback(isCorrect ? "Correct!" : "Incorrect!");
    setTimeout(() => {
      setFeedback("");
      setTimer(30);
      setSelected(null);
      onAnswerSubmit(answer);
    }, 1000);
  };

  return (
    <div className="card">
      <h3>{questionData.question}</h3>
      <div className="options">
        {questionData.options.map((opt) => (
          <button
            key={opt}
            className={selected === opt ? "selected" : ""}
            onClick={() => setSelected(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      <div className="timer">Time left: {timer} sec</div>
      <button onClick={() => handleSubmit()} disabled={!selected}>
        Submit
      </button>
      {feedback && <h4 className={feedback === "Correct!" ? "correct" : "incorrect"}>{feedback}</h4>}
    </div>
  );
};

export default QuestionCard;
