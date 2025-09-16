import { useState } from "react";
import GameOver from "./components/gameover"
import Questions from "./components/questioncards"
import Start from "./components/start"
import type { GameState } from "./type/quiz";
import { QUESTIONS } from "./data/questions";

function App() {
  const [gamestate, setGameState] = useState<GameState>("start");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setSCore] = useState<number>(0);

  const handleStart = () =>{
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setGameState("playing");

  }


  const handleAnswer = (index: number): void =>{
    setSelectedAnswer(index);
    const isCorrect = index === QUESTIONS[currentQuestion].correct;

      if(isCorrect) {
        setSCore((prev) => prev+1);
      }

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
          <div className="mt-6 text-center text-gray-600">
            Score: {score} / {QUESTIONS.length}
          </div>
        </div>
      )}
      {gamestate === "end" && <GameOver score={score} totalQuestions={QUESTIONS.length} onRestart={handleStart}/>}
    </div>
   </div>
  )
}

export default App
