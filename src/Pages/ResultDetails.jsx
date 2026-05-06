import React, { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import g51 from "../../public/g51.png";
import g52 from "../../public/g52.png";
import g53 from "../../public/g53.png";
import g54 from "../../public/g54.png";
import g55 from "../../public/g55.png";
import { useAuthContext } from "../hooks/useAuthContext";

const ResultDetails = ({ value, min = 0, max = 100 }) => {
  const [graphData, setGraphData] = useState(null);
  const { user } = useAuthContext();

  const fetchGraphs = () => {
    const url = `${import.meta.env.VITE_APP_BACKEND_URL}
        }/api/game/getSingleGameForUserLatest/${user?.user?._id}`; // Make sure this is the correct path to your JSON file
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setGraphData(data);
        console.log(data);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    if (user?.user?._id) {
      fetchGraphs();
    }
  }, [user?.user?._id]);

  useEffect(() => {
    if (graphData) {
      console.log("(Result))>", graphData);
    }
  }, [graphData]);

  if (!graphData) return <p>Loading...</p>; // Show a loading state while fetching data

  const { game1, game2, game3, game4, game5 } = graphData;

  // Data for Game 1 BarChart
  const data1 = [
    {
      name: "Identify",
      value: mapResultToValue(game1.score.part1Result),
      fill: "#ff7300",
    },
    {
      name: "Sense",
      value: mapResultToValue(game1.score.part2Result),
      fill: "#d0ed57",
    },
    {
      name: "Understand",
      value: mapResultToValue(game1.score.part3Result),
      fill: "#d0ed57",
    },
    {
      name: "React",
      value: mapResultToValue(game1.score.part4Result),
      fill: "#00c49f",
    },
  ];

  // Data for Game 2 BarChart
  const data2 = [
    { name: "Control Phase", Accuracy: game2.part1Accuracy },
    { name: "Stress Phase", Accuracy: game2.part2Accuracy },
  ];

  // Data for Game 4 LineChart
  const data3 = [
    {
      name: "Acting With Awareness",
      value: Math.round(parseFloat(game4.subscaleAverages.actingWithAwareness)),
    },
    {
      name: "Describing",
      value: Math.round(parseFloat(game4.subscaleAverages.describing)),
    },
    {
      name: "Nonjudging",
      value: Math.round(parseFloat(game4.subscaleAverages.nonjudging)),
    },
    {
      name: "Nonreactivity",
      value: Math.round(parseFloat(game4.subscaleAverages.nonreactivity)),
    },
    {
      name: "Observing",
      value: Math.round(parseFloat(game4.subscaleAverages.observing)),
    },
  ];

  // Needle position for the gauge (Game 5)
  const percentage = (game5.totalPoints - min) / (max - min);
  const angle = percentage * 180; // Now only goes from 0 to 180 degrees

  const radius = 100;
  const centerX = 100;
  const centerY = 100;
  const needleLength = 90;
  const needleX =
    centerX + needleLength * Math.cos((angle - 90) * (Math.PI / 180));
  const needleY =
    centerY + needleLength * Math.sin((angle - 90) * (Math.PI / 180));

  // Helper function to map text result to a numeric value
  function mapResultToValue(result) {
    switch (result) {
      case "Poor":
        return 1;
      case "Good":
        return 2;
      case "Excellent":
        return 3;
      default:
        return 0; // Default value for unexpected cases
    }
  }

  const yAxisTickFormatter1 = (tick) => {
    switch (tick) {
      case 1:
        return "Poor";
      case 2:
        return "Good";
      case 3:
        return "Excellent";
      default:
        return "";
    }
  };

  const CustomDot = (props) => {
    const { cx, cy, index } = props;

    // Assuming game4.subscaleAverages.actingWithAwareness has been rounded already
    const roundedValue = Math.round(
      parseFloat(game4.subscaleAverages.actingWithAwareness)
    );

    // Highlight the correct dot
    const isHighlighted = index + 1 === roundedValue;

    return (
      <g>
        <circle
          cx={cx}
          cy={cy}
          r={isHighlighted ? 10 : 5} // Highlight the correct dot
          fill={isHighlighted ? "#00c9db" : "#000"} // Use cyan for the highlighted dot
          stroke="none"
        />
        <text x={cx} y={cy + 20} textAnchor="middle" fill="#000" fontSize={12}>
          {index + 1}
        </text>
      </g>
    );
  };

  return (
    <div className="bg-white text-black">
      <div className="w-3/4 mx-auto py-20">
        <div className="text-center">
          <h1 className="text-7xl">VERBA LTD.</h1>
          <h2 className="text-5xl py-60">
            Quotient Report <br />
            for <br /> {user?.user?.firstName + " " + user?.user?.lastName}
          </h2>
          <div className="flex pb-60 w-3/5 mx-auto justify-between">
            <img src="graph1.png" alt="" />
            <img src="graph2.png" alt="" />
            <img src="graph3.png" alt="" />
          </div>
          <div className="grid grid-cols-2 gap-10">
            {/* game1 */}
            <div style={{ width: "100%", height: 400 }}>
              <h3 className="text-left text-5xl pb-5 pl-10">EQ</h3>
              <ResponsiveContainer>
                <BarChart
                  data={data1}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                  barCategoryGap="10%"
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="category" dataKey="name" />
                  <YAxis
                    type="number"
                    domain={[0, 3]}
                    tickFormatter={yAxisTickFormatter1}
                    ticks={[1, 2, 3]}
                  />
                  <Tooltip />
                  <Bar dataKey="value" barSize={60} isAnimationActive={false}>
                    {data1.map((entry, index) => (
                      <Bar key={`bar-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* game2 */}
            <div style={{ width: "100%", height: 400 }}>
              <h3 className="text-left text-5xl pb-5 pl-10">SBQ</h3>
              <ResponsiveContainer>
                <BarChart
                  data={data2}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="category" dataKey="name" />
                  <YAxis
                    type="number"
                    domain={[0, 100]}
                    tickFormatter={(tick) => `${tick}%`}
                    ticks={[20, 40, 60, 80, 100]} // Add this line
                  />

                  <Tooltip />
                  <Legend verticalAlign="top" align="center" />
                  <Bar dataKey="Accuracy" fill="#00c9db" barSize={200} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid grid-cols-2">
            {/*game3*/}
            <div>
              <h3 className="text-left text-5xl pt-36">RBQ</h3>
              <div className="flex gap-2 items-center mt-5">
                <p className="bg-[#114b59] w-fit text-3xl p-2 py-12 rounded-2xl text-white">
                  Risk <br /> Behaviour <br /> Type
                </p>
                <div>
                  {/* game3.resultType */}
                  <p
                    className={`${
                      game3.resultType === "Strategic Master"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Strategic Master
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Strategic Gambler"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Strategic Gambler
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Gambler"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Gambler
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Conservationist"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Conservationist
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Risk Averse"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Risk Averse
                  </p>
                </div>
              </div>
            </div>

            {/*game4*/}
            <div>
              <h3 className="text-center text-5xl pt-36">MBQ</h3>
              <div className="relative mt-16">
                <div className="border border-black"></div>
                <div className="flex justify-between">
                  <p
                    className={`${
                      Math.floor(
                        parseFloat(graphData?.game4?.totalSubscaleAverage)
                      ) === 1 &&
                      "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                    }`}
                  >{`${Math.floor(
                    parseFloat(graphData?.game4?.totalSubscaleAverage)
                  )}`}</p>
                  <p
                    className={`${
                      Math.floor(
                        parseFloat(graphData?.game4?.totalSubscaleAverage)
                      ) === 2 &&
                      "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                    }`}
                  >
                    2
                  </p>
                  <p
                    className={`${
                      Math.floor(
                        parseFloat(graphData?.game4?.totalSubscaleAverage)
                      ) === 3 &&
                      "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                    }`}
                  >
                    3
                  </p>
                  <p
                    className={`${
                      Math.floor(
                        parseFloat(graphData?.game4?.totalSubscaleAverage)
                      ) === 4 &&
                      "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                    }`}
                  >
                    4
                  </p>
                  <p
                    className={`${
                      Math.floor(
                        parseFloat(graphData?.game4?.totalSubscaleAverage)
                      ) === 5 &&
                      "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                    }`}
                  >
                    5
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/*game5*/}
          <div className="pt-20">
            <h3 className="text-center text-5xl">Attention & Work Memory</h3>
            <div className="mt-5 flex justify-center">
              {graphData?.game5?.totalPoints <= 2 && (
                <img src={g51} className="w-1/2" />
              )}
              {graphData?.game5?.totalPoints > 2 &&
                graphData?.game5?.totalPoints <= 4 && (
                  <img src={g52} className="w-1/2" />
                )}
              {graphData?.game5?.totalPoints > 4 &&
                graphData?.game5?.totalPoints <= 6 && (
                  <img src={g53} className="w-1/2" />
                )}
              {graphData?.game5?.totalPoints > 6 &&
                graphData?.game5?.totalPoints <= 8 && (
                  <img src={g54} className="w-1/2" />
                )}
              {graphData?.game5?.totalPoints > 8 &&
                graphData?.game5?.totalPoints <= 10 && (
                  <img src={g55} className="w-1/2" />
                )}
            </div>
          </div>

          <div className="pt-20">
            <h3 className="text-center text-5xl pb-5">
              Emotional Quotient (EQ)
            </h3>
            <div className="grid grid-cols-2 items-center">
              <div>
                <h3 className="text-5xl">Result</h3>
              </div>
              <div>
                <h3 className="text-5xl">Interpretation</h3>
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <div>
                <div className="pt-5">
                  <h3 className="text-3xl text-left">Identify</h3>
                  <img src="emotional1.png" alt="" />
                </div>
              </div>
              <div>
                <p className="pt-5">
                  Consider paying closer attention to emotional cues in
                  different settings to enhance your perception and
                  interpretation skills.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <div>
                <div className="pt-5">
                  <h3 className="text-3xl text-left">Sense</h3>
                  <img src="emotional2.png" alt="" />
                </div>
              </div>
              <div>
                <p className="pt-5">
                  Good effort! Your grasp of matching emotions to sensations is
                  moderate; continue exploring these connections for better
                  understanding.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <div>
                <div className="pt-5">
                  <h3 className="text-3xl text-left">Understand</h3>
                  <img src="emotional3.png" alt="" />
                </div>
              </div>
              <div>
                <p className="pt-5">
                  Good effort! Your comprehension of emotional triggers is
                  moderate; continue exploring different causes of emotions for
                  a deeper understanding.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <div>
                <div className="pt-5">
                  <h3 className="text-3xl text-left">React</h3>
                  <img src="emotional4.png" alt="" />
                </div>
              </div>
              <div>
                <p className="pt-5">
                  Excellent! You demonstrate a strong ability to fuse emotions
                  with thinking in social relationships and self-management
                  scenarios.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-20 text-left">
            <h3 className="text-center text-5xl pb-5">
              Emotional Quotient (EQ)
            </h3>
            <div>
              <h4 className="text-3xl pb-1">Tips:</h4>
              <p>
                A number of games and activities are designed to enhance
                Emotional Intelligence (EQ) by concentrating on self-awareness,
                self-regulation, empathy, motivation, and social skills. Here
                are some games that can contribute to the development of EQ
              </p>
              <div className="grid grid-cols-2 gap-4 pt-8">
                <div>
                  <p className="font-semibold">Journaling</p>
                  <p>
                    Empower people to keep a diary where they reflect on their
                    feelings, encounters, and responses daily. This help improve
                    self-awareness and helps distinguish patterns in emotional
                    responses.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Trading Places</p>
                  <p>
                    Participants take on diverse roles or perspectives in a
                    situation, empowering them to understand different
                    viewpoints and practice empathy.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Mindfulness Maditation</p>
                  <p>
                    Exercises, such as meditation and deep breathing, can aid in
                    becoming more aware of their feelings and develop better
                    self-regulation abilities.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Apples to Apples</p>
                  <p>
                    This card game involves making associations between words
                    and ideas. It can be adjusted to center on emotions,
                    empowering players to associate feelings with different
                    scenarios.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">
                    Board Games with Social Themes
                  </p>
                  <p>
                    Board recreations like "the Game of Life" or "Monopoly" can
                    act a medium to discuss social and emotional aspects of
                    decision-making, negotiation, and collaboration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-20">
            <h3 className="text-5xl pb-5 pl-10">
              Stress Behaviour Quotient(SBQ)
            </h3>
            <div className="grid grid-cols-2">
              <div style={{ width: "100%", height: 400 }}>
                <ResponsiveContainer>
                  <BarChart
                    data={data2}
                    margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="category" dataKey="name" />
                    <YAxis
                      type="number"
                      domain={[0, 100]}
                      tickFormatter={(tick) => `${tick}%`}
                      ticks={[20, 40, 60, 80, 100]} // Add this line
                    />

                    <Tooltip />
                    <Legend verticalAlign="top" align="center" />
                    <Bar dataKey="Accuracy" fill="#00c9db" barSize={200} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h3 className="text-left text-3xl pb-5">Interpretation</h3>
                <ol className="text-left list-decimal ml-4">
                  <li>
                    subject had an accuracy rate of 90% in the first part.
                  </li>
                  <li>
                    subject had an accuracy rate of 40% in the Second part which
                    is a 50% decrease in accuracy.
                  </li>
                  <li>
                    subject can be classified as having a good Stress management
                    skill.
                  </li>
                </ol>
              </div>
            </div>
            <div className="pt-20 text-left">
              <h4 className="text-3xl pb-1">Tips:</h4>
              <p>
                A number of games and activities are designed to enhance
                Emotional Intelligence (EQ) by concentrating on self-awareness,
                self-regulation, empathy, motivation, and social skills. Here
                are some games that can contribute to the development of EQ
              </p>
              <div className="grid grid-cols-2 gap-4 pt-8">
                <div>
                  <p className="font-semibold">Escape Room Games</p>
                  <p>
                    Physical or virtual escape room games require an individual
                    to solve puzzles and complete tasks within allotted time.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Physical Exercise</p>
                  <p>
                    Endorphins may be released when doing regular physical
                    activity, which are natural stress relievers. Activities
                    like walking, jogging, or yoga can be help in increasing
                    stress tolerance.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Card Games</p>
                  <p>
                    Games like Speed or Poker involve quick thinking and
                    decision-making.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Artistic Expression</p>
                  <p>
                    Engage in creative activities such as drawing, painting, or
                    writing. Artistic expression can serve as a therapeutic
                    outlet for emotions.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Puzzle Games</p>
                  <p>
                    Games like Tetris or Sudoku need concentration and quick
                    thinking. Regularly engaging in these games can improve
                    cognitive skills and stress management.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Gratitude Practice</p>
                  <p>
                    Cultivate a habit of expressing gratitude. Regularly
                    acknowledging and appreciating positive aspects of life can
                    shift focus away from stressors.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-20">
            <h3 className="text-5xl pb-5 pl-10">
              Risk Behaviour Quotient (RBQ)
            </h3>
            <div className="">
              <div className="flex gap-2 items-center mt-5">
                <p className="bg-[#114b59] w-fit text-3xl p-2 py-12 rounded-2xl text-white">
                  Risk <br /> Behaviour <br /> Type
                </p>
                <div>
                  <p
                    className={`${
                      game3.resultType === "Strategic Master"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Strategic Master
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Strategic Gambler"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Strategic Gambler
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Gambler"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Gambler
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Conservationist"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Conservationist
                  </p>
                  <p
                    className={`${
                      game3.resultType === "Risk Averse"
                        ? "bg-gradient-to-t from-violet-700 to-cyan-100"
                        : "bg-[#baefff]"
                    }  p-1 pr-5 mb-3 w-72 text-left font-bold`}
                    style={{
                      clipPath:
                        "polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 100%)",
                    }}
                  >
                    Risk Averse
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-left text-3xl pt-10">Gambler</h3>
                <div className="text-left list-decimal ml-4">
                  <p>
                    The gambler is one who relies 100% on chance and luck, he
                    will often take uncalculated big risks without following any
                    strategy and he may win sometimes but also will lose a lot.
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-10 text-left">
              <h4 className="text-3xl pb-1">Tips:</h4>
              <p>
                Games that simulate decision-making under uncertainty and
                challenge individuals to take calculated risks can help improve
                risk-taking skills. Here are some games that may enhance
                risk-taking abilities:
              </p>
              <div className="grid grid-cols-2 gap-4 pt-8">
                <div>
                  <p className="font-semibold">Poker</p>
                  <p>
                    Poker involves strategic decision-making, It's a classic
                    card game that can help improve risk assessment.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Monopoly</p>
                  <p>
                    Monopoly requires players to make financial decisions,
                    negotiate deals, and take calculated risks in property
                    acquisition.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Chess</p>
                  <p>
                    Chess fosters strategic thinking, planning, and risk
                    management.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Financial Literacy Workshops</p>
                  <p>
                    Improve understanding of investment risks, budgeting, and
                    long-term financial planning.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-20">
            <h3 className="text-5xl pb-5 pl-10">
              Mindful Behaviour Quotient (RBQ)
            </h3>
            <div className="">
              <div className="w-1/2 py-10">
                <h3 className="text-left text-3xl pb-20">Result</h3>
                <div className="relative mt-16">
                  <div className="border border-black"></div>
                  <div className="flex justify-between">
                    <p
                      className={`${
                        Math.floor(
                          parseFloat(graphData?.game4?.totalSubscaleAverage)
                        ) === 1 &&
                        "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                      }`}
                    >
                      1
                    </p>
                    <p
                      className={`${
                        Math.floor(
                          parseFloat(graphData?.game4?.totalSubscaleAverage)
                        ) === 2 &&
                        "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                      }`}
                    >
                      2
                    </p>
                    <p
                      className={`${
                        Math.floor(
                          parseFloat(graphData?.game4?.totalSubscaleAverage)
                        ) === 3 &&
                        "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                      }`}
                    >
                      3
                    </p>
                    <p
                      className={`${
                        Math.floor(
                          parseFloat(graphData?.game4?.totalSubscaleAverage)
                        ) === 4 &&
                        "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                      }`}
                    >
                      4
                    </p>
                    <p
                      className={`${
                        Math.floor(
                          parseFloat(graphData?.game4?.totalSubscaleAverage)
                        ) === 5 &&
                        "bg-cyan-500 text-white p-1 h-8 w-8 rounded-full"
                      }`}
                    >
                      5
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-left text-3xl pb-2">Interpretation</h3>
                <ol className="text-left list-decimal ml-4">
                  <li>
                    They may notice their thoughts, feelings, and surroundings
                    intermittently, but it's not a consistent or frequent
                    occurrence. They might have moments where they are more
                    attentive and observant, but they also experience periods
                    where they are less engaged or distracted.
                  </li>
                  <li>
                    They may notice their thoughts, feelings, and surroundings
                    intermittently, but it's not always consistent or sustained.
                  </li>
                  <li>
                    They can observe their experiences without excessive
                    criticism or harsh judgment, but it's not consistently
                    maintained.
                  </li>
                  <li>
                    They can maintain a sense of detachment or their composure
                    in some situations, but it's not consistently maintained.
                  </li>
                </ol>
              </div>
            </div>
            <div className="pt-10 text-left">
              <h4 className="text-3xl pb-1">Tips:</h4>
              <p>
                Enhancing mindfulness involves engaging in practices that
                cultivate awareness, attention, and a non-judgmental presence in
                daily life. Here are activities and exercises that can
                contribute to improving someone's mindfulness behavior :
              </p>
              <div className="grid grid-cols-2 gap-4 pt-8">
                <div>
                  <p className="font-semibold">Mindful Breating</p>
                  <p>
                    Focus on the sensation of breath, inhaling and exhaling.
                    This helps anchor attention to the present moment.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Mindful Stretching or Yoga</p>
                  <p>
                    Incorporate mindful movement into your routine, such as yoga
                    or stretching exercises. Pay attention to the sensations in
                    your body as you move.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Gratitude Journaling</p>
                  <p>
                    Keep a gratitude journal where you regularly write down
                    things you are thankful for. This promotes positive
                    awareness and shifts focus to the present moment.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Loving Kindness Meditation</p>
                  <p>
                    Practice loving-kindness meditation by directing positive
                    thoughts and well-wishes toward yourself and others. This
                    cultivates compassion and empathy
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-20">
            <h3 className="text-5xl pb-5 pl-10">Attention & Working Memory</h3>
            <div className="">
              <div className="grid grid-cols-2">
                <h3 className="text-left text-3xl">
                  Result : {game5.totalPoints} PTS
                </h3>
                <h3 className="text-left text-3xl">
                  Interpretation : {game5.interpretation}
                </h3>
              </div>
              <div className="py-10">
                <div className=" mt-5 flex justify-center">
                  {graphData?.game5?.totalPoints <= 2 && (
                    <img src={g51} className="w-1/2" />
                  )}
                  {graphData?.game5?.totalPoints > 2 &&
                    graphData?.game5?.totalPoints <= 4 && (
                      <img src={g52} className="w-1/2" />
                    )}
                  {graphData?.game5?.totalPoints > 4 &&
                    graphData?.game5?.totalPoints <= 6 && (
                      <img src={g53} className="w-1/2" />
                    )}
                  {graphData?.game5?.totalPoints > 6 &&
                    graphData?.game5?.totalPoints <= 8 && (
                      <img src={g54} className="w-1/2" />
                    )}
                  {graphData?.game5?.totalPoints > 8 &&
                    graphData?.game5?.totalPoints <= 10 && (
                      <img src={g55} className="w-1/2" />
                    )}
                </div>
              </div>
            </div>
            <div className="pt-10 text-left">
              <h4 className="text-3xl pb-1">Tips:</h4>
              <p>
                Improving attention and working memory involves engaging in
                activities and exercises that challenge and enhance these
                cognitive functions. Here are some activities that can help
                improve someone's attention and working memory:
              </p>
              <div className="grid grid-cols-2 gap-4 pt-8">
                <div>
                  <p className="font-semibold">Mindfulness Meditation</p>
                  <p>
                    Practicing mindfulness meditation, such as focused attention
                    or mindful breathing, helps train the mind to stay present
                    and resist distractions.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Sudoku</p>
                  <p>
                    Solve Sudoku puzzles to challenge and improve working memory
                    and attention to detail.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Reading Allowed</p>
                  <p>
                    Read passages or articles aloud, emphasizing comprehension
                    and retention of information. This engages both auditory and
                    visual working memory.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Chess</p>
                  <p>
                    Play chess, a strategic game that requires sustained
                    attention, planning, and working memory to anticipate
                    opponents' moves.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Mnemonic Technique</p>
                  <p>
                    Learn mnemonic techniques to improve memory encoding and
                    retrieval. Techniques like creating acronyms or
                    visualization can enhance working memory.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Digit Span Exercise</p>
                  <p>
                    Practice digit span exercises by trying to remember and
                    repeat sequences of numbers. Gradually increase the length
                    of the sequences to challenge working memory capacity.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Regular Physics Exercise</p>
                  <p>
                    Engage in regular physical exercise, as it has been linked
                    to improved cognitive function, including attention and
                    working memory.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Puzzle Games</p>
                  <p>
                    Play strategy-based puzzle games, such as Tetris which
                    challenges the mind and improves attention and spatial
                    working memory.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDetails;
