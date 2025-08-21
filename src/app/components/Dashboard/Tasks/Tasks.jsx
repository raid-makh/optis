'use client'

import TaskCard from './TaskCard'
import Aos from "aos";
import 'aos/dist/aos.css';
import { useEffect, useState } from 'react';
import TaskForm from '../../Forms/TaskForm';
import getCookie from '@/app/utils/getCookie';

export default function Tasks({ tasks }) {
    const [revealTaskForm, setRevealTaskForm] = useState(false)

    var complited = 0
    function CompTasks() {
        tasks.forEach(task => {
            if (task[4] === true || task[4] == 1) {
                complited++
            }
        });
    }
    CompTasks()

    useEffect(() => {
        Aos.init()

    }, [])



    return (
        <div>

            <div className="w-full h-[100px] flex items-center justify-center relative" >
                <h1 className='font-bold text-border-md-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-poppins text-[55px] z-10'>{complited} / {tasks.length}</h1>
                <div className=" w-[80%] h-9 bg-slate-300 shadow-md rounded-[50px] relative ">
                    <div className="absolute top-1 left-2 opacity-50 bg-gradient-to-r from-slate-200 to-transparent h-5 w-5 rounded-full"></div>
                    <div className={'h-full rounded-[50px] bg-gradient-to-br from-customGreen to-green-600'} style={{
                        width: (complited / tasks.length * 100) + '%',
                        border: '#000 solid 2px',
                    }}></div>
                </div>
            </div>
            <div className='w-full flex items-center justify-center flex-col'>
                <h1 className='font-bold text-3xl text-customGreen cursor-pointer' onClick={() => setRevealTaskForm(true)}>Add Task</h1>
                {revealTaskForm && <TaskForm onSubmit={
                    (Data) => {
                        setRevealTaskForm(false)

                        fetch("http://localhost:80/API/storeImg.php", {
                            method: "POST",
                            body: Data.formdt
                        }).then(function (response) {
                            return response.json();
                        }).then(function (data) {
                            console.log(data);

                            let imgPath = data["image_source"];




                            let Task2 = {
                                "User_ID": getCookie("userId"),
                                "Title": Data.title,
                                "Desc": Data.description,
                                "Task_ID": Data.id,
                                "imgPath": imgPath,
                                "difficulty": Data.difficulty,
                                "color": Data.color
                            }


                            fetch("http://localhost:80/API/addTask.php", {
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
            <div className="task-auto-grid p-4 text-poppins bg-slate-100">
                {
                    tasks.map(task => {
                        return (
                            <TaskCard
                                key=''
                                id={task[0]}
                                title={task[1]}
                                description={task[2]}
                                img={'/' + task[3]}
                                difficulty={task[7]}
                                isDone={task[4]}
                                strikes={task[5]}
                                color={task[9]}
                            />
                        )
                    })

                }
            </div>
        </div>
    )
}
