'use client';

import React from "react";
import { collection, addDoc, query, where, getDocs, DocumentData } from '@firebase/firestore';
import { db } from '@/firebase';
import { error } from 'node:console';
import { toQueryRef } from 'firebase/data-connect';
import { HiMiniXCircle, HiMiniCheckCircle} from "react-icons/hi2";

interface tournament {
    startDate: Date;
    endDate?: Date;
    submitDate?: Date;
    name?: string;
    locationVar?: string;
    locationNovice?: string;
    confirmed: boolean;
    other?: string;
}


/*/{
        startDate: new Date(2026, 10, 13),
        locationVar: "Rockhurst",
        locationNovice: "Pembroke Hill",
        confirmed: false,
        other: "Friday is IE's, Saturday is Debate"
    }/*/



function parseTournamentData(data : DocumentData): tournament {
    return {
        ...data,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate ?? ""),
        submitDate: new Date(data.submitDate ?? ""),        
        name: String(data.name ?? ""),
        locationVar: String(data.locationVar ?? ""),
        locationNovice: String(data.locationNovice ?? ""),        
        confirmed: Boolean(data.confirmed),
        other: String(data.other ?? "")
    };
}

export default function Tournaments() {
    const [tournamentData, setTournamentData] = React.useState<tournament[]>([]);

    
    const pullData = async () => {
        const tournamentSnapshot = await getDocs(collection(db, "Tournament Info"));
        const Tournaments: tournament[] = [];
        tournamentSnapshot.forEach((doc) => {
            Tournaments.push(parseTournamentData(doc.data()));
        })
        Tournaments.forEach(tournament => {
            tournament.startDate.setDate(tournament.startDate.getDate() + 1);
        })

        return {Tournaments};
    };


    React.useEffect(() => {
        const fetchData = async () => {
            const TournamentDocData = await pullData();

            const sortedTournamentData = TournamentDocData.Tournaments.slice().sort((a,b) => a.startDate.getTime() - b.startDate.getTime());
            
            setTournamentData(sortedTournamentData);
        };

        fetchData();
    })


    return (
        <div className="bg-white w-screen h-full pt-20">
            <div className='flex justify-center items-center'>
                <h1 className="text-green-600 font-extrabold text-6xl">
                    Tournaments
                </h1>
            </div>
            <div className='w-full h-[75vh] bg-white flex justify-center p-10'>
                <div className="bg-gray-100 h-full w-full rounded-4xl overflow-y-scroll p-6 drop-shadow-[0_10px_5px_rgba(50,50,50,.5)]">
                    {tournamentData.map((tournament, index) => (
                        <div
                            key={index}
                            className="w-full bg-white rounded-2xl p-2 m-2 shadow-lg"
                        >
                            <div className='flex items-center ml-2 h-6 mt-1'>
                                <h2 className='text-black text-lg font-bold'>
                                    {tournament.startDate.toDateString() + " - " +  new Date(tournament.startDate.getFullYear(), tournament.startDate.getMonth(), tournament.startDate.getDate()+1).toDateString()}
                                </h2>
                                {tournament.confirmed ? (<div className="relative flex items-center ml-3 mt-1 text-green-200 hover:text-green-500 transition-all duration-300 ease-linear cursor-pointer group">
                                    <HiMiniCheckCircle size="40" className='bg-gray-500 rounded-4xl'/>

                                    <span className='absolute w-auto ml-12 p-2 bg-green-300 rounded-md text-black font-mono font-bold min-w-max text-xs transition-all duration-200 scale-0 group-hover:scale-100'>
                                        Confirmed by Waterman
                                    </span>
                                </div>) : (<div className="relative flex items-center ml-3 mt-1 text-red-400 hover:text-red-600 transition-all duration-300 ease-linear cursor-pointer group">
                                    <HiMiniXCircle size="40" className='bg-gray-500 rounded-4xl'/>

                                    <span className='absolute w-auto ml-12 p-2 bg-red-400 rounded-md text-black font-mono font-bold min-w-max text-xs transition-all duration-200 scale-0 group-hover:scale-100'>
                                        Not Confirmed by Waterman
                                    </span>
                                </div>)}                               
                            </div>
                            <div className='ml-5'>
                                <h2 className='text-black pt-2'>
                                    {tournament.name}
                                </h2>
                                <div className='p-2 flex'>
                                    <h2 className='text-black font-bold mr-2'>
                                        Varsity: 
                                    </h2>
                                    <h2 className='text-black'>
                                        {tournament.locationVar}
                                    </h2>
                                </div>
                                <div className='flex'>
                                    <h2 className='text-black font-bold mx-2'>
                                        Novice: 
                                    </h2>
                                    <h2 className='text-black'>
                                        {tournament.locationNovice}
                                    </h2>
                                </div>
                                <h2 className='text-black text-lg font-bold py-2'>
                                    {
                                    /* instance of checks if the variable is a Date object and 
                                    isNaN checks if the value is a valid number (checks if date is an invalid date*/
                                    }
                                    {(tournament.submitDate instanceof Date && !isNaN(tournament.submitDate?.getTime())) ? ("Sign up by " + tournament.submitDate.toDateString())  : ""}
                                </h2>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="text-green-600 mx-10 mb-4 text-2xl font-bold">
                Sign Up Form
            </div>
            <div className="w-full h-full px-10 flex items-center justify-center">
                <iframe
                    src="https://docs.google.com/forms/d/e/1FAIpQLSefJw0S8uqgKPT5v_-HKKg9MI3QzPNRnP9dZ9PBWXYPXHNYmA/viewform?usp=send_form&usp=embed_facebook"
                    style={{
                        width: "100%",
                        height: "100vh", 
                    }}
                    className="w-full h-auto rounded-xl drop-shadow-[0_10px_5px_rgba(50,50,50,.5)]"
                    title="Staley Tournament Form"
                >

                </iframe>
            </div>
        </div>
)
}