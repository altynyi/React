import { useState } from "react";

const questions = [
  {
    question: "What is the capital of France?",
    answers: ["Berlin", "Madrid", "Paris", "Rome"],
    correct: 2,
  },
  {
    question: "Who invented the lightbulb?",
    answers: ["Newton", "Edison", "Einstein", "Tesla"],
    correct: 1,
  },
  {
    question: "Which language runs in a web browser?",
    answers: ["Python", "C++", "Java", "JavaScript"],
    correct: 3,
  },
];

function App() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function handleAnswer(i) {
    setSelected(i);
    if (i === questions[index].correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (index + 1 < questions.length) {
        setIndex(index + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 700);
  }

  if (finished) {
    return (
      <div style={styles.container}>
        <h1>Quiz Completed 🎉</h1>
        <h2>Your Score: {score} / {questions.length}</h2>
        <button style={styles.button} onClick={() => window.location.reload()}>
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>Quiz App</h1>
      <h2>{questions[index].question}</h2>

      <div style={styles.answers}>
        {questions[index].answers.map((answer, i) => (
          <button
            key={i}
            style={{
              ...styles.answerButton,
              background:
                selected === null
                  ? "#eee"
                  : i === questions[index].correct
                  ? "lightgreen"
                  : i === selected
                  ? "lightcoral"
                  : "#eee",
            }}
            onClick={() => selected === null && handleAnswer(i)}
          >
            {answer}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "0 auto",
    textAlign: "center",
    paddingTop: "40px",
  },
  answers: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "20px",
  },
  answerButton: {
    padding: "12px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    marginTop: "20px",
    padding: "12px 26px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "6px",
  },
};

export default App;
