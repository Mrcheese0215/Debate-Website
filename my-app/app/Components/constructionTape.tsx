'use client'
import Image from "next/image"



const ConstructionTape: React.FC = () => {
    return (
        <div className="absolute w-full h-full inset-0 overflow-hidden pointer-events-none bg-transparent z-2"> 
                <div className="absolute overflow-hidden right-0 top-90 rotate-45 w-full h-1/8 flex justify-center items-center">
                    <Image
                        src="/constructionBg.jpeg"
                        alt="Background description"
                        fill
                        className="object-cover"
                        priority // Optional: loads image immediately if above the fold
                    />
                    <div className="text-black font-bold text-center bg-yellow-400 p-1 text-xl z-10">
                        Page Still Under Construction
                    </div>
                </div>
        </div>
    );
};

export default ConstructionTape;