import React, { useState, useEffect } from "react";
import quizData from "../../../public/game2.json"; // Ensure the path is correct
import { MdInfoOutline } from "react-icons/md"; // Importing the icon
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Game2Modal = ({ onGameComplete }) => {
  const [currentPart, setCurrentPart] = useState("part1");
  const [questions, setQuestions] = useState(quizData[currentPart] || []);
  const [index, setIndex] = useState(0);
  const [showInstructions, setShowInstructions] = useState("part1"); // "part1", "part2", or null
  const [openModal, setOpenModal] = useState(false);
  const [scorePart1, setScorePart1] = useState(0);
  const [scorePart2, setScorePart2] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [time, setTime] = useState(0); // Time for part 1 starts from 0
  const [timePart1, setTimePart1] = useState(0); // Time for part 1
  const [timePart2, setTimePart2] = useState(0); // Time for part 2 (for total time calculation)
  const [isOptionLocked, setIsOptionLocked] = useState(false);
  const [correct, setCorrect] = useState(null);

  useEffect(() => {
    let timer;
    if (currentPart === "part1") {
      // Ascending timer for part 1
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (currentPart === "part2" && time > 0) {
      // Descending timer for part 2
      timer = setInterval(() => {
        setTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [currentPart, time]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${
      remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds
    }`;
  };

  const handleOptionClick = (number) => {
    if (!isOptionLocked) {
      setSelectedNumber(number);
      const isCorrect = questions[index]?.answer === number.toString();
      setCorrect(isCorrect);
      setIsOptionLocked(true); // Lock the answer after the first selection

      if (isCorrect) {
        if (currentPart === "part1") setScorePart1(scorePart1 + 1);
        if (currentPart === "part2") setScorePart2(scorePart2 + 1);
      } else {
        if (currentPart === "part2") {
          toast.error("Wrong answer!", {
            position: "top-right",
            autoClose: 500,
          });
        }
      }

      setTimeout(() => {
        handleNext();
      }, 500); // Automatically move to the next question after 0.5 seconds
    }
  };

  const handleNext = () => {
    const nextIndex = index + 1;

    if (nextIndex < questions.length) {
      setIndex(nextIndex);
      setSelectedNumber(null);
      setIsOptionLocked(false); // Allow selecting an option for the next question
      setCorrect(null); // Reset the correct flag for the next question
    } else {
      moveToNextPart();
    }
  };

  const moveToNextPart = () => {
    if (currentPart === "part1") {
      // Save time taken for part 1 and calculate 90% of it for part 2
      const timeTakenPart1 = time;
      const reducedTimePart2 = Math.floor(timeTakenPart1 * 0.9); // 90% of the time
      setTime(reducedTimePart2);
      setTimePart1(timeTakenPart1); // Save the time taken for part 1
      setCurrentPart("part2");
      setQuestions(quizData["part2"] || []);
      setIndex(0);
      setSelectedNumber(null);
      setIsOptionLocked(false);
      setCorrect(null);
      // Show instructions for Part 2
      setShowInstructions("part2");
      setOpenModal(false);
    } else {
      // Save time taken for part 2
      setTimePart2(600 - time); // Calculate part 2 time
      // Pass the results to the parent component
      handleSubmit();
    }
  };
   const handleSubmit = () => {
     // Calculate percentage decrease in accuracy
     const totalQuestions = quizData["part1"].length; // Assuming both parts have the same number of questions
     const accuracyDecrease =
       ((scorePart1 - scorePart2) / totalQuestions) * 100;
     let part1Accuracy = 0;
     let part2Accuracy = 0;
     part1Accuracy = (scorePart1 / totalQuestions) * 100;
     part2Accuracy =(scorePart2 / totalQuestions) * 100;


     // Determine result interpretation for stress management based on percentage decrease
     let stressManagementResult = "";
     if (accuracyDecrease < 30) {
       stressManagementResult = "Excellent Stress management";
     } else if (accuracyDecrease >= 30 && accuracyDecrease <= 50) {
       stressManagementResult = "Good Stress management";
     } else if (accuracyDecrease >= 51 && accuracyDecrease <= 60) {
       stressManagementResult = "Average Stress management";
     } else {
       stressManagementResult = "Poor Stress management";
     }

     // Sending the final result to the parent component
     onGameComplete({
       score: {
         part1: scorePart1,
         part2: scorePart2,
       },
       part1Accuracy,
       part2Accuracy,
       timeTakenPart1: timePart1, // Time taken for part 1
       timeTakenPart2: time, // Time taken for part 2
       totalTime: timePart1 + time, // Total time = part 1 + part 2
       accuracyDecrease,
       stressManagementResult,
     });
   };

  // Helper function to check if an item is an arithmetic operator
  const isArithmeticOperator = (item) => {
    return ["+", "-", "="].includes(item);
  };

  // Render instruction screen
  if (showInstructions === "part1") {
    return (
      <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400 p-4">
        <div className="bg-[#B3CDCC] text-black max-w-xl w-full p-6 md:p-8 rounded-lg shadow-lg">
          <div className="text-center pb-6 text-2xl md:text-3xl">
            <h1>Instructions - Part 1</h1>
            <hr className="w-32 mx-auto border-black border-2 mt-2" />
          </div>
          <div className="text-base md:text-lg space-y-4 mb-8">
            <p>
              This is a mathematics quiz designed to test your arithmetic skills and stress management.
            </p>
            <p>
              <strong>Part 1:</strong> Solve the arithmetic problems. Take your time - the timer counts up to measure how long you take.
            </p>
            <p>
              Select the correct answer from the number pad below each question. You will have 10 questions to answer.
            </p>
          </div>
          <button
            onClick={() => {
              setShowInstructions(null);
              setOpenModal(true);
            }}
            className="w-full flex justify-center items-center py-3"
          >
            <p className="bg-[#076579] py-2 px-12 text-white rounded-xl text-lg font-semibold hover:bg-[#065563] transition-colors">
              Start Part 1
            </p>
          </button>
        </div>
      </section>
    );
  }

  if (showInstructions === "part2") {
    return (
      <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400 p-4">
        <div className="bg-[#B3CDCC] text-black max-w-xl w-full p-6 md:p-8 rounded-lg shadow-lg">
          <div className="text-center pb-6 text-2xl md:text-3xl">
            <h1>Instructions - Part 2</h1>
            <hr className="w-32 mx-auto border-black border-2 mt-2" />
          </div>
          <div className="text-base md:text-lg space-y-4 mb-8">
            <p>
              <strong>Part 2:</strong> Solve similar problems, but this time with a countdown timer. The time limit is 90% of the time you took in Part 1.
            </p>
            <p>
              You will see a countdown timer at the top of each question. Complete all 10 questions before the time runs out.
            </p>
            <p>
              Select the correct answer from the number pad below each question. Be careful - wrong answers may affect your score!
            </p>
          </div>
          <button
            onClick={() => {
              setShowInstructions(null);
              setOpenModal(true);
            }}
            className="w-full flex justify-center items-center py-3"
          >
            <p className="bg-[#076579] py-2 px-12 text-white rounded-xl text-lg font-semibold hover:bg-[#065563] transition-colors">
              Start Part 2
            </p>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400 p-4">
      <ToastContainer /> {/* Toast notification container */}
      {openModal && (
        <div className="flex items-center justify-center w-full max-w-4xl mx-auto">
          <div className="bg-[#B3CDCC] text-black px-4 py-6 md:px-12 md:py-8 rounded-lg w-full relative">
            {questions.length && index < questions.length && (
              <div>
                <div className="flex justify-between items-center mb-4 md:mb-6">
                  {(currentPart === "part1" || currentPart === "part2") && (
                    <h1 className="font-semibold text-base md:text-lg">
                      Question {index + 1} of {questions.length}
                    </h1>
                  )}
                  <div>
                    <button
                      onClick={() =>
                        document.getElementById("my_modal_3").showModal()
                      }
                    >
                      <MdInfoOutline className="text-2xl md:text-3xl" />
                    </button>
                    <dialog id="my_modal_3" className="modal">
                      <div className="modal-box bg-[#B3CDCC]">
                        <form method="dialog">
                          <button className="btn btn-sm text-xl btn-circle btn-ghost absolute right-2 top-2">
                            ✕
                          </button>
                        </form>
                        <p className="text-center text-black font-semibold text-xl">
                          Instructions
                        </p>
                        <hr />
                        <div className="text-black p-4 mx-auto text-base md:text-lg space-y-3">
                          <p>
                            This is a mathematics quiz designed to test your arithmetic skills and stress management.
                          </p>
                          <p>
                            <strong>Part 1:</strong> Solve the arithmetic problems. Take your time - the timer counts up to measure how long you take.
                          </p>
                          <p>
                            <strong>Part 2:</strong> Solve similar problems, but this time with a countdown timer. The time limit is 90% of the time you took in Part 1.
                          </p>
                          <p>
                            Select the correct answer from the number pad below each question. Only numbers should be entered in the answer box - arithmetic operators (+, -, =) are shown as text between number boxes.
                          </p>
                        </div>
                      </div>
                    </dialog>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  {currentPart === "part2" && (
                    <div className="text-xl md:text-2xl mb-4 md:mb-6 font-semibold">
                      {formatTime(time)}
                    </div>
                  )}
                  {/* Display equation with numbers in boxes and operators as text */}
                  <div className="flex flex-wrap items-center justify-center mb-4 md:mb-6 gap-2 md:gap-4 px-2">
                    {questions[index]?.questions
                      .filter((item) => item !== "=") // Remove the "=" from the array
                      .map((item, i) => {
                        // If it's an arithmetic operator, show as text
                        if (isArithmeticOperator(item)) {
                          return (
                            <span key={i} className="text-xl md:text-2xl font-semibold mx-1">
                              {item}
                            </span>
                          );
                        }
                        // If it's a number, show in a box
                        return (
                          <div
                            key={i}
                            className="w-10 h-10 md:w-12 md:h-12 border-2 border-black flex items-center justify-center text-lg md:text-2xl bg-white"
                          >
                            {item}
                          </div>
                        );
                      })}
                    {/* Single equals sign */}
                    <span className="text-xl md:text-2xl font-semibold mx-2">=</span>
                    {/* Answer box */}
                    <div className="w-10 h-10 md:w-12 md:h-12 border-2 border-black flex items-center justify-center bg-white">
                      {selectedNumber}
                    </div>
                  </div>
                  {/* Number pad - responsive grid */}
                  <div className="grid grid-cols-5 gap-2 md:gap-4 w-full max-w-md">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
                      <button
                        key={number}
                        className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center text-lg md:text-xl font-semibold rounded-full shadow transition-colors duration-200 bg-gray-300 text-black hover:bg-gray-400 active:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed`}
                        onClick={() => handleOptionClick(number)}
                        disabled={isOptionLocked}
                      >
                        {number}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Game2Modal;
