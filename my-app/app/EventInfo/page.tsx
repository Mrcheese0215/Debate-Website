'use client'
import Link from "next/link"




export default function EventInfo() {

    return (
        <div className="bg-white h-screen w-screen pt-22 px-10">
            <div className="bg-blue-200 w-full h-1/8 flex justify-center items-center text-black text-6xl">
                Speech and Debate Events:
            </div>
            <div className="bg-red-200 rounded-lg w-full h-1/3 mt-10">
                <h1 className="text-black text-3xl flex items-center justify-center my-2">
                    IE Events
                </h1>
                <div className="grid grid-rows-2 grid-cols-4 gap-x-10 p-4 h-full w-full">
                    <Link 
                        href="/EventInfo/IE/OO" 
                        className='w-full h-1/2 bg-blue-200 flex items-center justify-center text-black'
                    >
                        Test
                    </Link>
                    
                    
                </div>
            </div>
            
        </div>
    );
}