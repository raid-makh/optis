import './Tasks.css'
import TaskCard from './TaskCard'

export default function Tasks() {
    return (
        <div>
            <div className="w-full h-[100px] flex items-center justify-center" >
                <button className="relative overflow-hidden font-poppins font-normal  border border-customGreen text-customGreen hover:bg-customGreen hover:text-white py-2 px-4 rounded-full transition duration-300 text-bold text-poppins m-5">
                    Tasks
                </button>
                <button className="relative overflow-hidden font-poppins font-normal  border border-customGreen text-customGreen hover:bg-customGreen hover:text-white py-2 px-4 rounded-full transition duration-300 text-bold text-poppins m-5">
                    Projects
                </button>
            </div>
            <div className="auto-grid p-4 text-poppins">
                <TaskCard />
                <TaskCard />
                <TaskCard />
            </div>
        </div>
    )
}
