
function Header({ score }) {
  return (
        <header className="flex items-center justify-between border-2 border-[#60606f] rounded-xl p-4">
            {/* Game Logo */}
            <div>
                <img
                    src="/images/logo.svg"
                    alt="Rock Paper Scissors"
                    className="w-26"
                />
            </div>
            {/* Scoreboard */}
            <div className="bg-white rounded-lg px-7 py-3 text-center">
                <p className="text-[#2a46c0] text-xs font-bold tracking-widest">
                    SCORE
                </p>
                <h2 className="text-[#3b4363] text-4xl font-bold">{score}</h2>
            </div>
       </header>
    );
}
export default Header;
