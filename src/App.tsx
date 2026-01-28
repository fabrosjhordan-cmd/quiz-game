import { useEffect, useState } from "react";
import GameOver from "./components/gameover"
import Questions from "./components/questioncards"
import Start from "./components/start"
import type { GameState } from "./type/quiz";
import { QUESTIONS } from "./data/questions";
import Timer from "./components/timer";

type Scores = {
  name: string
  score: number
}

function App() {
  const [gamestate, setGameState] = useState<GameState>("start");
  const [name, setName] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [questionaire, setQuestionaire] = useState<any>([]);
  const [score, setSCore] = useState<number>(0);
  const [timeleft, settimeleft] = useState<number>(30);

  const [listOfScores, setListOfScores] = useState<Scores[]>(() =>{
    const storedScores = localStorage.getItem('scores');
    return storedScores ? JSON.parse(storedScores) : [];
  })

  useEffect(()=>{
    localStorage.setItem('scores', JSON.stringify(listOfScores));
    // console.log(listOfScores);
  }, [listOfScores])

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
    if(gamestate === 'end'){
      setListOfScores(prev => [...prev, {name, score}]);
    }
    return () => clearInterval(timer);
    
  }, [timeleft, gamestate])

  const showScores = () =>{
    // return <div>{storeScores.map}</div>
  }

  const handleStart = () =>{
    const randomize = [...QUESTIONS].sort(()=>0.5 - Math.random());
    const selectedQuestionaire = randomize.slice(0,5);
    setQuestionaire(selectedQuestionaire);
    setGameState("playing");
    settimeleft(30)
    setCurrentQuestion(0);
    setSCore(0);
    setSelectedAnswer(null);
  }

  const handleAnswer = (index: number): void =>{
    setSelectedAnswer(index);
    const isCorrect = index === questionaire[currentQuestion].correct;

      if(isCorrect) {
        setSCore((prev) => prev+1);
      }

      setTimeout(() => {
        if(currentQuestion < questionaire.length -1){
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
      {gamestate === "start" && <Start onStart={handleStart} showScores={showScores} name={name} setName={setName} /> }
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
          <div className=" flex items-center justify-between mt-6 text-gray-700 px-4">
            <div>
              Player Name: {name}
            </div>
            <div className="">
              Score: {score} / {questionaire.length}
            </div>
          </div>
          <button onClick={()=>setGameState('start')} className="w-full py-2 border rounded-xl mt-2 bg-blue-700 text-white hover:bg-blue-600 hover:cursor-pointer">Restart</button>
        </div>
      )}
      {gamestate === "end" && <GameOver name={name} setName={setName} score={score} totalQuestions={questionaire.length} onRestart={handleStart} setGameState={setGameState}/>}
    </div>
   </div>
  )
}

export default App
