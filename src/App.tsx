import { useState } from "react";
import GameOver from "./components/gameover"
import Questions from "./components/questioncards"
import Start from "./components/start"
import type { GameState } from "./type/quiz";
import { QUESTIONS } from "./data/questions";

function App() {
  const [gamestate, setGameState] = useState<GameState>("start");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0)

  const handleStart = () =>{
    setGameState("playing");  
  }

  const handleAnswer = (index: number): void =>{
    setSelectedAnswer(index);
      setTimeout(() => {
        if(currentQuestion < QUESTIONS.length -1){
          setCurrentQuestion((prev) => prev +1);
          setSelectedAnswer(null);
        }else{
          setGameState("end");
        }
      }, 1200);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
      {gamestate === "start" && <Start onStart={handleStart} /> }
      {gamestate === "playing" && (
        <div className="p-8">
          <Questions question={QUESTIONS[currentQuestion]} 
          onAnswerSelect={handleAnswer}
          selectedAnswer={selectedAnswer}
          totalQuestion = {QUESTIONS.length}
          currentQuestion = {currentQuestion}
          />
        </div>
      )}
      {gamestate === "end" && <GameOver />}
    </div>
   </div>
  )
}

export default App
