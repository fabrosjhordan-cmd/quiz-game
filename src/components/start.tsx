import { ClipboardList, Play } from "lucide-react";

interface StartProps {
    onStart: () => void;
    showScores: () => void;
    name: string;
    setName: React.Dispatch<React.SetStateAction<string>>;
}
export default function Start({onStart, showScores, name, setName} : StartProps) {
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
                <button onClick={onStart} className="flex items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-md hover:cursor-pointer" disabled={name.trim() === '' ? true : false}>  
                <Play className="w-5 h-5 mr-2"  />
                Start Quiz
                </button>
            </div>
            <div>
                <button onClick={showScores} className="flex items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-md hover:cursor-pointer">  
                <ClipboardList className="w-5 h-5 mr-2" />
                Scores
                </button>
            </div>
        </div>
   </div>
  )
}
