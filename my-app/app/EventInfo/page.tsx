'use client'
import Link from "next/link"
import ConstructionTape from "@/app/Components/constructionTape";



export default function EventInfo() {

    return (
        <div className="bg-white h-screen w-screen overflow-y-hidden pt-22 px-10">
             <ConstructionTape/>
            <div className="w-full h-1/8 flex justify-center items-center text-black text-6xl">
                Speech and Debate Events:
            </div>
            <div className="bg-green-200 rounded-4xl shadow-lg w-full h-1/3 mt-10">
                <h1 className="text-black text-3xl flex items-center justify-center pt-4 my-2">
                    IE Events
                </h1>
                <div className="flex justify-between gap-4 px-4 h-1/4 my-4 w-full">
                    <Link 
                        href="/EventInfo/IE/OO" 
                        className='eventGrid'
                    >
                        Original Oratory
                    </Link>
                    <Link 
                        href="/EventInfo/IE/DI" 
                        className='eventGrid'
                    >
                        Dramatic Interpretation
                    </Link>
                    <Link 
                        href="/EventInfo/IE/DUO" 
                        className='eventGrid'
                    >
                        DUO Interpretation
                    </Link>
                    <Link 
                        href="/EventInfo/IE/HI" 
                        className='eventGrid'
                    >
                        Humorous Interpretation
                    </Link>
                    <Link 
                        href="/EventInfo/IE/INFO" 
                        className='eventGrid'
                    >
                        Informative Speaking
                    </Link>
                </div>
                <div className="flex justify-center h-1/4 my-4 w-full">
                    <div className="flex justify-between gap-4 px-4 h-full w-4/5">
                        <Link 
                            href="/EventInfo/IE/POE" 
                            className='eventGrid'
                        >
                            Poetry
                        </Link>
                        <Link 
                            href="/EventInfo/IE/POI" 
                            className='eventGrid'
                        >
                            Oral Interpretation
                        </Link>
                        <Link 
                            href="/EventInfo/IE/STO" 
                            className='eventGrid'
                        >
                            Storytelling
                        </Link>
                        <Link 
                            href="/EventInfo/IE/Extempt" 
                            className='eventGrid'
                        >
                            Extemporaneous Speaking
                        </Link>
                        
                    </div>
                </div>
            </div>
            <div className="bg-green-200 rounded-4xl shadow-lg w-full h-1/4 mt-10">
                <h1 className="text-black text-3xl flex items-center justify-center pt-4 my-2">
                    Debate Events
                </h1>
                <div className="flex justify-between gap-4 px-4 h-1/3 my-4 w-full">
                    <Link 
                        href="/EventInfo/Debate/LD" 
                        className='eventGrid'
                    >
                        Lincoln-Douglas
                    </Link>
                    <Link 
                        href="/EventInfo/Debate/PF" 
                        className='eventGrid'
                    >
                        Public-Forum
                    </Link>
                    <Link 
                        href="/EventInfo/Debate/Policy" 
                        className='eventGrid'
                    >
                        Policy
                    </Link>
                    <Link 
                        href="/EventInfo/Debate/Congress" 
                        className='eventGrid'
                    >
                        Congress
                    </Link>
                </div>
            </div>
        </div>
    );
}