'use client';
import React, { TextareaHTMLAttributes } from 'react';

import { collection, addDoc, query, where, getDocs, DocumentData } from '@firebase/firestore';
import { db } from '@/firebase';

import { InfoData } from '@/app/Calendar/page'

interface tournamentSubmit {
    startDate: string;
    endDate?: string;
    submitDate: string;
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
            submitDate: "",
            name: "",
            locationVar: "",
            locationNovice: "",
            confirmed: false,
            other: ""
        })

    //React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>


    //fix dates being one day behind when submiting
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
            await addDoc(collection(db, 'Tournament Info'), tournamentInput);
            alert("Uploaded");
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("everybody panic");
        };

        setTournamentInput({
            startDate: "",
            endDate: "",
            submitDate: "",
            name: "",
            locationVar: "",
            locationNovice: "",
            confirmed: false,
            other: ""
        })
    };

    const [InfoInput, setInfoInput] = React.useState<InfoData>({
        title: "",
        text: ""
    })


    const handleInfoSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        alert("it did stufffff");

        try {
            await addDoc(collection(db, 'General Info'), InfoInput);
            alert("Uploaded");
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("everybody panic");
        };

        setInfoInput({
            title: "",
            text: ""
        })
    };

    const handleInfoChange = (e : any) => {
        const {name, value, type, checked} = e.target;

        setInfoInput((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    return (
        <div className='h-full w-screen bg-white'>
            <div className='mt-25'>
                <form
                    onSubmit={handleSubmit}
                    >
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div className='mb-4'>
                            Date of the first day of the tournament
                        </div>
                        <input
                            type='date'
                            name="startDate"
                            value={tournamentInput.startDate}
                            onChange={handleChange}
                        >
                        </input>
                    </div>
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div className='mb-4'>
                            When do you have to be signed up by to go
                        </div>
                        <input
                            type='date'
                            name="submitDate"
                            value={tournamentInput.submitDate}
                            onChange={handleChange}
                        >
                        </input>
                    </div>
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div>
                            Name of Tournament (if there is one)
                        </div>
                        <textarea
                            name="name"
                            value={tournamentInput.name}
                            onChange={handleChange}
                            className='relative w-full h-1/6 bg-blue-100 m-2 text-black border-2 border-black'
                        ></textarea>
                    </div>
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div>
                            Location of Varsity Tournament (if there is one)
                        </div>
                        <textarea
                            name="locationVar"
                            value={tournamentInput.locationVar}
                            onChange={handleChange}
                            className='relative w-full h-1/6 bg-blue-100 m-2 text-black border-2 border-black'
                        ></textarea>
                    </div>
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div>
                            Location of Novice Tournament (if there is one)
                        </div>
                        <textarea
                            name="locationNovice"
                            value={tournamentInput.locationNovice}
                            onChange={handleChange}
                            className='relative w-full h-1/6 bg-blue-100 m-2 text-black border-2 border-black'
                        ></textarea>
                    </div>
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        Is the tournament confirmed? 
                        <input
                            name="confirmed"
                            type='checkbox'
                            checked={tournamentInput.confirmed}
                            onChange={handleChange}
                            className='mx-4'
                        >
                        </input>
                    </div>
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div>
                            Other notable info about the tournament (if there is some)
                        </div>
                        <textarea
                            name="other"
                            value={tournamentInput.other}
                            onChange={handleChange}
                            className='relative w-full h-1/6 bg-blue-100 m-2 text-black border-2 border-black'
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className='shadow-lg p-2 m-5 rounded-lg text-black'
                    >
                        submit
                    </button>
                </form>
            </div>
            <div className='mt-25'>
                <form
                    onSubmit={handleInfoSubmit}
                    >
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div>
                            Title of notice
                        </div>
                        <textarea
                            name="title"
                            value={InfoInput.title}
                            onChange={handleInfoChange}
                            className='relative w-full h-1/6 bg-blue-100 m-2 text-black border-2 border-black'
                        ></textarea>
                    </div>
                    <div className="shadow-lg p-2 m-5 rounded-lg text-black">
                        <div>
                            Text of notice
                        </div>
                        <textarea
                            name="text"
                            value={InfoInput.text}
                            onChange={handleInfoChange}
                            className='relative w-full h-1/6 bg-blue-100 m-2 text-black border-2 border-black'
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className='shadow-lg p-2 m-5 rounded-lg text-black'
                    >
                        submit
                    </button>
                </form>
            </div>
        </div>
    );

};