'use client';
import React from 'react';

import { collection, addDoc, query, where, getDocs, DocumentData } from '@firebase/firestore';
import { db } from '@/firebase';

interface tournamentSubmit {
    startDate: string;
    endDate?: string;
    name?: string;
    locationVar?: string;
    locationNovice?: string;
    confirmed: boolean;
    other?: string;
};

export default function Submit() {
    
    const [tournamentInput, setTournamentInput] = React.useState<tournamentSubmit>({
            startDate: "",
            endDate: "",
            name: "",
            locationVar: "",
            locationNovice: "",
            confirmed: false,
            other: ""
        })

    const handleChange = (e : any) => {
        const {name, value, type, checked} = e.target;

        setTournamentInput((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };
    
    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
    
        alert("it did stufffff");
    
        try {
            await addDoc(collection(db, 'test'), tournamentInput);
            alert("Uploaded");
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("everybody panic");
        };
    };

    return (
        <div className='h-screen w-screen bg-white'>
            <div className='mt-25'>
                <form
                    onSubmit={handleSubmit}
                    >
                    <input
                        type='date'
                        value={tournamentInput.startDate}
                        onChange={handleChange}
                    >
                    </input>
                    <textarea
                        name="name"
                        value={tournamentInput.name}
                        onChange={handleChange}
                        className='relative h-1/6 bg-red-100 m-2 text-black border-2 border-black'
                    ></textarea>
                    <textarea
                        name="locationVar"
                        value={tournamentInput.locationVar}
                        onChange={handleChange}
                        className='relative h-1/6 bg-red-100 m-2 text-black border-2 border-black'
                    ></textarea>
                    <input
                        name="confirmed"
                        type='checkbox'
                        checked={tournamentInput.confirmed}
                        onChange={handleChange}
                    >
                    </input>
                    <button
                        type="submit"
                        className=''
                    >
                        submit
                    </button>
                </form>
            </div>
        </div>
    );

};