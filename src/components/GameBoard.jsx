import { useState } from "react";
function GameBoard({ setScore }) {

    const [playerChoice, setPlayerChoice] = useState(null);
    const [computerChoice, setComputerChoice] = useState(null);
    const [isRevealing, setIsRevealing] = useState(false);
    const [result, setResult] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const choices = ["rock", "paper", "scissors"];

    const handlePlayerChoice = (choice) => {
        setPlayerChoice(choice);
        setComputerChoice(null);
        setResult(null);
        setIsRevealing(true);
        setShowResult(false);
        const randomIndex = Math.floor(Math.random() * choices.length);
        const computerSelection = choices[randomIndex];
        setTimeout(() => {
            setComputerChoice(computerSelection);
            const gameResult = determineWinner(choice, computerSelection);
            setResult(gameResult);
            if (gameResult === "win") {
                setScore((prevScore) => prevScore + 1);
            }
            setIsRevealing(false);
            // Display the result after the computer's choice
            setTimeout(() => {
            setShowResult(true);
        }, 700);
    }, 1500);
    };
    const determineWinner = (player, computer) => {
        if (player === computer) {
            return "draw";
        }
        if (
            (player === "rock" && computer === "scissors") ||
            (player === "paper" && computer === "rock") ||
            (player === "scissors" && computer === "paper")
        ) {
           return "win";
        }
        return "lose";
    };

    const handlePlayAgain = () => {
        setPlayerChoice(null);
        setComputerChoice(null);
        setResult(null);
        setIsRevealing(false);
        setShowResult(false);
    };

    return (
        <div>
            {!playerChoice ? (
                <div className="relative mx-auto mt-16 aspect-square w-[288px] sm:w-[340px] md:w-[384px]">
                    {/* TRIANGLE CONNECTOR */}
                    <img src="/images/bg-triangle.svg" alt=""
                        className="absolute left-1/2 top-10 z-0 w-76 -translate-x-1/2"
                    />
                    {/* PAPER */}
                    <button onClick={() => handlePlayerChoice("paper")}
                        className="absolute left-0 top-0 z-10 flex h-32 w-32 md:w-44 md:h-44 items-center justify-center rounded-full border-[12px] md:border-[24px] border-[#4664f4] bg-white shadow-[inset_0_5px_0_#d7d7d7,0_5px_0_#2945c3] md:shadow-[inset_0_12px_0_#d7d7d7,0_10px_0_#2945c3]">
                        <img src="/images/icon-paper.svg" alt="Paper" />
                    </button>
                    {/* SCISSORS */}
                    <button onClick={() => handlePlayerChoice("scissors")}
                        className="absolute right-0 top-0 z-10 flex h-32 w-32 md:w-44 md:h-44 items-center justify-center rounded-full border-[12px] md:border-[24px] border-[#eca719] bg-white shadow-[inset_0_5px_0_#d7d7d7,0_7px_0_#c76c16] md:shadow-[inset_0_12px_0_#d7d7d7,0_10px_0_#c76c16]">
                        <img src="/images/icon-scissors.svg" alt="Scissors" />
                    </button>
                    {/* ROCK */}
                    <button onClick={() => handlePlayerChoice("rock")}
                        className="absolute z-10 bottom-0 left-1/2 flex h-32 w-32 md:w-44 md:h-44 -translate-x-1/2 items-center justify-center rounded-full border-[12px] md:border-[24px] border-[#dc3654] bg-white shadow-[inset_0_5px_0_#d7d7d7,0_7px_0_#9d1634] md:shadow-[inset_0_12px_0_#d7d7d7,0_10px_0_#9d1634]">
                        <img src="/images/icon-rock.svg" alt="Rock" />
                    </button>
               </div>
            ):(
                <div>
                    <div className="mt-16 grid grid-cols-2 items-center gap-x-4 gap-y-10 md:grid-cols-[1fr_auto_1fr] md:gap-8">
                        {/* PLAYER'S CHOICE */}
                        <div className="flex flex-col items-center gap-10 md:col-start-1 md:row-start-1">
                            <h3 className="order-2 text-xs font-bold tracking-widest text-white sm:text-sm md:order-1 md:text-base md:tracking-[2px]">
                                YOU PICKED
                            </h3>
                        <div className="relative order-1 md:order-2">
                            {showResult && result === "win" && (
                                <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 shadow-[0_0_0_40px_rgba(255,255,255,0.035),0_0_0_85px_rgba(255,255,255,0.025),0_0_0_130px_rgba(255,255,255,0.015)] md:h-52 md:w-52"></div>
                            )}
                            <div className={`relative z-10 flex h-32 w-32 items-center justify-center rounded-full border-[12px] md:border-[24px] bg-white md:h-48 md:w-48
                                ${playerChoice === "paper" ? "border-[#4664f4] shadow-[inset_0_5px_0_#d7d7d7,0_6px_0_#2945c3] md:shadow-[inset_0_12px_0_#d7d7d7,0_10px_0_#2945c3]" :
                                playerChoice === "scissors" ? "border-[#eca719] shadow-[inset_0_5px_0_#d7d7d7,0_6px_0_#c76c16] md:shadow-[inset_0_12px_0_#d7d7d7,0_10px_0_#c76c16]" :
                                "border-[#dc3654] shadow-[inset_0_5px_0_#d7d7d7,0_6px_0_#9d1634] md:shadow-[inset_0_12px_0_#d7d7d7,0_10px_0_#9d1634]"}`}>
                                <img src={`/images/icon-${playerChoice}.svg`} alt={playerChoice} />
                            </div>
                        </div>
                    </div>
                    {/* COMPUTER'S CHOICE */}
                    <div className="flex flex-col items-center gap-10 md:col-start-3 md:row-start-1">
                        <h3 className="order-2 text-xs font-bold tracking-widest text-white sm:text-sm md:order-1 md:text-base md:tracking-[2px]">
                            THE HOUSE PICKED
                        </h3>
                        {isRevealing || !computerChoice ? (
                            <div className="order-1 md:order-2 h-32 w-32 rounded-full bg-[#17223e] md:h-44 md:w-44"></div>
                        ) : (
                            <div className="relative order-1 md:order-2">
                                {/* COMPUTER WINNER RIPPLE */}
                                {showResult && result === "lose" && (
                                    <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 shadow-[0_0_0_40px_rgba(255,255,255,0.035),0_0_0_85px_rgba(255,255,255,0.025),0_0_0_130px_rgba(255,255,255,0.015)] md:h-52 md:w-52"></div>
                                )}
                                {/* COMPUTER'S SELECTED CIRCLE */}
                                <div className={`relative z-10 flex h-32 w-32 items-center justify-center rounded-full border-[12px] md:border-[24px] bg-white md:h-48 md:w-48
                                    ${computerChoice === "paper"
                                    ? "border-[#4664f4] shadow-[inset_0_5px_0_#d7d7d7,0_6px_0_#2945c3] md:shadow-[inset_0_12px_0_#d7d7d7,0_8px_0_#2945c3]"
                                    : computerChoice === "scissors"
                                    ? "border-[#eca719] shadow-[inset_0_5px_0_#d7d7d7,0_6px_0_#c76c16] md:shadow-[inset_0_12px_0_#d7d7d7,0_8px_0_#c76c16]"
                                    : "border-[#dc3654] shadow-[inset_0_5px_0_#d7d7d7,0_6px_0_#9d1634] md:shadow-[inset_0_12px_0_#d7d7d7,0_8px_0_#9d1634]"
                                }`}>
                                    <img src={`/images/icon-${computerChoice}.svg`} alt={computerChoice} />
                                </div>
                            </div>
                        )}
                    </div>
                    {/* RESULT */}
                    {showResult && (
                        <div className="col-span-2 whitespace-nowrap text-center text-white md:col-span-1 md:col-start-2 md:row-start-1">
                            <h2 className="text-4xl font-bold md:text-5xl">
                                {result === "win" ? "YOU WIN"
                                : result === "lose" ? "YOU LOSE"
                                : "DRAW"}
                            </h2>
                            <button onClick={handlePlayAgain}
                                className="mt-5 whitespace-nowrap rounded-lg bg-white px-12 py-4 text-sm font-bold tracking-widest text-[#3b4262] transition hover:text-red-400">
                                PLAY AGAIN
                            </button>
                        </div>
                    )}
                </div>
            </div>
            )}
        </div>
    );
}

export default GameBoard;