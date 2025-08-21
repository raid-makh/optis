'use client'

import React from 'react'
import { Tilt } from "react-tilt";

export default function QuestCard({ title, desc, diff, count, isDone }) {
    return (
        <Tilt options={{ max: 15, scale: 1.0 }} >
            <div data-aos='fade-in' className="flex flex-col items-center border-customGreen justify-center relative min-w-[80%] mx-auto bg-white rounded-3xl shadow-lg text-poppins overflow-clip px-[20.48px] py-[15.6px] h-[250px] cursor-default" style={{ fontFamily: 'Poppins' }} >
                <h1 className=' font-semibold text-lg'>{title}</h1>
                <p className=' w-[80%] text-center font-normal break-all hyphens-none'>
                    {desc}
                </p>
                <div className='flex items-center w-[80%] justify-between'>
                    <p className="mt-2 text-poppins opacity-90 font-semibold text-border-md-white text-customGreen">Difficulty: <span className="text-black text-border-sm-white">{diff}</span></p>
                    <p>{'(' + count + ')'}</p>
                </div>
                <div className='w-[146.432px] h-[35.36px] bg-customGreen mt-6 cursor-pointer rounded-[18px] text-white flex justify-center items-center text-[16.64px] font-poppins font-black'>
                    Take!
                </div>
            </div>
        </Tilt>
    )
}
