import React, { useState } from "react";
import quizData from "../../../public/game1.json"; // Ensure this path is correct if dynamically loading
import img1 from "../../assets/test/Picture1.jpg";
import img2 from "../../assets/test/Picture2.jpg";
import img3 from "../../assets/test/Picture3.jpg";
import img4 from "../../assets/test/Picture4.jpg";
import img5 from "../../assets/test/Picture5.jpg";
import img6 from "../../assets/test/Picture6.jpg";
import img7 from "../../assets/test/Picture7.jpg";
import img8 from "../../assets/test/Picture8.jpg";
import img9 from "../../assets/test/Picture9.jpg";
import img10 from "../../assets/test/Picture10.jpg";
import { MdInfoOutline } from "react-icons/md";

const imageMap = {
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
};

const Game1Modal = ({ onGameComplete }) => {
  const [currentPart, setCurrentPart] = useState("part1");
  const [questions, setQuestions] = useState(quizData[currentPart]); // Load initial data based on current part
  const [index, setIndex] = useState(0);
  const [chooseOption, setChooseOption] = useState("");

  const [submitAnswer, setSubmitAnswer] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const [scorePart1, setScorePart1] = useState(0);
  const [scorePart2, setScorePart2] = useState(0);
  const [scorePart3, setScorePart3] = useState(0);
  const [scorePart4, setScorePart4] = useState(0);

  const handleOptionClick = (option) => {
    setChooseOption(option); // Allow changing options freely
  };

  const handleNext = () => {
    if (chooseOption) {
      const correct = questions[index].answer === chooseOption;
      if (correct) {
        // Update the score based on the current part
        switch (currentPart) {
          case "part1":
            setScorePart1(scorePart1 + 1);
            break;
          case "part2":
            setScorePart2(scorePart2 + 1);
            break;
          case "part3":
            setScorePart3(scorePart3 + 1);
            break;
          case "part4":
            setScorePart4(scorePart4 + 1);
            break;
          default:
            break;
        }
      }

      setSubmitAnswer((prev) => [
        ...prev,
        {
          question: questions[index].question,
          answer: chooseOption,
          correct,
        },
      ]);

      const nextIndex = index + 1;
      if (nextIndex < questions.length) {
        setIndex(nextIndex);
        setChooseOption("");
      } else {
        // Move to next part or end quiz
        switch (currentPart) {
          case "part1":
            setCurrentPart("part2");
            setQuestions(quizData["part2"]);
            break;
          case "part2":
            setCurrentPart("part3");
            setQuestions(quizData["part3"]);
            break;
          case "part3":
            setCurrentPart("part4");
            setQuestions(quizData["part4"]);
            break;
          case "part4":
            console.log("Quiz Completed");
            setOpenModal(false);
            console.log(
              `Scores - Part1: ${scorePart1}, Part2: ${scorePart2}, Part3: ${scorePart3}, Part4: ${scorePart4}`
            );
            onGameComplete(); // Automatically move to the next game
            break;
          default:
            break;
        }
        setIndex(0);
        setChooseOption("");
      }
    }
  };

const handleSubmit = () => {
  // Determine result interpretation for part 1
  let part1Result = "";
  let part1Verdict = "";
  if (scorePart1 >= 8) {
    part1Result =
      "Excellent"
      part1Verdict=" Your ability to identify emotions accurately in various contexts is impressive.";
  } else if (scorePart1 >= 5) {
    part1Result = "Good";
      part1Verdict= "You have a decent grasp of recognizing emotions, but there's room for improvement.";
  } else {
    part1Result = "Poor";

      part1Verdict= "Consider paying closer attention to emotional cues in different settings to enhance your perception and interpretation skills.";
  }

  // Determine result interpretation for part 2
  let part2Result = "";
  let part2Verdict = "";
  if (scorePart2 >= 8) {
    part2Result = "Excellent";
      part2Verdict =
        "Well done! You have a strong understanding of the connections between emotions and sensory experiences.";
  } else if (scorePart2 >= 5) {
   part2Result = "Good";
    part2Verdict=  "Good effort! Your grasp of matching emotions to sensations is moderate; continue exploring these connections for better understanding.";
  } else {
    part2Result = "Poor";
     part2Verdict= "There's room for improvement. Consider exploring more about the associations between emotions and sensory perceptions for a better grasp of these connections.";
  }

  // Determine result interpretation for part 3
  let part3Result = "";
  let part3Verdict = "";
  if (scorePart3 >= 8) {
    part3Result = "Excellent";
      part3Verdict= "Excellent! You have a strong understanding of the causes of emotions in various scenarios.";
  } else if (scorePart3 >= 5) {
    part3Result = "Good";
     part3Verdict= "Good effort! Your comprehension of emotional triggers is moderate; continue exploring different causes of emotions for a deeper understanding.";
  } else {
    part3Result = "Poor";
    part3Verdict =
      "Consider reviewing various factors that can cause emotions in different situations to enhance your understanding of emotional triggers.";
  }

  // Determine result interpretation for part 4
  let part4Result = "";
  let part4Verdict = "";
  if (scorePart4 >= 8) {
    part4Result = "Excellent";
      part4Verdict="Excellent! You demonstrate a strong ability to fuse emotions with thinking in social relationships and self-management scenarios.";
  } else if (scorePart4 >= 5) {
    part4Result = "Good";
      part4Verdict="Good effort! Your understanding of emotional strategies is moderate; continue exploring the fusion of emotions with thinking for enhanced emotional intelligence.";
  } else {
    part4Result = "Poor";

     part4Verdict= "Consider reviewing different emotional strategies and their applications to improve your ability to integrate emotions with thinking in various situations.";
  }

  // Sending the final result to the parent component
  onGameComplete({
    score: {
      part1: scorePart1,
      part1Result,
      part1Verdict,
      part2: scorePart2,
      part2Result,
      part2Verdict,
      part3: scorePart3,
      part3Result,
      part3Verdict,
      part4: scorePart4,
      part4Result,
      part4Verdict
    },
  });
};


  return (
    <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400  ">
      <div
        className={`bg-[#B3CDCC] lg:h-[450px] text-black max-w-xl p-4 mx-auto shadow ${
          openModal ? "hidden" : ""
        }`}
      >
        <div className="text-center pb-8 text-xl">
          <h1>Instruction</h1>
          <hr className="w-32 mx-auto border-black border-2" />
        </div>
        <h1 className="text-lg">
          This quiz is designed to test your ability to accurately identify and
          interpret emotions portrayed by individuals, landscapes, and symbolic
          designs in pictures.
          <br />
          <br />
          Look closely at each image and select the emotion(s) that you believe
          best represent(s) what is being conveyed.
          <br />
          <br />
          Choose the most fitting option(s) for each image based on your
          perception of the emotions being expressed.
        </h1>
        <button
          onClick={() => setOpenModal(true)}
          className="py-8 w-full flex justify-end items-center"
        >
          <p className="bg-[#076579] py-2 px-12 text-white rounded-xl">Start</p>
        </button>
      </div>
      <div>
        {openModal && (
          <div className="    flex items-center justify-center ">
            <div className="bg-[#B3CDCC] text-black px-12 pt-6 rounded-lg w-full lg:min-w-[700px] lg:max-w-[800px] mx-auto ">
              <button
                onClick={() => setOpenModal(false)}
                className="absolute top-3 right-3 text-lg font-bold"
              >
                × Close
              </button>
              {questions.length && index < questions.length && (
                <div className="">
                  <div className="flex justify-between">
                    {(currentPart === "part1" || currentPart === "part2") && (
                      <h1 className="font-semibold">
                        1.EQ - {questions[index].emotion}
                      </h1>
                    )}
                    {(currentPart === "part3" || currentPart === "part4") && (
                      <h1 className="font-semibold">Scenario: {index + 1}</h1>
                    )}

                    {/* You can open the modal using document.getElementById('ID').showModal() method */}
                    <button
                      className=""
                      onClick={() =>
                        document.getElementById("my_modal_3").showModal()
                      }
                    >
                      <MdInfoOutline className="text-3xl" />
                    </button>
                    <dialog id="my_modal_3" className="modal ">
                      <div className="modal-box bg-[#B3CDCC]">
                        <form method="dialog">
                          {/* if there is a button in form, it will close the modal */}
                          <button className="btn btn-sm text-xl btn-circle btn-ghost absolute right-2 top-2">
                            ✕
                          </button>
                        </form>
                        <p className="text-center text-black font-semibold text-xl">
                          Instruction
                        </p>
                        <hr />
                        <h1 className="  text-black p-4 mx-auto ">
                          This quiz is designed to test your ability to
                          accurately identify and interpret emotions portrayed
                          by individuals, landscapes, and symbolic designs in
                          pictures.
                          <br />
                          <br />
                          Look closely at each image and select the emotion(s)
                          that you believe best represent(s) what is being
                          conveyed.
                          <br />
                          <br />
                          Choose the most fitting option(s) for each image based
                          on your perception of the emotions being expressed.
                        </h1>
                      </div>
                    </dialog>
                  </div>
                  <h2 className="text-2xl font-bold my-4 ">
                    Question {index + 1} of {currentPart}
                  </h2>
                  {(currentPart === "part3" || currentPart === "part4") && (
                    <p className="text-lg my-2 text-red-600">
                      {questions[index].scenario}
                    </p>
                  )}
                  <p className="text-lg mb-">{questions[index].question}</p>
                  <div className="flex  flex-col md:flex-row lg:flex-row  items-center">
                    {currentPart === "part1" && (
                      <div className="rounded-lg">
                        <h1 className="text-lg font-medium text-start ">
                          Image {index + 1}:
                        </h1>
                        <img
                          src={imageMap[questions[index].img]}
                          alt={`Emotion ${index + 1}`}
                          className="my-4 max-h-40 w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col justify-start gap-2 m-12 p-4 ">
                      {questions[index].options.map((option, i) => (
                        <button
                          key={i}
                          onClick={() => handleOptionClick(option)}
                          className={`rounded-lg text-black px-2 text-start ${
                            chooseOption === option
                              ? "bg-[#07679d] text-white"
                              : "text-black"
                          }`}
                        >
                          {String.fromCharCode(65 + i)}: {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  {currentPart === "part4" && questions.length - 1 === index ? (
                    <button
                      className="rounded-md float-end mr-10 my-10 bg-indigo-600 hover:bg-indigo-700 px-6 py-1.5 text-white"
                      onClick={handleSubmit}
                      disabled={!chooseOption}
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="rounded-md float-end mr-10 my-10 bg-[#00b6bc] hover:bg-[#1c8c8e] px-6 py-1.5 text-white"
                      disabled={!chooseOption}
                    >
                      Next
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Game1Modal;
