'use cient';

import { useMemo } from 'react';
import DateConstraints from '@/app/Calendar/page'
import { Weekday } from 'react-day-picker';

interface DateConstraints {
    day: number,
    month: number,
    year: number,
    weekday: number,
    events: string[]
};

export const TheWholeThing : DateConstraints[] = [];
    const startDate = new Date();

    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1);

    for (
        let currentDate = startDate;
        currentDate <= endDate;
        currentDate = new Date(currentDate.getDate() + 1)
    ) {
        TheWholeThing.push({
            day: currentDate.getDate(),
            month: currentDate.getMonth(),
            year: currentDate.getFullYear(),
            weekday: currentDate.getDay(),
            events: []
        });
    }



