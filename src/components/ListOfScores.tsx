import { useEffect, useState } from "react"
import type { Scores } from "../App"

type ScoreProps = {
    listOfScores: Scores[]
}

export const ListOfScores = ({listOfScores} : ScoreProps) =>{
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [active, setAcitve] = useState(0);
    const numberedPages : any[] = [];
    const sliceNumberedPages : any[] = [];

    const lastItemIndex = currentPage * itemsPerPage
    const firstItemIndex = lastItemIndex - itemsPerPage
    const totalPage = Math.ceil(listOfScores.length / itemsPerPage)
    const slicedScores = listOfScores.slice(firstItemIndex, lastItemIndex)

    // Slice the page if it exceeds 5 or 6
    for (let i : number = 1 ; i <= totalPage; ++i){
            numberedPages.push(i)
        }
    useEffect(()=>{
        setItemsPerPage(5);
    },[])
    return(
        <div className="flex flex-col h-full items-center text-center m-2 py-6 px-24 gap-2">
            <div>
                <h1 className="text-3xl font-semibold"></h1>
            </div>
            <div className="flex flex-row w-full items-center justify-between mb-4">
                <h1 className="font-semibold">Name</h1>
                <h2 className="font-semibold">Scores</h2>
            </div>
            {slicedScores.map((score: any, key: any)=>(
                <div key={key} className="flex flex-row w-full gap-2 justify-between items-center mb-2">
                    <div>
                        {score.name.trim() === '' && (
                            <h1>Anonymous</h1>
                        )}
                        {score.name}
                    </div>
                    <div className="border-b-[0.5px] border-gray-400 w-full"/>
                    <div>
                        {score.score}
                    </div>
                </div>
            ))
            }
            {/* Page */}
            <div className="flex flex-row items-center justify-center gap-2">
                <button className={`w-full border p-1 rounded-sm hover:bg-gray-300 ${active === 0 ? 'opacity-80 bg-gray-400' : ''}`}  disabled={active === 0 ? true : false}>Previous</button>
                <div className="flex flex-row w-full gap-2">
                {numberedPages.map((page, key)=>(
                    <button onClick={()=>{setAcitve(key),setCurrentPage(page)}} key={key} className={`border px-2 py-1 rounded-sm ${active === key ? 'bg-blue-400' : ''}`}>
                        {page}
                    </button>
                ))}
                </div>
                <button className={`w-full border p-1 rounded-sm hover:bg-gray-300 ${active === numberedPages.length-1 ? 'opacity-80 bg-gray-400' : ''}`} disabled={active === numberedPages.length-1 ? true : false}>Next</button>
            </div>
        </div>
    )


}