'use client';
import { useState } from 'react'

import { TheWholeThing } from './dates';
import { collection, addDoc } from '@firebase/firestore';
import { db } from '@/firebase';
import { error } from 'node:console';

interface test {
    name: string,
    event: string
}

export default function Calendar() {


    const [CalendarYear, setCalendarYear] = useState(2026)
    const [CalendarMonth, setCalendarMonth] = useState(7)
    const [otherTest, setOtherTest] = useState<test>(
        {
            name:"hzxyhn",
            event:"ghtdxnyfhc"
        }
    )


    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        alert("it did stufffff");

        try {
            await addDoc(collection(db, 'test'), otherTest);
            alert("Uploaded");
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("everybody panic");
        };
    };

    return (
        <div className="bg-white w-screen h-full pt-20">
            <button
                className="bg-red-100 w-screen h-1/3 flex justify-center items-center text-black"
                onClick={() => setCalendarMonth(CalendarMonth+1)}
            >
                Next
            </button>
            <button
                className="bg-red-100 w-screen h-1/3 flex justify-center items-center text-black"
                onClick={() => setCalendarMonth(CalendarMonth-1)}
            >
                Previous
            </button>
            <form
                onSubmit={handleSubmit}
                onKeyDown={(e) => {
                    if (e.key === "Enter") e.preventDefault();
                }}
            >
                <div>
                    The form woah
                </div>
                <button
                    type="submit"
                    className="text-black"
                >
                    the button
                </button>
            </form>
            <div className="w-screen h-screen flex items-center justify-center">
                <div className="bg-blue-200 w-5/6 h-full grid grid-cols-7">
                    {TheWholeThing.filter(date => date.day.getFullYear() === CalendarYear && date.day.getMonth() === CalendarMonth).map((date, index) => (
                        <div key={index} className={`bg-green-100 h-full w-full flex justify-center items-center text-black col-start-${date.day.getDay() + 1}`}>
                            <div className="bg-red-100 w-9/10 h-9/10 rounded-2xl p-2">
                                {date.day.getDate()}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
        </div>
    );


}


