import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Info from "../Info/Info";
import { MdInfoOutline } from "react-icons/md";
import cover from "../../../public/game5/cover.jfif";
import car1 from "../../../public/game5/car.png";
import car2 from "../../../public/game5/Cruz.jpg";
import car3 from "../../../public/game5/car3.jpg";
import car4 from "../../../public/game5/Fillmore.jpg";
import car5 from "../../../public/game5/Doc.jpg";
import car6 from "../../../public/game5/Mac.jpg";
import car7 from "../../../public/game5/lightning.jpg";
import car8 from "../../../public/game5/Sally.jpg";
import car9 from "../../../public/game5/Mater.jpg";

const Game5Modal = ({ onGameComplete }) => {
  const shuffleArray = (array) => {
    return array.sort(() => Math.random() - 0.5);
  };

  const [time, setTime] = useState(0);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [clicks, setClicks] = useState(0);
  const [cards, setCards] = useState(() =>
    shuffleArray([
      { id: 1, image: car1 },
      { id: 2, image: car1 },
      { id: 3, image: car2 },
      { id: 4, image: car2 },
      { id: 5, image: car3 },
      { id: 6, image: car3 },
      { id: 7, image: car4 },
      { id: 8, image: car4 },
      { id: 9, image: car5 },
      { id: 10, image: car5 },
      { id: 11, image: car6 },
      { id: 12, image: car6 },
      { id: 13, image: car7 },
      { id: 14, image: car7 },
      { id: 15, image: car8 },
      { id: 16, image: car8 },
      { id: 17, image: car9 },
      { id: 18, image: car9 },
    ])
  );
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [timerStarted, setTimerStarted] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showGame, setShowGame] = useState(false);

  useEffect(() => {
    let timer;
    if (timerStarted && !isGameComplete) {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [timerStarted, isGameComplete]);

  const calculatePoints = (clicks, timeInSeconds) => {
    let pointsFromClicks = 0;
    let pointsFromTime = 0;

    // Calculate points from number of clicks
    if (clicks < 25) pointsFromClicks = 4;
    else if (clicks >= 26 && clicks <= 30) pointsFromClicks = 3;
    else if (clicks >= 31 && clicks <= 35) pointsFromClicks = 2;
    else if (clicks >= 36 && clicks <= 40) pointsFromClicks = 1;
    else pointsFromClicks = 0;

    // Calculate points from time
    if (timeInSeconds < 120) pointsFromTime = 4;
    else if (timeInSeconds >= 120 && timeInSeconds < 180) pointsFromTime = 3;
    else if (timeInSeconds >= 180 && timeInSeconds < 240) pointsFromTime = 2;
    else if (timeInSeconds >= 240 && timeInSeconds < 300) pointsFromTime = 1;
    else pointsFromTime = 0;

    return pointsFromClicks + pointsFromTime;
  };

  const getInterpretation = (totalPoints) => {
    if (totalPoints === 8) return "Excellent";
    if (totalPoints === 6 || totalPoints === 7) return "Good";
    if (totalPoints === 4 || totalPoints === 5) return "Average";
    if (totalPoints === 2 || totalPoints === 3) return "Below Average";
    return "Poor";
  };

  const handleCardClick = (index) => {
    if (
      flippedCards.length === 2 ||
      flippedCards.includes(index) ||
      matchedPairs.includes(index)
    )
      return;

    if (!timerStarted) {
      setTimerStarted(true);
    }

    setClicks((prevClicks) => prevClicks + 1);

    const newFlippedCards = [...flippedCards, index];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      const [firstIndex, secondIndex] = newFlippedCards;
      if (cards[firstIndex].image === cards[secondIndex].image) {
        setMatchedPairs((prev) => [...prev, firstIndex, secondIndex]);
        toast.success("You found a match!");

        if (matchedPairs.length + 2 === cards.length) {
          // Game completed, calculate points and send data to parent
          setIsGameComplete(true);
          const totalPoints = calculatePoints(clicks, time);
          onGameComplete({
            time: time,
            clicks: clicks,
            totalPoints: totalPoints,
            interpretation: getInterpretation(totalPoints),
          });
        }
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 500);
      }
    }
  };

