'use client'

import Image from "next/image";
import Toggle from "./toggle";
import { Tilt } from "react-tilt";


const TaskCard = ({ title, description, img, isDone, difficulty, color, texture }) => {
    const primary = color ? color : 'black'


    return (
        <Tilt options={{ max: 15, scale: 1.0 }} >
            <div data-aos='fade-in' className=" relative min-w-[80%] mx-auto bg-white rounded-3xl shadow-lg m-10 mb-0 pb-0 text-poppins overflow-clip p-4 h-[380px]" style={{ fontFamily: 'Poppins' }} >
                <div className="absolute top-0 left-0 bg-center bg-auto w-full h-full opacity-[0.25] mix-blend-multiply" style={texture && { backgroundImage: 'url(' + texture + ')' }} />
                <div className="absolute w-full h-full top-0 left-0 mix-blend-lighten" style={{ background: primary }} />
                <div className="z-1">
                    <div className="relative p-4">
                        <p className="text-2xl font-semibold text-poppins text-border-md-white" style={{ color: primary }}>{title}</p>
                    </div>
                    <div className="p-4 relative flex items-center justify-between flex-row-reverse w-full">
                        {img && <Image src={img} className="float-left w-auto h-[100px]" width={150} height={150} alt="" />}
                        <div>
                            <p className="text-poppins break-all hyphens-none text-border-sm-white font-semibold">
                                {description}
                            </p>
                            <p className="mt-2 text-poppins opacity-90 font-semibold text-border-md-white" style={{ color: primary }}>Difficulty: <span className="text-black text-border-sm-white">{difficulty}</span></p>
                        </div>
                    </div>
                    <div className="flex justify-between items-center p-0 absolute bottom-0 w-[90%]">
                        <div className="flex flex-row-reverse items-center justify-center cursor-pointer">
                            <button className={`relative text-border-md-white mx-2`}>Edit</button>
                            <Image className="relative" src={'/edit.png'} height={15} width={15} alt="edit" />
                        </div>
                        <div className="scale-[0.3] origin-right">
                            <Toggle color={primary} isDone={isDone} />

                        </div>

                    </div>
                </div>

            </div>
        </Tilt>

    );
};

export default TaskCard;
