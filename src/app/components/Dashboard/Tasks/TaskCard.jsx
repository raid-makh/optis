'use client'

import Image from "next/image";
import Toggle from "./toggle";
import { Tilt } from "react-tilt";
import { useState } from "react";
import TaskForm from "../../Forms/TaskForm";
import DeleteCaution from "../../Forms/DeleteCaution";
import { useRouter } from "next/navigation";
import getCookie from "@/app/utils/getCookie";
import TaskMarked from "../../Forms/TaskMarked";
const TaskCard = ({ id, title, description, img = '/swords.png', isDone, difficulty, color, strikes }) => {

    const router = useRouter();
    const primary = color ? color : 'black'
    const StrikesNum = strikes ? strikes : 0
    let difficultyPerc
    switch (difficulty.toLowerCase()) {
        case 'trivial':
            difficultyPerc = '25'
            break;
        case 'easy':
            difficultyPerc = '50'
            break;
        case 'medium':
            difficultyPerc = '75'
            break;
        case 'hard':
            difficultyPerc = '100'
            break;
    }


    //-----------------------------------------------

    const [isPanelVisible, setIsPanelVisible] = useState(false);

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

    // ----------------------------------------------

    const [isFormVisible, setIsFormVisible] = useState(false);
    const [isCautioned, setIsCautioned] = useState(false);
    const [isDoneStatus, setIsDoneStatus] = useState(false);


    // --------------------------------------------


    return (
        <>
            {isFormVisible && <TaskForm taskData={{ id, title, description, img, color, difficulty, strikes }} onSubmit={(Data) => {
                setIsFormVisible(false)

                fetch("http://localhost:80/API/storeImg.php", {
                    method: "POST",
                    body: Data.formdt
                }).then(function (response) {
                    return response.json();
                }).then(function (data) {
                    console.log(data);

                    let imgPath = data["image_source"];

                    let updateTask = {
                        "Title": Data.title,
                        "Desc": Data.description,
                        "Task_ID": Data.id,
                        "imgPath": imgPath,
                        "difficulty": Data.difficulty,
                        "color": Data.color
                    }
                    fetch("http://localhost:80/API/updateTask.php", {
                        "method": "POST",
                        "headers": {
                            "Content-Type": "application/json; charset=utf-8"
                        },
                        "body": JSON.stringify(updateTask)
                    }).then(function (response) {
                        return response.json();
                    }).then(function (data) {
                        console.log(data);
                    })
                })


            }} />}
            {isFormVisible && <div className="fixed z-[999999] top-[10%] -translate-x-1/2 left-[10%] text-lg w-10 h-6 text-red-500 cursor-pointer" onClick={() => setIsFormVisible(false)}>Close</div>}
            {isCautioned && <DeleteCaution id={id} name={title} onDelete={() => {
                console.log('deleted')
                setIsCautioned(false)
                let DeletedTask = {
                    "Task_ID": id
                }

                fetch("http://localhost:80/API/deleteTask.php", {
                    "method": "POST",
                    "headers": {
                        "Content-Type": "application/json; charset=utf-8"
                    },
                    "body": JSON.stringify(DeletedTask)
                }).then(function (response) {
                    return response.json();
                }).then(function (data) {
                    console.log(data);
                })
            }} onCanceled={() => setIsCautioned(false)} />}
            {isDoneStatus && <TaskMarked title={'Task Completed!'} message={isDoneStatus}/>}

            <Tilt options={{ max: 15, scale: 1.0 }} >
                <div data-aos='fade-in' className=" relative min-w-[80%] mx-auto bg-white rounded-3xl shadow-lg text-poppins overflow-clip px-[20.48px] py-[15.6px] h-[320px]" style={{ fontFamily: 'Poppins' }} >
                {(isDone == true || isDone == 1) ? <div className=" absolute top-0 left-0 bg-white/10 z-50 w-full h-full"/> : ''}
                    <div className="absolute top-0 left-0 bg-center bg-auto w-full h-full opacity-[0.25] mix-blend-multiply" />
                    <div className="absolute w-full h-full top-0 left-0 mix-blend-lighten" style={{ background: primary }} />
                    <div className="z-1">
                        <div className="relative flex items-center justify-between w-full">
                            <p className="text-[22px] font-black text-poppins text-border-md-white pb-[10.4px] flex-row" style={{ color: primary }}>{title}</p>
                            <div className="h-[20px] w-[20px] flex items-center justify-center cursor-pointer relative" onClick={handleDivClick}>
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
                        <div className="relative flex items-start justify-between flex-row-reverse w-full h-[60%]">
                            {img && <Image src={img} className="float-left w-auto h-[167.44px] scale-75 sm:scale-100" width={150} height={150} alt="" />}
                            <div className="w-[41.6%] h-[123px] flex items-start justify-between flex-col">
                                <p className="text-poppins text-[14.56px] break-all hyphens-none text-border-sm-white font-normal">
                                    {description}
                                </p>
                                {/*<p className="mt-2 text-poppins opacity-90 font-semibold text-border-md-white" style={{ color: primary }}>Difficulty: <span className="text-black text-border-sm-white">{difficulty}</span></p>*/}
                                <div className="w-[75%] relative min-h-fit">
                                    <Image className="absolute mix-blend-multiply w-full h-auto" src={'/diff.png'} height={28} width={157} alt="difficulty" />
                                    <div className="w-[-webkit-fill-available] h-[100px] absolute bg-slate-400 mix-blend-lighten" />
                                    <div className="h-[100px] mix-blend-color absolute" style={{ background: primary, width: difficultyPerc + '%' }} />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center p-0 absolute bottom-0 w-[90%]">
                            <div className="w-[146.432px] h-[35.36px] rounded-[18px] text-white flex justify-center items-center text-[16.64px] font-poppins font-black" style={{ background: primary }}>
                                <Image className="mr-[10%]" src={'/strike.png'} width={15} height={23} alt="" unoptimized />
                                <p>
                                    {StrikesNum} Days
                                </p>
                            </div>
                            <div className="scale-[0.35] origin-right">
                                <Toggle color={primary} isDone={isDone == true || isDone == 1} onSubmit={
                                    () => {
                                        const user  ={
                                            "Task_ID": id
                                        }

                                        fetch('http://localhost:80/API/MarkTaskDone.php', {
                                            method: 'POST',
                                            headers: {
                                                'Content-Type': 'application/json',
                                            },
                                            body: JSON.stringify(user),
                                        })
                                            .then(response => response.json())
                                            .then(data => {
                                                console.log(data);
                                                setIsDoneStatus(data) // Handle the response data accordingly
                                                window.location.reload();
                                            })
                                            .catch(error => {
                                                console.error('Error:', error); // Handle any errors that occurred during the fetch
                                            });
                                    }
                                } />
                            </div>
                        </div>
                    </div>

                </div>
            </Tilt>
        </>

    );
};

export default TaskCard;
