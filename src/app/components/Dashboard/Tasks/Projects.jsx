'use client'

import Aos from "aos";
import ProjectCard from "./ProjectCard";
import { useEffect } from "react";
import Image from "next/image";
import 'aos/dist/aos.css';




export default function Projects({ projects }) {
    var complited = 0
    projects.forEach(element => {
        if (element.isDone) {
            complited++
        }
    });

    useEffect(() => {
      Aos.init()
    }, [])
    
  /*  const callback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scale-in-top')
            } else {
                entry.target.classList.remove('scale-in-top')
            }
        });
    };

    useEffect(() => {
        const observer = new IntersectionObserver(callback, {
            root: null, // Use the viewport as the root
            rootMargin: '0px', // No margin
            threshold: 0.0 // Trigger when 50% of the element is visible
        });
        const targetElement = document.querySelectorAll('.target');
        targetElement.forEach(element => {
            observer.observe(element);
        });


    }, [])
*/

    return (
        <div>
            <div className="w-full h-[100px] flex items-center justify-center relative flex-col drop-shadow-lg" >
                <h1 className='font-bold text-border-md-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-poppins text-[55px] z-10'>{complited} / {projects.length}</h1>
                <div className=" w-[80%] h-9 bg-slate-300 shadow-md rounded-[50px] relative ">
                    <div className="absolute top-1 left-2 opacity-50 bg-gradient-to-r from-slate-200 to-transparent h-5 w-5 rounded-full"></div>
                    <div className={'h-full rounded-[50px] bg-gradient-to-br from-customGreen to-green-600'} style={{
                        width: (complited / projects.length * 100) + '%',
                        border: '#000 solid 2px',
                    }}></div>
                </div>
            </div>
            <div className="auto-grid p-4 text-poppins bg-slate-100 relative">
                {
                    projects.map(project => {

                        return (
                            <ProjectCard
                                key=''
                                title={project.title}
                                texture={project.texture}
                                description={project.description}
                                img={project.img}
                                steps={project.steps}
                                isDone={project.isDone}
                                color={project.color}
                            />
                        )
                    })

                }
            </div>
        </div>
    )

}
