'use client';
import { useState } from 'react'

import { TheWholeThing } from './dates';



export default function Calendar() {


    
    const [CalendarYear, setCalendarYear] = useState(2026)
    const [CalendarMonth, setCalendarMonth] = useState(1)

    return (
        <div className="bg-white w-screen h-screen flex items-center justify-center pt-20">
            <div className="bg-blue-200 w-5/6 h-5/6">
                
                {TheWholeThing.filter(date => date.year === CalendarYear && date.month === CalendarMonth).map((date, index) => (
                    <div key={index} className="">
                        Test
                    </div>
                ))}
            </div>
        </div>
    );
}


