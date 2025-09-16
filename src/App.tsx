import { useEffect, useState } from "react";
import GameOver from "./components/gameover"
import Questions from "./components/questioncards"
import Start from "./components/start"
import type { GameState } from "./type/quiz";
import { QUESTIONS } from "./data/questions";
import Timer from "./components/timer";

function App() {
  const [gamestate, setGameState] = useState<GameState>("start");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [questionaire, setQuestionaire] = useState<any>([]);
  const [score, setSCore] = useState<number>(0);
  const [timeleft, settimeleft] = useState<number>(10);

  useEffect(() => {
    let timer: number;
    if(gamestate==="playing" && timeleft > 0){
      timer = setInterval(()=>{
        settimeleft((prev)=> prev - 1);
      }, 1000)
    }
    else if(timeleft === 0 && gamestate === "playing"){
      setGameState("end");
    }
    return () => clearInterval(timer);
  }, [timeleft, gamestate])
  

  const handleStart = () =>{
    const randomize = [...QUESTIONS].sort(()=>0.5 - Math.random());
    const selectedQuestionaire = randomize.slice(0,5);
    setQuestionaire(selectedQuestionaire);
    setGameState("playing");
    settimeleft(10)
    setCurrentQuestion(0);
    setSCore(0);
    setSelectedAnswer(null);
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
          <Timer timeleft={timeleft}/>
          <Questions 
          
          question={questionaire[currentQuestion]} 
          onAnswerSelect={handleAnswer}
          selectedAnswer={selectedAnswer}
          totalQuestion = {questionaire.length}
          currentQuestion = {currentQuestion}
          />
          <div className="mt-6 text-center text-gray-600">
            Score: {score} / {questionaire.length}
          </div>
        </div>
      )}
      {gamestate === "end" && <GameOver score={score} totalQuestions={questionaire.length} onRestart={handleStart}/>}
    </div>
   </div>
  )
}

export default App
