import { useState } from "react";
import "./index.css";
import { jsx } from "react/jsx-runtime";

const questions = [
  {
    id: 3457,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 7336,
    question: "What are the building blocks of React apps?",
    answer: "Components",
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX",
  },
  {
    id: 1297,
    question: "How to pass data from parent to child components?",
    answer: "Props",
  },
  {
    id: 9103,
    question: "How to give components memory?",
    answer: "useState hook",
  },
  {
    id: 2002,
    question:
      "What do we call an input element that is completely synchronised with state?",
    answer: "Controlled element",
  },
];

function App() {
  return (
    <div>
      <Flashcard />
    </div>
  );
}

function Flashcard() {
  const [selected_id, setSelected_id] = useState(2002);
  function handleClick(id) {
    setSelected_id(id);
  }
  return (
    <div className="flashcards">
      {questions.map((question) => (
        <div
          key={question.id}
          className={question.id === selected_id ? "selected" : ""}
          onClick={() =>
            handleClick(question.id === selected_id ? null : question.id)
          }
        >
          <p>
            {question.id === selected_id ? question.answer : question.question}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
