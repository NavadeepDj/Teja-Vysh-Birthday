import React, { useState } from 'react';

export default function TriviaQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      question: "Who was born first among the twins?",
      options: [
        "Vyshnavi (by 5 minutes)",
        "Teja (by 5 minutes)",
        "It's a closely guarded family secret!",
        "They arrived at the exact same second!"
      ],
      correctAnswer: 0,
      feedback: "Correct! Vyshnavi takes the crown of being the elder sibling by 5 minutes!"
    },
    {
      question: "If they were stuck on a deserted island, who would build the shelter and who would look for food?",
      options: [
        "Teja builds shelter, Vyshnavi finds food",
        "Vyshnavi builds shelter, Teja finds food",
        "Both would argue about the design first!",
        "They would build a luxury beach resort instead"
      ],
      correctAnswer: 2,
      feedback: "Absolutely! They would argue about the layout and interior design before doing anything else!"
    },
    {
      question: "What is their ultimate go-to midnight snack?",
      options: [
        "Maggi with extra cheese",
        "Cold pizza from the fridge",
        "Ice cream straight from the tub",
        "All of the above (they are foodies!)"
      ],
      correctAnswer: 3,
      feedback: "Spot on! Food is their shared language, and they will eat anything delicious at 2 AM!"
    },
    {
      question: "Who is more likely to buy something they don't need just because it has a cute cover/packaging?",
      options: [
        "Teja",
        "Vyshnavi",
        "Both (it is a twin trait!)",
        "Neither, they are financial gurus"
      ],
      correctAnswer: 2,
      feedback: "Double Trouble! If it looks aesthetic or cute, it goes straight into their cart!"
    },
    {
      question: "What is the secret formula behind their friendship bond?",
      options: [
        "Sharing Netflix passwords",
        "Always ordering two different dishes and sharing",
        "Supporting and cheering for each other, no matter what!",
        "Being each other's partner in crime since day one"
      ],
      correctAnswer: 2,
      feedback: "Beautifully correct! Their support and care for one another is their biggest superpower!"
    }
  ];

  const handleSelectOption = (idx, e) => {
    if (isAnswered) return;
    
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === questions[currentIdx].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
      // Trigger confetti from the selected button position
      const rect = e.target.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      
      const confettiEvent = new CustomEvent('trigger-confetti', {
        detail: { x, y }
      });
      window.dispatchEvent(confettiEvent);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setShowResults(true);
      // Final grand confetti trigger
      const burstEvent = new CustomEvent('trigger-confetti', {
        detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 }
      });
      window.dispatchEvent(burstEvent);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowResults(false);
  };

  const currentQ = questions[currentIdx];
  const progressPercent = ((currentIdx) / questions.length) * 100;
  const isCorrectChoice = selectedOption === currentQ.correctAnswer;

  return (
    <section className="quiz-section" id="quiz">
      <h2 className="section-title text-gradient">Twin Sibling Trivia</h2>
      <p className="section-desc">
        How well do you know Teja and Vyshnavi? Take this quick 5-question quiz to test your friendship status!
      </p>

      <div className="quiz-card glass-panel">
        {!showResults ? (
          <div>
            <div className="quiz-header">
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <span>Score: {score}</span>
            </div>
            
            <div className="quiz-progress-bar">
              <div className="quiz-progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>

            <div className="quiz-question">
              {currentQ.question}
            </div>

            <div className="quiz-options-list">
              {currentQ.options.map((opt, idx) => {
                let btnClass = '';
                if (isAnswered) {
                  if (idx === currentQ.correctAnswer) {
                    btnClass = 'correct';
                  } else if (idx === selectedOption) {
                    btnClass = 'incorrect';
                  }
                }
                return (
                  <button
                    key={idx}
                    className={`quiz-option-btn ${btnClass}`}
                    onClick={(e) => handleSelectOption(idx, e)}
                    disabled={isAnswered}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className={`quiz-feedback-box ${isCorrectChoice ? 'correct' : 'incorrect'}`}>
                {isCorrectChoice ? '🎉 ' : '❌ '}
                {currentQ.feedback}
                <div style={{ marginTop: '14px' }}>
                  <button className="btn-primary" onClick={handleNext} style={{ padding: '6px 16px', fontSize: '13px' }}>
                    {currentIdx + 1 === questions.length ? 'See Results 📊' : 'Next Question ➡️'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="quiz-results">
            <h3 className="text-gradient">Quiz Completed!</h3>
            <div className="quiz-results-score">
              {score} / {questions.length}
            </div>
            <p style={{ marginBottom: '20px', opacity: 0.9 }}>
              {score === questions.length 
                ? "Perfect! You are officially their favorite human! 💖" 
                : score >= 3 
                ? "Awesome! You know them pretty well! 🌟" 
                : "Oops! Time to hang out with them more and learn their secrets! 😂"}
            </p>
            <button className="btn-primary" onClick={handleReset}>
              Play Again 🔄
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
