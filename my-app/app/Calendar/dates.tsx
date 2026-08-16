'use client';

interface DateConstraints {
    day: Date,
    events: string[]
};

export const TheWholeThing : DateConstraints[] = [];
    const startDate = new Date(2026, 7, 1);

    const endDate = new Date(2026, 7, 31);
    endDate.setMonth(endDate.getMonth() + 1);

    for (
        let currentDate = startDate;
        currentDate <= endDate;
        currentDate.setDate(currentDate.getDate() + 1)
    ) {
        TheWholeThing.push({
            day: new Date(currentDate),
            events: []
        });
        console.log(currentDate);
    }



