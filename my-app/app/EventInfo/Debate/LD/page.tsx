


export default function LD() {
    return (
        <div className="bg-white w-screen min-h-screen pt-22 px-10">
            <div className="w-full h-1/8 flex justify-center items-center text-black text-6xl">
                Lincoln-Douglas Debate
            </div>
            <div className="shadow-lg w-full h-1/2 mt-4 rounded-4xl bg-gray-100 p-5 text-black">
                <div className="mb-4 mx-4 font-bold text-2xl">
                    Topic
                </div>
                <iframe
                    src="https://www.speechanddebate.org/topics/"
                    style={{
                        width: "100%",
                        height: "50vh", 
                    }}
                    className="w-full h-auto border-4 border-black rounded-xl shadow-md"
                    title="LD Topic"
                >
                </iframe>
            </div>
            <div className="shadow-lg w-full h-1/2 mt-4 rounded-4xl bg-gray-100 p-5 text-black">
                I dont have information on this yet, but if you do please email me at 739082@nkcschools.org :p
            </div>
        </div>
    )
};