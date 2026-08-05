'use client';
import { useState } from 'react'

import { TheWholeThing } from './dates';



export default function Calendar() {


    
    const [CalendarYear, setCalendarYear] = useState(2026)
    const [CalendarMonth, setCalendarMonth] = useState(9)

    return (
        <div className="bg-white w-screen h-screen flex items-center justify-center pt-20">
            <div className="bg-blue-200 w-5/6 h-5/6">
                Test
                {TheWholeThing.filter(date => date.year === CalendarYear && date.month === CalendarMonth).map((date, index) => (
                    <div key={index} className="bg-green-100 h-10 w-10">
                        {date.day}
                    </div>
                ))}
            </div>
        </div>
    );
}


