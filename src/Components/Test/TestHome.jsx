import axios from "axios"; // To send POST request to backend
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuthContext";
import Game1Modal from "./Game1Modal";
import Game2Modal from "./Game2Modal";
import Game3Modal from "./Game3Modal";
import Game4Modal from "./Game4Modal";
import Game5Modal from "./Game5Modal";

const TestHome = () => {
  const navigate = useNavigate();
  const { user } = useAuthContext();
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

  // Send results when game5 result is updated in gameResults
  useEffect(() => {
    if (gameResults.game5 !== null) {
      sendResultsToBackend();
    }
  }, [gameResults]);
  console.log(gameResults);
  // Function to send results to backend
  const sendResultsToBackend = async () => {
    console.log("YO", gameResults);
    if (gameResults.game5) {
      const data = {
        userId: user?.user?._id,
        game1: gameResults.game1,
        game2: gameResults.game2,
        game3: gameResults.game3,
        game4: gameResults.game4,
        game5: gameResults.game5,
      };
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/game/createGame`,
          data
        );
        console.log("Results sent successfully:", response.data);
      } catch (error) {
        console.error("Error sending results:", error);
      }
    }
  };

  // Function to handle game completion and save the result
  const handleGameComplete = (gameKey, result) => {
    setGameResults((prevResults) => ({
      ...prevResults,
      [gameKey]: result, // Store the result of the game
    }));
    if (gameKey === "game5") {
      // After game5, set currentGame to null to show the "Congratulations" screen
      setCurrentGame(null);
      sendResultsToBackend();
    } else {
      setAutoStartNextGame(true);
    }
  };

  return (
    <div>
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
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
          <h1 className="text-4xl font-bold mb-6">Congratulations!</h1>
          <p className="text-xl mb-4">You've completed all the games.</p>
          <button
            className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            onClick={() => {
              navigate("/resultDetails");
            }}
          >
            See Result
          </button>
        </div>
      )}
    </div>
  );
};

export default TestHome;
