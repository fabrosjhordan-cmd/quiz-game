import { TimerIcon } from "lucide-react";

interface timerProps{
    timeleft: number;
}

export default function Timer({timeleft}: timerProps) {
  return (
    <div className="flex items-center justify-center space-x-2 text-2xl font-bold text-gray-700 mb-8">
        <TimerIcon className="w-6 h-6"/>
        <span>{timeleft}s</span>
    </div>
  )
}
