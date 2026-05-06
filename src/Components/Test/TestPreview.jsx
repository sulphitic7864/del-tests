import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Game1Modal from "./Game1Modal";
import Game2Modal from "./Game2Modal";
import Game3Modal from "./Game3Modal";
import Game4Modal from "./Game4Modal";
import Game5Modal from "./Game5Modal";

const TestPreview = () => {
  const navigate = useNavigate();
  const [currentGame, setCurrentGame] = useState("game1");
  const [autoStartNextGame, setAutoStartNextGame] = useState(false);
  const [gameResults, setGameResults] = useState({
    game1: null,
    game2: null,
    game3: null,
    game4: null,
    game5: null,
  });

  useEffect(() => {
    if (autoStartNextGame) {
      const nextGame = {
        game1: "game2",
        game2: "game3",
        game3: "game4",
        game4: "game5",
        game5: null, // Ends the sequence after game5
      }[currentGame];

      handleNextGame(nextGame);
      setAutoStartNextGame(false);
    }
  }, [autoStartNextGame, currentGame]);

  const handleNextGame = (nextGame) => {
    setCurrentGame(nextGame);
  };

  // Function to handle game completion - NO backend submission for preview
  const handleGameComplete = (gameKey, result) => {
    console.log(`Game ${gameKey} completed:`, result); // Just log for preview
    setGameResults((prevResults) => ({
      ...prevResults,
      [gameKey]: result,
    }));
    if (gameKey === "game5") {
      // After game5, set currentGame to null to show the completion screen
      setCurrentGame(null);
    } else {
      setAutoStartNextGame(true);
    }
  };

  return (
    <div>
      {/* Demo/Preview Banner */}
      <div className="bg-yellow-500 text-black text-center py-2 px-4 font-semibold sticky top-0 z-50">
        🎮 This is a PREVIEW/DEMO test. Results will NOT be saved.
      </div>

      {currentGame === "game1" && (
        <Game1Modal
          onGameComplete={(result) => handleGameComplete("game1", result)}
        />
      )}
      {currentGame === "game2" && (
        <Game2Modal
          onGameComplete={(result) => handleGameComplete("game2", result)}
        />
      )}
      {currentGame === "game3" && (
        <Game3Modal
          onGameComplete={(result) => handleGameComplete("game3", result)}
        />
      )}
      {currentGame === "game4" && (
        <Game4Modal
          onGameComplete={(result) => handleGameComplete("game4", result)}
        />
      )}
      {currentGame === "game5" && (
        <Game5Modal
          onGameComplete={(result) => handleGameComplete("game5", result)}
        />
      )}
      {currentGame === null && (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-50 to-blue-400">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6 text-gray-800">Demo Complete!</h1>
            <p className="text-xl mb-4 text-gray-600">
              You've completed all the games in this preview.
            </p>
            <p className="text-sm mb-6 text-gray-500">
              This was a sample test. No results were saved.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
                onClick={() => {
                  // Reset to start over
                  setCurrentGame("game1");
                  setGameResults({
                    game1: null,
                    game2: null,
                    game3: null,
                    game4: null,
                    game5: null,
                  });
                }}
              >
                Try Again
              </button>
              <button
                className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition-colors"
                onClick={() => {
                  navigate("/");
                }}
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestPreview;

