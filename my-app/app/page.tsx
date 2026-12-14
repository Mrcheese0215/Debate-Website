'use client'

import ImageSlider from "@/app/Components/ImageSlider"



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



export default function Home() {
    
  
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans overflow-hidden">
        <div className="relative bg-blue-400 w-full h-screen">
            <div className="relative w-screen h-screen bg-red-200 overflow-hidden">
              <ImageSlider images={images} interval={2000}
              />
            </div>
            <div className="absolute bottom-20 left-20 w-100 h-40 flex justify-center items-center text-4xl text-center drop-shadow-[0_20px_10px_rgba(0,0,0,1)] font-extrabold text-green-400 frosted-glass shadow-2xl rounded-4xl">
              Staley Speech and Debate
            </div>
        </div>
        <div className="bg-white w-screen min-h-[40vh] p-10 text-2xl text-green-600">
            <div className="w-full min-h-[30vh] bg-gray-200 p-4 rounded-4xl font-extrabold drop-shadow-[0_10px_10px_rgba(50,50,50,.5)]">
                <div className="m-2">
                  About The Team
                </div>
            </div>
        </div>
    </div>
  )
};
