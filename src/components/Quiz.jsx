import React, { useState } from 'react';

const quizQuestions = [
  {
    question: "What is the minimum voting age in India?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    answer: 1,
    explanation: "The minimum voting age in India was reduced from 21 to 18 years by the 61st Constitutional Amendment Act of 1988."
  },
  {
    question: "Which constitutional body conducts elections to the Lok Sabha and State Legislative Assemblies?",
    options: ["Supreme Court of India", "Parliament of India", "Election Commission of India", "President of India"],
    answer: 2,
    explanation: "Article 324 of the Constitution provides that the power of superintendence, direction, and control of elections vests in the Election Commission of India."
  },
  {
    question: "What does VVPAT stand for?",
    options: ["Voter Verifiable Paper Audit Trail", "Voting Verification Panel and Tracking", "Voter Validation Process and Tool", "Verification of Voting Process and Tracking"],
    answer: 0,
    explanation: "VVPAT is an independent verification system for voting machines designed to allow voters to verify that their vote was cast correctly."
  },
  {
    question: "What is the maximum limit of expenditure a candidate can incur for a Lok Sabha constituency (as of recent limits)?",
    options: ["₹40 Lakhs", "₹70 Lakhs", "₹95 Lakhs", "No limit"],
    answer: 2,
    explanation: "The expenditure limit for candidates for Lok Sabha constituencies was enhanced to ₹95 lakhs for larger states in 2022."
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleOptionClick = (index) => {
    if (showFeedback) return;
    
    setSelectedOption(index);
    setShowFeedback(true);
    
    if (index === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="glass-panel quiz-container">
        <div className="quiz-results">
          <h2>Quiz Completed!</h2>
          <div className="score-display">
            {score} / {quizQuestions.length}
          </div>
          <p>
            {score === quizQuestions.length ? "Perfect score! You are an election expert." : 
             score >= quizQuestions.length / 2 ? "Good job! You have a solid understanding." : 
             "Keep learning! Review the flashcards and timeline to improve."}
          </p>
          <button className="next-btn" onClick={resetQuiz}>Retake Quiz</button>
        </div>
      </div>
    );
  }

  const q = quizQuestions[currentQuestion];
  const isCorrect = selectedOption === q.answer;

  return (
    <div className="glass-panel quiz-container">
      <h2>Knowledge Check</h2>
      <div style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
        Question {currentQuestion + 1} of {quizQuestions.length}
      </div>
      
      <div className="question-text">{q.question}</div>
      
      <div className="options-grid">
        {q.options.map((option, index) => {
          let btnClass = "option-btn";
          if (showFeedback) {
            if (index === q.answer) btnClass += " correct";
            else if (index === selectedOption) btnClass += " incorrect";
          }
          
          return (
            <button 
              key={index}
              className={btnClass}
              onClick={() => handleOptionClick(index)}
              disabled={showFeedback}
            >
              {option}
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <div className={`quiz-feedback ${isCorrect ? 'success' : 'error'}`}>
          <p><strong>{isCorrect ? 'Correct!' : 'Incorrect.'}</strong></p>
          <p style={{ marginTop: '5px', fontSize: '0.9rem' }}>{q.explanation}</p>
        </div>
      )}

      {showFeedback && (
        <button className="next-btn" onClick={handleNext}>
          {currentQuestion < quizQuestions.length - 1 ? "Next Question" : "View Results"}
        </button>
      )}
    </div>
  );
};

export default Quiz;
