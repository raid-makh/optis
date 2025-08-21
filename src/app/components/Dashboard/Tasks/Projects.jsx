'use client'

import Aos from "aos";
import ProjectCard from "./ProjectCard";
import { useEffect, useState } from "react";
import Image from "next/image";
import 'aos/dist/aos.css';
import ProjectForm from "../../Forms/ProjectForm";
import getCookie from "@/app/utils/getCookie";


export default function Projects({ projects }) {
    const [revealTaskForm, setRevealTaskForm] = useState(false)
    var complited = 0
    projects.forEach(element => {
        if (element[5]) {
            complited++
        }
    });

    useEffect(() => {
        Aos.init()
    }, [])

    return (
        <div>
           {/* <div className="w-full h-[100px] flex items-center justify-center relative flex-col drop-shadow-lg" >
                <h1 className='font-bold text-border-md-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-poppins text-[55px] z-10'>{complited} / {projects ? projects.length : 1}</h1>
                <div className=" w-[80%] h-9 bg-slate-300 shadow-md rounded-[50px] relative ">
                    <div className="absolute top-1 left-2 opacity-50 bg-gradient-to-r from-slate-200 to-transparent h-5 w-5 rounded-full"></div>
                    <div className={'h-full rounded-[50px] bg-gradient-to-br from-customGreen to-green-600'} style={{
                        width: (complited / (projects ? projects.length : 1) * 100) + '%',
                        border: '#000 solid 2px',
                    }}></div>
                </div>
                </div>*/}
            <div className='w-full flex items-center justify-center flex-col'>
                <h1 className='font-bold text-3xl text-customGreen cursor-pointer' onClick={() => setRevealTaskForm(true)}>Add Project</h1>
                {revealTaskForm && <ProjectForm onSubmit={
                    (Data) => {
                        setRevealTaskForm(false)

                        fetch("http://localhost:80/API/storeImg.php", {
                            method: "POST",
                            body: Data.formdt,
                        }).then(function (response) {
                            return response.json();
                        }).then(function (data) {
                            console.log(data);

                            let imgPath = data["image_source"];

                            let Task2 = {
                                "User_ID": getCookie("userId"),
                                "Title": Data.title,
                                "Desc": Data.description,
                                "imgPath": imgPath,
                                "color": Data.color,
                                "st1": Data.steps[0].content,
                                "st2": Data.steps[1].content,
                                "st3": Data.steps[2].content,
                                "st4": Data.steps[3].content,
                                "em1": Data.members[0],
                                "em2": Data.members[1],
                                "em3": Data.members[2],
                                "date": Data.DueDate
                            }

                            fetch("http://localhost:80/API/addProject_.php", {
                                "method": "POST",
                                "headers": {
                                    "Content-Type": "application/json; charset=utf-8"
                                },
                                "body": JSON.stringify(Task2)
                            }).then(function (response) {
                                return response.json();
                            }).then(function (data) {
                                console.log(data);
                            })
                        })
                    }
                } />}
            </div>
            <div className="auto-grid p-4 text-poppins bg-slate-100 relative">
                {
                    projects.map((project) => {
                        console.log(project);
                        return (
                            <ProjectCard
                                key=''
                                id={project[5]}
                                title={project[0]}
                                description={project[1]}
                                img={'/'+ project[2]}
                                steps={project.STEPS}
                                color={project[6]}
                                DueDate={project[4]}
                            />
                        )
                    })

                }
            </div>
        </div>
    )

}
