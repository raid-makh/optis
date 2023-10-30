import React from 'react';

const TaskCard = () => {
    return (
        <div className="max-w-md mx-auto bg-white rounded-3xl overflow-hidden shadow-md m-7 text-poppins p-4" style={{fontFamily:'Poppins',}}>
            <div className="bg-customGreen rounded-full text-white p-4">
                <h2 className="text-2xl font-semibold text-poppins">Task Title</h2>
            </div>
            <div className="p-4">
                <p className="text-poppins">
                    Task Description goes here. You can provide additional details or instructions for the task.
                </p>
                <p className="mt-2 text-customGreen text-poppins opacity-90 font-semibold">Difficulty: Easy</p>
            </div>
            <div className="flex justify-between items-center bg-customGreen opacity-80 p-4 rounded-full">
                <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" className="form-checkbox h-5 w-5 text-green-500" />
                    <span className="">Done</span>
                </label>
                <button className="text-customGreen ">Edit</button>
            </div>
        </div>
    );
};

export default TaskCard;
