import React, { useState } from "react";
import { Data } from "./Data";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [questions,setQuestions] = useState(Data);
  const [lock, setLock] = useState(false);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  
  const CheckAns = (ans) => {
    if (lock) return; 
    setSelected(ans);
    setLock(true);
    if (ans === questions[index].ans) {
      setScore(score + 1); 
    }
  };

  
  const nextQuestion = () => {
    if (!lock) return; 
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setLock(false);
      setSelected(null);
    } else {
      setShowResult(true); 
    }
  };


  const resetQuiz = () => {
    setIndex(0);
    setScore(0);
    setLock(false);
    setSelected(null);
    setShowResult(false);
  };


  if (showResult) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>🎉 Quiz Completed!</h1>
        <h2>Your Score: {score} / {questions.length}</h2>
        <p>
          {score === questions.length ? " Perfect score! You're awesome!" : score > questions.length / 2
            ? " Great job!" : " Keep practicing!"}
        </p>
        <button onClick={resetQuiz}>Restart Quiz</button>
      </div>
    );
  }


  const current = questions[index];



  return (
    <div id="container" style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Quiz App</h1>
      <hr />
      <h2>
        {index + 1}. {current.question}
      </h2>

      <ul  id="Button"style={{ listStyle: "none", padding: 0 }}>
        <li onClick={() => CheckAns(1)}>{current.Option1}</li>
        <li onClick={() => CheckAns(2)}>{current.Option2}</li>
        <li onClick={() => CheckAns(3)}>{current.Option3}</li>
        <li onClick={() => CheckAns(4)}>{current.Option4}</li>
      </ul>

      <button onClick={nextQuestion} disabled={!lock}>
        Next
      </button>

      <div style={{ marginTop: "10px" }}>
        {index + 1} of {questions.length} Questions
      </div>
    </div>
  );
}
