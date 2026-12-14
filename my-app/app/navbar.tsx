'use client'


import React from "react";
import Link from 'next/link';
import Image from 'next/image';


const Navbar = () => {
    return (
        <div className="fixed top-0 left-0 z-50 min-w-full h-20 flex justify-center items-center p-2 mt-2">
            <div className="w-full h-full bg-gray-400/50 shadow-lg text-black rounded-lg flex items-center flex-row justify-around">
                <Link 
                    href="/"   
                    className="navBarItem"
                >
                    Home
                </Link>
                <Link 
                    href="/Club"
                    className="navBarItem"
                >
                    Our Club/Rules
                </Link>
                <Link 
                    href="/Calendar"
                    className="navBarItem"
                >
                    Calendar
                </Link>
                <Link 
                    href="/Tournaments"
                    className="navBarItem"
                >
                    Tournaments
                </Link>
                {/*<Link 
                    href="/EventInfo"
                    className="navBarItem"
                >
                    Event Info
                </Link>*/}
            </div>
        </div>
    )
};


export default Navbar;