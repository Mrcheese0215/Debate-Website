
'use client';import { ScrollBehavior } from "next/dist/client/components/router-reducer/router-reducer-types";
import {useRef} from "react";
import Image from "next/image"

interface OfficerConstraints {
    role: string,
    name: string,
    image: string
}

interface CoachConstraints {
    name: string,
    contact: string,
    image: string
}

const CoachData: CoachConstraints[] = [
    {
        name: "Mrs. Waterman",
        contact: "katie.waterman@nkcschools.org",
        image: "/Thinking.png"
    }
]

const OfficerData: OfficerConstraints[] = [
    {
        role: 'President',
        name: 'Brandon',
        image: '/Thinking.png'
    },
    {
        role: 'Vice President',
        name: 'Austin',
        image: '/Thinking.png'
    },
    {
        role: 'Secretary',
        name: 'Paxton Jensen',
        image: '/Thinking.png'
    },
    {
        role: 'Historian',
        name: 'Blake Laney',
        image: '/Thinking.png'
    }
]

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

    {/*function ScrollToTeamSlide() {
        TeamSlideRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }*/}

    function ScrollToRulesSlide() {
        RulesSlideRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    return(
        <div className="bg-white w-screen h-full">
            <div className="absolute bg-white left-1/4 w-1/2 h-1/4 pt-22 flex items-center justify-between">
                <button
                    className="scrollButton"
                    onClick={ScrollToCoachSlide}
                >
                    Coach
                </button>
                <button
                    className="scrollButton"
                    onClick={ScrollToLeadershipSlide}
                >
                    Leadership
                </button>
                {/*<button
                    className="scrollButton"
                    onClick={ScrollToTeamSlide}
                >
                    Team
                </button>*/}
                <button
                    className="scrollButton"
                    onClick={ScrollToRulesSlide}
                >
                    Rules
                </button>
            </div>
            <main className="bg-white w-full h-full pt-50 px-5">
                <div className="bg-gray-100 w-full h-full text-black rounded-4xl drop-shadow-[0_10px_10px_rgba(50,50,50,.5)] p-4"
                    ref={CoachSlideRef}
                >
                    <div className="text-green-500 w-full h-1/8 flex justify-center items-center">
                        <h1 className="text-4xl font-bold mt-2">
                            Our Coach
                        </h1>
                    </div>
                    <div className="w-full h-full bg-white rounded-4xl drop-shadow-[0_10px_10px_rgba(50,50,50,.5)]">
                        <h2 className="text-3xl m-5 font-bold flex justify-center px-10 pt-5">
                            Ms. Waterman
                        </h2>
                            <div className="rounded-4xl flex items-center justify-center gap-0 pb-10">
                                <div className="flex justify-center h-full w-1/3 overflow-hidden">
                                    <div className="rounded-4xl flex justify-center items-center">
                                        <Image
                                            src="/Thinking.png"
                                            alt="Ms Waterman Photo"
                                            width={400}
                                            height={400}
                                            className="h-full w-full rounded-2xl"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center w-1/3">
                                    <div>
                                        <p className="m-5 font-bold text-2xl flex justify-center">
                                            Email: {""}
                                            <a
                                                href="watermansomethin@gmail.com"
                                                className="text-blue-400 font-medium"
                                            >
                                                katie.waterman@gmail.com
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
                    </div>
                </div>
                <div className="bg-gray-100 w-full h-5/6 text-black mt-10 rounded-4xl drop-shadow-[0_10px_10px_rgba(50,50,50,.5)]"
                    ref={LeadershipSlideRef}
                >
                    <div className="text-green-500 w-full h-1/6 flex justify-center items-center">
                        <h1 className="text-4xl font-bold mt-10">
                            Our Student Officers
                        </h1>
                    </div>
                    <div className="w-full h-5/6 flex justify-around items-center">
                        {OfficerData.map((role, index) => (
                            <div className="flex items-center justify-center w-1/4 h-full py-5 px-4"
                                key={index}
                            >
                                <div className="bg-linear-to-t bg-white w-full h-[60vh] rounded-4xl drop-shadow-[0_10px_10px_rgba(50,50,50,.5)]">
                                    <h2 className="h-1/6 text-3xl m-5 font-bold flex justify-center text-center items-center px-10">
                                        {role.role}
                                    </h2>
                                    <div className="flex justify-center h-1/2 w-full overflow-hidden">
                                        <div className="rounded-4xl flex justify-center items-center">
                                            <Image
                                                src={role.image}
                                                alt={role.name}
                                                width={400}
                                                height={400}
                                                className="h-full w-full"
                                            />
                                        </div>
                                    </div>
                                    <h2 className="flex justify-center items-center h-1/4 text-3xl font-bold my-5">
                                        {role.name}
                                    </h2>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {/*<div className="bg-gray-100 w-full h-1/2 text-black"
                    ref={TeamSlideRef}
                >
                    Team
                </div>*/}
                <div className="bg-gray-100 w-full h-full text-black rounded-4xl drop-shadow-[0_10px_10px_rgba(50,50,50,.5)] mt-10 mb-10 p-10"
                    ref={RulesSlideRef}
                >
                    <h1 className="text-green-500 font-extrabold text-3xl">
                        Club Rules
                    </h1>
                    <div className="w-full h-[50vh] bg-white rounded-4xl mt-4 drop-shadow-[0_10px_10px_rgba(50,50,50,.5)]">
                    </div>
                </div>
            </main>
        </div>
    )
};