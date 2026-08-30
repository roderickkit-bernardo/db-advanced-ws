import { useState } from "react";

const buttonStyle = {
  margin: "2px",
  padding: "5px",
};

export default function MultipleChoice(props) {
  const questions = props.questions;

  if (typeof questions == "undefined" || questions.length == 0) {
    return <p>Test data is empty.</p>;
  }

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleSubmit = () => {
    if (selected === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
    setSubmitted(true);
  };

  const handleNext = () => {
    setSubmitted(false);
    setSelected(null);
    setCurrentQuestionIndex((prev) => prev + 1);
  };

  return (
    <div>
      <p>
        <b>
          {currentQuestionIndex === questions.length - 1 && submitted
            ? "🎉 Module Review Complete Final Score: "
            : "Score: "}
        </b>
        : {score} / {questions.length} [
        {((score / questions.length) * 100).toFixed(2)} %]
      </p>
      <p>
        <b>
          Question {currentQuestionIndex + 1} of {questions.length}
        </b>
        : {currentQuestion.text}{" "}
        {!submitted ? null : selected === currentQuestion.correctAnswer ? (
          <span style={{ color: "green" }}>✅ Correct!</span>
        ) : (
          <span style={{ color: "red" }}>
            ❌ Incorrect. The correct answer is{" "}
            <b>{currentQuestion.correctAnswer}</b>.
          </span>
        )}
      </p>

      {currentQuestion.options.map((option, index) => (
        <p key={index}>
          <button
            onClick={() => handleSelect(option)}
            style={{
              textAlign: "left",
              width: "100%",
              margin: "2px",
              backgroundColor: selected === option ? "black" : "",
              color: selected === option ? "white" : "",
              padding: "5px",
            }}
            disabled={submitted}
          >
            {option}
          </button>
        </p>
      ))}

      {!submitted ? (
        <p>
          <button
            onClick={handleSubmit}
            style={buttonStyle}
            disabled={!selected}
          >
            Submit
          </button>
        </p>
      ) : (
        <>
          {currentQuestionIndex < questions.length - 1 && (
            <button onClick={handleNext} style={buttonStyle}>
              Next
            </button>
          )}
        </>
      )}
    </div>
  );
}
