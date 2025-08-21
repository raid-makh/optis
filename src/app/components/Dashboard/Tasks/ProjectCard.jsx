'use client'

import { useEffect, useState } from "react";
import Image from "next/image"
import { Tilt } from "react-tilt";
import ProjectForm from "../../Forms/ProjectForm";
import DeleteCaution from "../../Forms/DeleteCaution";

export default function ProjectCard({id, title, description, img = '/swords.png', steps, color, DueDate }) {

    const primary = color ? color : 'black'
    let DidSteps = 1
    for (let index = 0; index < steps.length; index++) {
         const element = steps[index];
         if (element) {
             DidSteps++
         }
 
     }

    //-------------------------------------------

    const [isPanelVisible, setIsPanelVisible] = useState(false);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isCautioned, setIsCautioned] = useState(false);


    const handleDivClick = () => {
        setIsPanelVisible(!isPanelVisible);
    };

    const handleEditClick = () => {
        // Implement the logic for handling "Edit" option
        console.log('Edit clicked');
        setIsFormVisible(!isFormVisible);
    };

    const handleDeleteClick = () => {
        // Implement the logic for handling "Delete" option
        console.log('Delete clicked');
        setIsCautioned(true)
    };

console.log(steps);

    return (
        <>
        {isFormVisible && <ProjectForm projectData={{ title, description, img, color, DueDate, steps }} onSubmit={(Data) => {
            setIsFormVisible(false)

            let Task2 = {
                "project_id": id,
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
            return fetch('http://localhost:80/API/updateProject.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(Task2),
            })
            .then(response => response.json())
            .then(data => {
                console.log(data); // Handle the response data accordingly
            })
            .catch(error => {
                console.error('Error:', error); // Handle any errors that occurred during the fetch
            });
            }}/>}
        {isFormVisible && <div className="fixed z-[999999] top-[10%] -translate-x-1/2 left-[10%] text-lg w-10 h-6 text-red-500 cursor-pointer" onClick={() => setIsFormVisible(false)}>Close</div>}
        {isCautioned && <DeleteCaution id={id} name={title} onDelete={() => {
                console.log('deleted')
                setIsCautioned(false)
                let DeletedTask={
                    "PROJECT_ID": id
                  } 
      
                  fetch("http://localhost:80/API/deleteProject.php",{
                    "method":"POST",
                    "headers":{
                      "Content-Type": "application/json; charset=utf-8"
                    },
                    "body": JSON.stringify(DeletedTask)
                  }).then(function(response){
                    return response.json();
                  }).then(function(data){
                    console.log(data);
                  })
            }} onCanceled={() => setIsCautioned(false)} />}
            <Tilt options={{ max: 15, scale: 1 }}>
                <div className="relative min-w-[80%] mx-auto bg-white rounded-3xl shadow-lg text-poppins overflow-clip px-[24px] py-[16px] min-h-[400px]" style={{ fontFamily: 'Poppins' }} data-aos='fade-in'>
                    <div className="absolute w-full h-full top-0 left-0 mix-blend-lighten" style={{ background: primary }} />
                    <div className="z-1">
                        <div className="relative flex items-center justify-between w-full">
                            <p className="text-[22px] font-black text-poppins text-border-md-white pb-[10.4px] flex-row" style={{ color: primary }}>{title}</p>
                            <div className="h-[20px] w-[20px] flex items-center justify-center cursor-pointer relative " onClick={handleDivClick}>
                                <Image src={'/choices.png'} className="w-[4.16px] h-[16.22px]" height={16} width={4} alt="choices" />
                                {isPanelVisible && (
                                    <div className="absolute top-0 left-[-90px] z-10 bg-white border border-gray-300 p-2 rounded-lg shadow">
                                        <div className="cursor-pointer mb-2" onClick={handleEditClick}>
                                            <Image src={'/edit.png'} className="inline-block mx-2" height={16} width={16} alt="choices" />
                                            Edit
                                        </div>
                                        <div className="cursor-pointer text-red-700" onClick={handleDeleteClick}>
                                            <Image src={'/bin.png'} className="inline-block mx-1" height={16} width={16} alt="choices" />
                                            Delete
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-row-reverse w-full h-[121px] justify-between items-start relative">
                            {img && <Image src={img} className="z-[5] h-[121px] w-auto" width={140} height={121} alt="" />}
                            <p className="text-poppins break-all hyphens-manual text-border-sm-white font-normal text-[14pt]">
                                {description}
                            </p>
                        </div>
                        <div className="steps-auto-grid relative min-w-full h-[80px] overflow-hidden　m-5">
                            {steps.map(step => {
                                let active = step[2] === 1 ? 'DoneStep' : ''
                                return (
                                    <div key='' className={"cursor-pointer step text-border-sm-white text-ellipsis h-[32px] flex flex-row justify-start items-start relative " + active}>
                                        <div className="h-[14px] w-[14px] dot rounded-full mr-3 relative flex items-center justify-center p-0" style={{ background: color }}>
                                            <div className="h-[10px] w-[10px] rounded-full bg-white" />
                                        </div>
                                        <span className="font-normal text-[14px]">
                                            {step[1]}
                                        </span>
                                    </div>
                                )
                            })}
                            <div className=" w-full h-[20px] bg-gradient-to-t from-white to-transparent absolute top-[60px]" />
                        </div>
                        <div className="w-full h-[40px] flex items-center justify-between flex-col">
                            <div className="relative w-full h-[20px] my-4 flex flex-row-reverse items-center justify-between">
                                <Image src={'/people.png'} width={100} height={30} alt="people" />
                                <div className="flex items-center justify-center max-w-fit h-auto text-[14px]">
                                    <p className="font-bold mx-2" style={{ color: primary }}>Due Date</p>
                                    <div className="p-2 rounded-full flex items-start justify-center text-white" style={{ background: primary }}>
                                        {DueDate}
                                    </div>
                                </div>
                            </div>
                            <div className=" w-full h-[25px] mt-5 bg-slate-300 rounded-[50px] relative ">
                                <div className="absolute top-0 left-0 opacity-0 bg-gradient-to-r from-slate-200 to-transparent h-5 w-5 rounded-full"></div>
                                <div className='h-[22px] rounded-full' style={{
                                    width: ((DidSteps / steps.length * 100) + 1) + '%',
                                    background: primary
                                }}></div>
                            </div>
                        </div>

                    </div>
                </div>

            </Tilt>
        </>
    )
}