const renderCards = () => {
  return (
    <div className="grid grid-rows-4 gap-2 md:gap-4 lg:gap-8 w-full">
      {/* Row 1 - 4 Cards */}
      <div className="flex justify-center md:justify-between gap-2 md:gap-4 lg:gap-11 flex-wrap">
        {cards.slice(0, 4).map((card, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(index)}
            className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex justify-center items-center transition-transform duration-200 cursor-pointer
              ${
                flippedCards.includes(index) || matchedPairs.includes(index)
                  ? "transform rotate-y-180"
                  : "transform rotate-y-0"
              }`}
          >
            {flippedCards.includes(index) || matchedPairs.includes(index) ? (
              <img
                src={card.image}
                alt={`card-${index}`}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <img
                src={cover}
                alt="cover"
                className="w-full h-full object-cover rounded"
              />
            )}
          </div>
        ))}
      </div>

      {/* Row 2 - 5 Cards */}
      <div className="flex justify-center md:justify-between gap-2 md:gap-4 lg:gap-16 flex-wrap">
        {cards.slice(4, 9).map((card, index) => (
          <div
            key={index + 4}
            onClick={() => handleCardClick(index + 4)}
            className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex justify-center items-center transition-transform duration-200 cursor-pointer
              ${
                flippedCards.includes(index + 4) ||
                matchedPairs.includes(index + 4)
                  ? "transform rotate-y-180"
                  : "transform rotate-y-0"
              }`}
          >
            {flippedCards.includes(index + 4) ||
            matchedPairs.includes(index + 4) ? (
              <img
                src={card.image}
                alt={`card-${index + 4}`}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <img
                src={cover}
                alt="cover"
                className="w-full h-full object-cover rounded"
              />
            )}
          </div>
        ))}
      </div>

      {/* Row 3 - 5 Cards */}
      <div className="flex justify-center md:justify-between gap-2 md:gap-4 lg:gap-16 flex-wrap">
        {cards.slice(9, 14).map((card, index) => (
          <div
            key={index + 9}
            onClick={() => handleCardClick(index + 9)}
            className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex justify-center items-center transition-transform duration-200 cursor-pointer
              ${
                flippedCards.includes(index + 9) ||
                matchedPairs.includes(index + 9)
                  ? "transform rotate-y-180"
                  : "transform rotate-y-0"
              }`}
          >
            {flippedCards.includes(index + 9) ||
            matchedPairs.includes(index + 9) ? (
              <img
                src={card.image}
                alt={`card-${index + 9}`}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <img
                src={cover}
                alt="cover"
                className="w-full h-full object-cover rounded"
              />
            )}
          </div>
        ))}
      </div>

      {/* Row 4 - 4 Cards */}
      <div className="flex justify-center md:justify-between gap-2 md:gap-4 lg:gap-11 flex-wrap">
        {cards.slice(14, 18).map((card, index) => (
          <div
            key={index + 14}
            onClick={() => handleCardClick(index + 14)}
            className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex justify-center items-center transition-transform duration-200 cursor-pointer
              ${
                flippedCards.includes(index + 14) ||
                matchedPairs.includes(index + 14)
                  ? "transform rotate-y-180"
                  : "transform rotate-y-0"
              }`}
          >
            {flippedCards.includes(index + 14) ||
            matchedPairs.includes(index + 14) ? (
              <img
                src={card.image}
                alt={`card-${index + 14}`}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <img
                src={cover}
                alt="cover"
                className="w-full h-full object-cover rounded"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};



  // Render instruction screen
  if (showInstructions) {
    return (
      <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400 p-4">
        <div className="bg-[#B3CDCC] text-black max-w-xl w-full p-6 md:p-8 rounded-lg shadow-lg">
          <div className="text-center pb-6 text-2xl md:text-3xl">
            <h1>Instructions</h1>
            <hr className="w-32 mx-auto border-black border-2 mt-2" />
          </div>
          <div className="text-base md:text-lg space-y-4 mb-8">
            <p>
              This is a memory card matching game designed to test your memory and cognitive abilities.
            </p>
            <p>
              <strong>Objective:</strong> Find all matching pairs of cards by flipping them over.
            </p>
            <p>
              <strong>How to play:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Click on any card to flip it and reveal its image</li>
              <li>Click on another card to find its match</li>
              <li>If the two cards match, they will stay flipped</li>
              <li>If they don't match, they will flip back after a moment</li>
              <li>Continue until all pairs are matched</li>
            </ul>
            <p>
              <strong>Scoring:</strong> Your score is based on the number of clicks and time taken. Fewer clicks and faster time result in a higher score.
            </p>
          </div>
          <button
            onClick={() => {
              setShowInstructions(false);
              setShowGame(true);
            }}
            className="w-full flex justify-center items-center py-3"
          >
            <p className="bg-[#076579] py-2 px-12 text-white rounded-xl text-lg font-semibold hover:bg-[#065563] transition-colors">
              Start Game
            </p>
          </button>
        </div>
      </section>
    );
  }

  if (!showGame) {
    return null;
  }

  return (
    <section className="min-h-screen flex justify-center items-center bg-white p-4">
      <ToastContainer />
      <div className="text-black px-4 py-6 md:px-12 md:py-6 rounded-lg w-full lg:min-w-[700px] lg:max-w-[800px] mx-auto">
        <div className="flex justify-between mb-4 items-center">
          <p className="text-base md:text-lg font-semibold">5. Remember Me</p>
          <div>
            <button
              onClick={() => document.getElementById("my_modal_3").showModal()}
            >
              <MdInfoOutline className="text-2xl md:text-3xl" />
            </button>
            <Info />
          </div>
        </div>
        <div className="flex justify-between my-4 md:my-8 px-2 md:px-8 text-sm md:text-base">
          <p>Time: {new Date(time * 1000).toISOString().substr(14, 5)}</p>
          <p>Clicks: {clicks}</p>
        </div>
        <div className="flex justify-center items-center mx-auto overflow-x-auto">
          {renderCards()}
        </div>
      </div>
    </section>
  );
};

export default Game5Modal;
