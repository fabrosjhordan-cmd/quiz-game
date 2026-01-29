import { ClipboardList, Play } from "lucide-react";
import { useEffect } from "react";

interface StartProps {
    onStart: () => void;
    name: string;
    setName: React.Dispatch<React.SetStateAction<string>>;
    setIsScoresOpen: React.Dispatch<React.SetStateAction<boolean>>;
    isScoresOpen: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>
}
export default function Start({onStart, setIsScoresOpen, isScoresOpen, name, setName, setLoading} : StartProps) {   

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

  return (
   <div className="text-center p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Coding Quiz Game
        </h1>
        <p className="text-gray-600 mb-8">Testing your programming knowledge.</p>
        <form>
            <div className="mb-8">
                <h2 className="font-medium">Player Name</h2>
                <input type="text" onChange={(e)=>setName(e.target.value)} value={name}className="border border-gray-800/40 rounded-lg px-2 py-1" placeholder="Set name..." required />
            </div>
        </form>
        <div className="flex flex-row items-center justify-center gap-4">
            <div>
                <button onClick={onStart} className={`flex items-center px-6 py-3 text-white font-bold rounded-md ${name.trim() === '' ? 'bg-blue-600/80' : 'bg-blue-600'}`} disabled={name.trim() === '' ? true : false}>  
                <Play className="w-5 h-5 mr-2"  />
                Start Quiz
                </button>
            </div>
            <div>
                <button onClick={ScoreBoard} className="flex items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-md hover:cursor-pointer">  
                <ClipboardList className="w-5 h-5 mr-2" />
                {isScoresOpen ? 'Hide Scores' : 'Show Scores'}
                </button>
            </div>
        </div>
   </div>
  )
}
