import React, { useEffect, useState } from "react";

const Game4Modal = ({ onGameComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);

  // Letters for options (A, B, C, D, E)
  const optionLetters = ["A", "B", "C", "D", "E"];

  // Subscales for scoring (ignoring R as per your instruction)
  const subscales = {
    observing: [2, 4, 6],
    describing: [1, 7, 10],
    actingWithAwareness: [3, 14, 15],
    nonjudging: [5, 9, 12],
    nonreactivity: [8, 11, 13],
  };

  // Fetch questions from JSON file when the component mounts
  useEffect(() => {
    fetch("/game4.json")
      .then((response) => response.json())
      .then((data) => {
        setQuestions(data.questions);
      })
      .catch((error) => console.error("Error loading questions:", error));
  }, []);

  const handleOptionClick = (value) => {
    setSelectedOption(value); // Set selected option when button is clicked
  };

 const handleNextClick = () => {
   // Save the selected option for the current question
   const newAnswers = [...answers];
   newAnswers[currentQuestionIndex] = selectedOption;
   setAnswers(newAnswers);

   // Go to next question or send the result if it's the last question
   if (currentQuestionIndex < questions.length - 1) {
     setCurrentQuestionIndex(currentQuestionIndex + 1);
     setSelectedOption(null); // Reset selected option for the next question
   } else {
     // Calculate scores after the last question
     const {
       subscaleScores,
       totalSubScaleScore,
       subscaleAverages,
       totalSubscaleAverage,
     } = calculateScores();

     // Send scores to parent component using onGameComplete
     onGameComplete({
       subscaleScores,
       subscaleAverages,
       totalSubScaleScore,
       totalSubscaleAverage,
     });
   }
 };


  const calculateScores = () => {
    let subscaleScores = {
      observing: 0,
      describing: 0,
      actingWithAwareness: 0,
      nonjudging: 0,
      nonreactivity: 0,
    };

    // Sum the scores for each subscale with validation checks
    for (const subscale in subscales) {
      subscales[subscale].forEach((questionId) => {
        let score = answers[questionId - 1]; // Get the answer for this question (adjusting for 0-based index)
        if (typeof score === "number") {
          subscaleScores[subscale] += score;
        }
      });
    }

    // Calculate the total score across all subscales
    const totalSubScaleScore = Object.values(subscaleScores).reduce(
      (sum, subscaleScore) => sum + subscaleScore,
      0
    );

    // Calculate the average for each subscale, and handle any missing answers
    let subscaleAverages = {
      observing: (subscaleScores.observing / 3 || 0).toFixed(2),
      describing: (subscaleScores.describing / 3 || 0).toFixed(2),
      actingWithAwareness: (
        subscaleScores.actingWithAwareness / 3 || 0
      ).toFixed(2),
      nonjudging: (subscaleScores.nonjudging / 3 || 0).toFixed(2),
      nonreactivity: (subscaleScores.nonreactivity / 3 || 0).toFixed(2),
    };

    // Calculate the total average across all subscales
    const totalSubscaleAverage = (
      (parseFloat(subscaleAverages.observing)+
      parseFloat(subscaleAverages.describing)+
      parseFloat(subscaleAverages.actingWithAwareness)+
      parseFloat(subscaleAverages.nonjudging)+
      parseFloat(subscaleAverages.nonreactivity))/5.00
    ).toFixed(2);

    return {
      subscaleScores,
      totalSubScaleScore, // Total score across all subscales
      subscaleAverages, // Individual subscale averages
      totalSubscaleAverage, // Total average score across all subscales
    };
  };


  if (questions.length === 0) {
    return <p>Loading...</p>; // Show loading message while fetching questions
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400">
      <div className="bg-[#B3CDCC] text-black px-12 py-8 pt-6 rounded-lg w-full lg:min-w-[700px] lg:max-w-[800px] mx-auto">
        <h1 className="text-xl font-bold mb-4">
          Question {currentQuestionIndex + 1} of {questions.length}
        </h1>
        <p className="text-lg mb-6">{currentQuestion.text}</p>
        <div className="my-6 grid grid-cols-1 ">
          {currentQuestion.options.map((option, index) => (
            <button
              key={option.value}
              onClick={() => handleOptionClick(option.value)}
              className={`max-w-sm p-3 text-left rounded-lg cursor-pointer transition-colors duration-300 ${
                selectedOption === option.value
                  ? "bg-blue-500 text-white"
                  : " text-black"
              }`}
            >
              <span className="font-bold mr-2">{optionLetters[index]}:</span>
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex justify-end">
          <button
            className="bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600"
            onClick={handleNextClick}
            disabled={selectedOption === null}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Game4Modal;
