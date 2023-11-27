'use client'

import { useEffect } from "react";
import Toggle from "./toggle"
import Image from "next/image"
import { Tilt } from "react-tilt";




export default function ProjectCard({ title, description, img, texture, steps, isDone, color }) {



    const primary = color ? color : 'black'

    useEffect(() => {
        const elements = document.querySelectorAll('.step')
        elements.forEach(element => {
            element.onclick = function handleclick(e) {
                //e.target.classList.toggle('stepDone')
                console.log(e.target.classList[0]);
                //add a class stepDone
                //change the value of step.isDone in the project object for later input

            }
        });



    }, [])

    return (
        <Tilt options={{ max: 10, scale: 1 }}>
            <div className="relative target min-w-[80%] mx-auto bg-white rounded-3xl shadow-lg m-10 mb-0 pb-0 text-poppins overflow-clip p-4 h-[480px]" style={{ fontFamily: 'Poppins' }} data-aos='fade-in'>

                <div className="absolute top-0 left-0 bg-center bg-auto w-full h-full opacity-[0.25] mix-blend-multiply" style={texture && { backgroundImage: 'url(' + texture + ')' }} />
                <div className="absolute w-full h-full top-0 left-0 mix-blend-lighten" style={{ background: primary }} />
                <div className="z-1">
                    <div className="relative p-4">
                        <p className="text-2xl font-semibold text-poppins text-border-md-white" style={{ color: primary }}>{title}</p>
                    </div>
                    <div className="p-4 relative flex items-center justify-between flex-row-reverse w-full">
                        {img && <Image src={img} className="float-left z-10 h-[100%] w-auto" width={150} height={150} alt="" />}
                        <div>
                            <p className="text-poppins break-all hyphens-none text-border-sm-white font-semibold text-lg">
                                {description}
                            </p>
                            <div>
                                {
                                    steps.map(step => {
                                        return (
                                            <p key='' className={title + " cursor-pointer step mx-4 text-sm text-border-sm-white"}>
                                                {step.isDone ? '✅' : '🔲'}
                                                <span style={{
                                                    textDecoration: step.isDone ? 'line-through' : 'none',
                                                    color: step.isDone ? primary : 'black',
                                                    opacity: step.isDone ? 0.5 : 1,
                                                }}

                                                >
                                                    {step.content}
                                                </span>
                                            </p>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between items-center p-0">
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
    )
}
