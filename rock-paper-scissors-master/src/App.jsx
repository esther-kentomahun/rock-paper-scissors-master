import { useState } from "react";
import Header from "./components/Header";
import GameBoard from "./components/GameBoard";
import RulesModal from "./components/RuleModal";

function App() {

  const [score, setScore] = useState(0);
  const [isRulesOpen, setIsRulesOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,hsl(214,47%,23%),hsl(237,48%,15%))] px-6 py-8">
      <div className="max-w-xl mx-auto">
        <Header score={score} />
        <GameBoard setScore={setScore} />
        {/* RULES BUTTON */}
        <button
          onClick={() => setIsRulesOpen(true)}
          className="fixed bottom-12 right-6 sm:bottom-8 sm:right-8 rounded-lg border-2 border-white px-8 py-2 text-xs font-bold tracking-widest text-white">
          RULES
        </button>
        {/* RULES MODAL */}
        {isRulesOpen && (
          <RulesModal onClose={() => setIsRulesOpen(false)} />
        )}
      </div>
    </main>
  );
}
export default App;