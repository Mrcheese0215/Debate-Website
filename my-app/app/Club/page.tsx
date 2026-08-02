
'use client';import { ScrollBehavior } from "next/dist/client/components/router-reducer/router-reducer-types";
import {useRef} from "react";
import Image from "next/image"

export default function Club() {
    const CoachSlideRef = useRef<HTMLDivElement>(null);
    const LeadershipSlideRef = useRef<HTMLDivElement>(null);
    const TeamSlideRef = useRef<HTMLDivElement>(null);
    const RulesSlideRef = useRef<HTMLDivElement>(null);

    function ScrollToCoachSlide() {
        CoachSlideRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    function ScrollToLeadershipSlide() {
        LeadershipSlideRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    function ScrollToTeamSlide() {
        TeamSlideRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    function ScrollToRulesSlide() {
        RulesSlideRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    return(
        <div className="bg-white w-screen h-screen">
            <aside className="fixed bg-radial from-white to-gray-300 w-1/5 h-screen pt-20">
                Contents
                <button
                    className="bg-transparent hover:bg-gray-400/30 transition-all duration-400 w-full h-20 shadow-lg text-black"
                    onClick={ScrollToCoachSlide}
                >
                    Coach
                </button>
                <button
                    className="bg-transparent hover:bg-gray-400/30 transition-all duration-400 w-full h-20 shadow-lg text-black"
                    onClick={ScrollToLeadershipSlide}
                >
                    Leadership
                </button>
                <button
                    className="bg-transparent hover:bg-gray-400/30 transition-all duration-400 w-full h-20 shadow-lg text-black"
                    onClick={ScrollToTeamSlide}
                >
                    Team
                </button>
                <button
                    className="bg-transparent hover:bg-gray-400/30 transition-all duration-400 w-full h-20 shadow-lg text-black"
                    onClick={ScrollToRulesSlide}
                >
                    Rules
                </button>
            </aside>
            <main className="absolute left-1/5 pt-20 w-4/5 h-full">
                Children
                <div className="bg-radial from-gray-100 to-green-100 w-full h-7/8 text-black"
                    ref={CoachSlideRef}
                >
                    <div className="text-black w-full h-1/6 flex justify-center items-center">
                        <h1 className="text-4xl font-bold mt-10">
                            Our Coaches
                        </h1>
                    </div>
                    <div className="w-full h-5/6 flex justify-around items-center">
                        <div className="flex items-center justify-center w-1/2 h-full p-10">
                            <div className="bg-linear-to-t from-green-200 to-green-500 w-full h-full rounded-4xl shadow-2xl">
                                <h2 className="text-3xl m-5 font-bold flex justify-center px-10">
                                    Ms. Waterman
                                </h2>
                                <div className="flex justify-center h-1/2 w-full overflow-hidden">
                                    <div className="border-4 rounded-4xl flex justify-center items-center">
                                        <Image
                                            src="/Thinking.png"
                                            alt="Ms Waterman Photo"
                                            width={400}
                                            height={400}
                                            className="h-full w-full"
                                        />
                                    </div>
                                </div>
                                <div className="">
                                    <p className="m-5 font-bold text-2xl">
                                        Email: {""}
                                        <a
                                            href="watermansomethin@gmail.com"
                                            className="text-blue-400 font-medium"
                                        >
                                            watermansomethin@gmail.com
                                        </a>
                                    </p>
                                    <h4 className="flex m-5 font-bold text-2xl">
                                        Room Number: {""}
                                        <p
                                            className="text-blue-400 ml-1 font-medium"
                                        >
                                            number here
                                        </p>
                                    </h4>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-center w-1/2 h-full p-10">
                            <div className="bg-linear-to-t from-green-200 to-green-500 w-full h-full rounded-4xl shadow-2xl">
                                <h2 className="text-3xl m-5 font-bold flex justify-center px-10">
                                    Burky
                                </h2>
                                <div className="flex justify-center h-1/2 w-full overflow-hidden">
                                    <div className="border-4 rounded-4xl flex justify-center items-center">
                                        <Image
                                            src="/Thinking.png"
                                            alt="Ms Waterman Photo"
                                            width={400}
                                            height={400}
                                            className="h-full w-full"
                                        />
                                    </div>
                                </div>
                                <div className="">
                                    <p className="m-5 font-bold text-2xl">
                                        Email: {""}
                                        <a
                                            href="watermansomethin@gmail.com"
                                            className="text-blue-400 font-medium"
                                        >
                                            watermansomethin@gmail.com
                                        </a>
                                    </p>
                                    <h4 className="flex m-5 font-bold text-2xl">
                                        Room Number: {""}
                                        <p
                                            className="text-blue-400 ml-1 font-medium"
                                        >
                                            Does he have one?
                                        </p>
                                    </h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white w-full h-1/2 text-black"
                    ref={LeadershipSlideRef}
                >
                    Leadership
                </div>
                <div className="bg-gray-100 w-full h-1/2 text-black"
                    ref={TeamSlideRef}
                >
                    Team
                </div>
                <div className="bg-white w-full h-1/2 text-black"
                    ref={RulesSlideRef}
                >
                    Rules
                </div>
            </main>
        </div>
    )
};