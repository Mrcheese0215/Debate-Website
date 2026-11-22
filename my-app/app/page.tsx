'use client'
import Image from "next/image";
import React from "react"
import ImageSlider from "@/app/Components/ImageSlider"
import path from "path"

import { db } from '@/firebase';
import { collection, addDoc, query, where, getDocs, DocumentData } from '@firebase/firestore';



const images = [
        "/DebatePhotos/media.jpg",
        "/DebatePhotos/media (1).jpg",
        "/DebatePhotos/media (2).jpg",
        "/DebatePhotos/media (3).jpg",
        "/DebatePhotos/media (4).jpg",
        "/DebatePhotos/media (5).jpg",
        "/DebatePhotos/media (6).jpg",
        "/DebatePhotos/media (7).jpg",
        "/DebatePhotos/media (8).jpg",
        "/DebatePhotos/media (9).jpg",
        "/DebatePhotos/thumb-00002.jpg",
];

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

export default function Home() {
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
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans overflow-hidden">
        <div className="bg-blue-300 w-screen min-h-[15vh] mt-24 flex items-center justify-center text-6xl overflow-hidden">
            Staley Speech and Debate
        </div>
        <div className="relative bg-blue-400 w-full px-40 h-[70vh]">
            <div className="relative w-full h-full bg-red-200 border-black border-4 overflow-hidden rounded-4xl">
              <ImageSlider images={images} interval={2000}
              />
            </div>
        </div>
        <div className="bg-blue-200 w-screen min-h-[40vh] p-8 text-2xl text-black">
            About The Team
        </div>
        <div className="bg-blue-300 w-screen min-h-[40vh] p-8 text-2xl text-black border-t-2">
            <div className="text-4xl font-bold">
              Important Info
            </div>
            <div className="mt-5 w-full h-full">
              {InfoData.length > 0 ? (InfoData.map((Info, index) => (
                <div className="bg-green-100 rounded-4xl p-4 shadow-lg my-4 border-2">
                  <div className="text-3xl m-2 font-bold">
                    {Info.title}
                  </div>  
                  <div className="text-md">
                    {Info.text}
                  </div>
                </div>
              ))) : (
                <div className="w-full h-full flex items-center justify-center">
                    <div className="text-3xl bg-green-100 p-6 rounded-4xl border-2 w-full flex justify-center">
                      There are no important updates right now
                    </div>
                </div>
              )}
            </div>
        </div>
    </div>
  )
};
