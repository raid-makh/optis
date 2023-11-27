'use client'

import TaskCard from './TaskCard'
import Aos from "aos";
import 'aos/dist/aos.css';
import { useEffect } from 'react';


export default function Tasks({ tasks }) {

    var complited = 0
    console.log(tasks);
    function Tasks() {
        tasks.forEach(task => {
            if (task.isDone) {
                complited++
            }
        });
    }
    Tasks()
    console.log(complited / tasks.length);
    console.log(Tasks);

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
            <div className="auto-grid p-4 text-poppins bg-slate-100">
                {
                    tasks.map(task => {

                        return (
                            <TaskCard
                                key=''
                                title={task.title}
                                texture={task.texture}
                                description={task.description}
                                img={task.img}
                                difficulty={task.difficulty}
                                isDone={task.isDone}
                                color={task.color}
                            />
                        )
                    })

                }
            </div>
        </div>
    )
}
