import Image from "next/image";
import ImageSlider from "@/app/Components/ImageSlider"


const images = [
    "/Dirtytim.jpeg",
    "/Thinking.png"
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans overflow-hidden">
        <div className="bg-blue-300 w-screen min-h-[15vh] mt-24 flex items-center justify-center text-6xl overflow-hidden">
            Staley Speech and Debate
        </div>
        <div className="relative bg-blue-400 w-full px-40 h-[70vh]">
            <div className="relative w-full h-full bg-red-200 border-black border-4 overflow-hidden rounded-4xl">
              <ImageSlider images={images} interval={1000}
              />
            </div>
        </div>
        <div className="bg-blue-200 w-screen min-h-[40vh] p-8 text-2xl text-black">
            About The Team
        </div>
    </div>
  )
};
