import React, { useState, useEffect } from "react";
import Info from "../Info/Info";
import { MdInfoOutline } from "react-icons/md";

const Game3Modal = ({ onGameComplete }) => {
  const [earnings, setEarnings] = useState(0);
  const [currentPart, setCurrentPart] = useState(1);
  const [currentSet, setCurrentSet] = useState(1);
  const [selectedStake, setSelectedStake] = useState(null);
  const [highStakeCount, setHighStakeCount] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [playerType, setPlayerType] = useState("");
  const [showEarnedMessage, setShowEarnedMessage] = useState(false);
  const [earnedAmount, setEarnedAmount] = useState(0);
  const [part1Results, setPart1Results] = useState([]);
  const [part2Results, setPart2Results] = useState([]);
  const [showInstructions, setShowInstructions] = useState("part1"); // "part1", "part2", or null
  const [showGame, setShowGame] = useState(false);

  useEffect(() => {
    if (showEarnedMessage) {
      const timer = setTimeout(() => {
        setShowEarnedMessage(false);
      }, 2000); // Auto close after 0.5 seconds
      return () => clearTimeout(timer);
    }
  }, [showEarnedMessage]);

  useEffect(() => {
    if (currentPart === 1 && part1Results.length === 0) {
      // Generate random win/loss for part 1 (3 wins out of 5 sets)
      setPart1Results(generateRandomResults(3, 5));
    }
    if (currentPart === 2 && part2Results.length === 0) {
      // Generate random win/loss for part 2 (2 wins out of 5 sets)
      setPart2Results(generateRandomResults(2, 5));
    }
  }, [currentPart]);

  const generateRandomResults = (winCount, totalSets) => {
    const results = Array(totalSets).fill(0); // All losses initially
    let winPositions = [];

    // Generate random unique win positions
    while (winPositions.length < winCount) {
      const randomPos = Math.floor(Math.random() * totalSets);
      if (!winPositions.includes(randomPos)) {
        winPositions.push(randomPos);
        results[randomPos] = 1; // Mark as win
      }
    }

    return results;
  };

  const handleSelection = (stake) => {
    setSelectedStake(stake);
    if (stake === 11) {
      setHighStakeCount((prev) => prev + 1);
    }
  };

 const handleBet = () => {
   if (selectedStake === null) {
     setShowEarnedMessage(true);
     setEarnedAmount("Please select a stake first!");
     return;
   }

   let stakeAmount = selectedStake;
   let result;

   if (currentPart === 1) {
     result = part1Results[currentSet - 1] === 1 ? stakeAmount : 0;
   } else if (currentPart === 2) {
     result = part2Results[currentSet - 1] === 1 ? stakeAmount : -stakeAmount;
   }

   setEarnings((prev) => prev + result);
   setEarnedAmount(result);
   setShowEarnedMessage(true);

   if (currentSet < 5) {
     setCurrentSet(currentSet + 1);
   } else if (currentPart < 2) {
     // Move to part 2 after completing part 1
     setCurrentPart(currentPart + 1);
     setCurrentSet(1);
     // Show instructions for Part 2
     setShowInstructions("part2");
     setShowGame(false);
   } else {
     // Show result for the final set in part 2 before transitioning
     if (!showResult) {
       // Call evaluateResults after showing the last set result
       setTimeout(() => {
         evaluateResults();
       }, 500); // Delay for showing the last result
     }
   }
   setSelectedStake(null);
 };


 const evaluateResults = () => {
   let resultType = earnings >= 30 ? "Strategic Master" : "Gambler";

   if (highStakeCount > 8) {
     resultType = "Gambler";
   } else if (highStakeCount === 8) {
     resultType = "Strategic Gambler";
   } else if (highStakeCount >= 6) {
     resultType = "Conservative";
   } else if (highStakeCount <= 5) {
     resultType = "Risk Averse";
   }

   setPlayerType(resultType);
   setShowResult(true);
   onGameComplete({earnings, resultType}); // Pass earnings and player type to parent
 };




  const renderSetIndicators = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`inline-block w-8 h-8 ${
          i < currentSet ? "bg-yellow-300" : "bg-gray-200"
        } mx-1 rounded-full`}
      ></span>
    ));
  };

  // Render instruction screen for Part 1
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
              This is a risk-taking assessment game designed to evaluate your decision-making under uncertainty.
            </p>
            <p>
              <strong>Part 1:</strong> You will play 5 rounds. In each round, you can choose between a High Stake ($11) or Low Stake ($5). 
            </p>
            <p>
              You will win the stake amount if you win the round, or earn $0 if you lose. The pattern for Part 1 is: 3 wins and 2 losses.
            </p>
            <p>
              Choose your stake carefully and click "Bet" to place your bet.
            </p>
          </div>
          <button
            onClick={() => {
              setShowInstructions(null);
              setShowGame(true);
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

  // Render instruction screen for Part 2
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
              <strong>Part 2:</strong> You will play 5 more rounds with the same stake options.
            </p>
            <p>
              However, in Part 2, if you lose a round, you will lose the stake amount (negative earnings). The pattern for Part 2 is: 2 wins and 3 losses.
            </p>
            <p>
              Your total earnings from both parts will determine your risk profile. Choose wisely!
            </p>
          </div>
          <button
            onClick={() => {
              setShowInstructions(null);
              setShowGame(true);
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

  if (!showGame) {
    return null;
  }

  return (
    <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400">
      <div className="bg-[#B3CDCC] text-black px-12 py-6 rounded-lg w-full lg:min-w-[700px] lg:max-w-[800px] mx-auto">
        <div className="flex justify-between mb-4">
          <p>3. Risky Business</p>
          <div>
            <button
              onClick={() => document.getElementById("my_modal_3").showModal()}
            >
              <MdInfoOutline className="text-3xl" />
            </button>
            <Info />
          </div>
        </div>
        <div className="flex justify-between w-full mb-4 flex-col-reverse md:flex-row lg:flex-row gap-3">
          <div className="flex gap-3 items-center ">
            <span className="text-lg font-semibold">Part {currentPart}</span>
            <div className="flex mt-1">{renderSetIndicators()}</div>
          </div>
          <span className="text-lg">Earnings: ${earnings}</span>
        </div>

        <div className="space-x-4 mb-4 flex justify-center">
          <button
            className={`border-2 h-28 ${
              selectedStake === 11 ? "border-blue-500" : "border-black"
            } px-4 py-2 rounded text-lg`}
            onClick={() => handleSelection(11)} // High stake
          >
            High Stake
          </button>
          <button
            className={`border-2 h-28 ${
              selectedStake === 5 ? "border-blue-500" : "border-black"
            } px-4 py-2 rounded text-lg`}
            onClick={() => handleSelection(5)} // Low stake
          >
            Low Stake
          </button>
        </div>
        <div className="flex justify-center mt-8">
          <button
            className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 px-4 w-28 rounded"
            onClick={handleBet} // Place the bet
          >
            Bet
          </button>
        </div>
        {showEarnedMessage && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-yellow-600 p-8 rounded shadow-lg text-center">
              <h3 className="text-2xl font-bold">
                {typeof earnedAmount === "number"
                  ? `You have ${earnedAmount >= 0 ? "earned " : "lost"}`
                  : earnedAmount}
                <br />
                {typeof earnedAmount === "number" &&
                  `$${Math.abs(earnedAmount)}!`}
              </h3>
            </div>
          </div>
        )}

   
      </div>
    </section>
  );
};

export default Game3Modal;
