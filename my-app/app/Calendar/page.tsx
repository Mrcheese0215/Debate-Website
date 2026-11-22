'use client';


export default function Calendar() {


    return (
        <div className="bg-white w-screen h-full pt-20">
            <div className='flex justify-center items-center'>
                <h1 className="text-black text-6xl">
                        Debate Calendar
                </h1>
            </div>
            <div className="w-full h-full p-6 flex items-center justify-center">
                <iframe
                    src="https://calendar.google.com/calendar/embed?src=bc2c64737bde4516edf3b8bb5a1919dc50529fd808398b8bc70e680f9487404b%40group.calendar.google.com&ctz=America%2FChicago"
                    style={{
                        width: "100%",
                        height: "100vh", 
                    }}
                    className="w-full h-auto border-4 border-black rounded-xl shadow-md"
                    title="Staley Debate Calendar"
                >
                </iframe>
            </div>
            
        </div>
    );


}


