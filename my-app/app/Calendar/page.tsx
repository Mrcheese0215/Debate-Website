'use client';

import React from "react"

import { db } from '@/firebase';
import { collection, addDoc, query, where, getDocs, DocumentData } from '@firebase/firestore';

export interface InfoData {
    title: string;
    text: string;
  }
  
function parseInfoData(data : DocumentData): InfoData {
      return {
          ...data,
          title: String(data.title),
          text: String(data.text)
      };
  }

export default function Calendar() {

    const [InfoData, setInfoData] = React.useState<InfoData[]>([]);

    
    const pullData = async () => {
        const InfoSnapshot = await getDocs(collection(db, "General Info"));
        const Info: InfoData[] = [];
        InfoSnapshot.forEach((doc) => {
            Info.push(parseInfoData(doc.data()));
        })

        return {Info};
    };


    React.useEffect(() => {
        const fetchData = async () => {
            const InfoDocData = await pullData();

            const CorrectedInfoDocData = InfoDocData.Info.slice();
            
            setInfoData(CorrectedInfoDocData);
        };

        fetchData();
    })

    return (
        <div className="bg-white w-screen h-full pt-20">
            <div className='flex justify-center items-center'>
                <h1 className="text-green-600 font-extrabold text-6xl">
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
            <div className="bg-white w-screen min-h-[40vh] p-5">
                <div className="bg-gray-200 w-full min-h-[30vh] p-4 rounded-2xl drop-shadow-[0_10px_10px_rgba(50,50,50,.7)]">
                    <div className="text-4xl font-bold text-green-600">
                          Important Info
                    </div>
                    <div className="mt-5 w-full h-full text-black">
                          {InfoData.length > 0 ? (InfoData.map((Info, index) => (
                            <div 
                                key={index}
                                className="bg-white rounded-4xl p-4 shadow-lg my-4 drop-shadow-[0_10px_5px_rgba(50,50,50,.3)] text-black">
                                    <div className="text-3xl m-2 font-bold">
                                        {Info.title}
                                    </div>  
                                    <div className="text-md text-black p-2">
                                        {Info.text}
                                    </div>
                            </div>
                          ))) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <div className="text-3xl bg-white p-6 rounded-4xl w-full flex justify-center drop-shadow-[0_10px_5px_rgba(50,50,50,.3)] text-green-600">
                                  There are no important updates right now
                                </div>
                            </div>
                          )}
                    </div>
                </div>
            </div>
        </div>
    );


}


