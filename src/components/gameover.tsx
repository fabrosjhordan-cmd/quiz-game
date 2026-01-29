import { ClipboardList, Pencil, RotateCcw, Trophy } from 'lucide-react'
import { useEffect } from 'react';
import type { GameState } from '../type/quiz';
import type { Scores } from '../App';

interface GameOverProps {
  onRestart: () => void;
  score: number;
  totalQuestions: number;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>
  setGameState: React.Dispatch<React.SetStateAction<GameState>>
  isScoresOpen: boolean;
  setIsScoresOpen: React.Dispatch<React.SetStateAction<boolean>>
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
}

export default function GameOver({onRestart, score, totalQuestions, name, setName, setGameState, isScoresOpen, setIsScoresOpen, setLoading}: GameOverProps) {
  useEffect(()=>{
    setName(name);
  },[])

  const ScoreBoard = ()=>{
    if(isScoresOpen){
        setIsScoresOpen(false)
    }else{
        setLoading(true);
        setTimeout(()=>{
            setIsScoresOpen(true);
            setLoading(false);
        }, 1500)
    }
  }

  const percentage = Math.round((score / totalQuestions) * 100);
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <Trophy className='w-16 h-16 mx-auto text-yellow-500 mb-4 '/>
      <p className='text-lg text-gray-600'>
        Final Score: {score}/{totalQuestions}
      </p>
      <p className='mt-2 text-gray-500'>({percentage}% correct)</p>
      <div className='flex flex-row w-full gap-2 px-4 mb-2 mt-2'>
        <button 
        onClick={onRestart}
        className='w-full flex items-center justify-center gap-2 px-2 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition:colors'>
          <RotateCcw size={16} /> Play Again
        </button>
        <button 
        onClick={()=>setGameState('start')}
        className='w-full px-2 py-2 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition:colors'>
          <Pencil size={16}/>
          Rename 
        </button>
      </div>
      <div className='w-full px-4'>
      <button onClick={ScoreBoard} className='w-full px-2 py-2 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition:colors'>
          <ClipboardList size={16} />
          Show Scores 
        </button>
      </div>
    </div>
  )
}
