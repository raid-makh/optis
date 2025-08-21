import { useState, useEffect } from 'react'

export default function Timer() {
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let countdownInterval;

        if (isRunning && (minutes > 0 || seconds > 0)) {
            countdownInterval = setInterval(() => {
                if (seconds > 0) {
                    setSeconds((prevSeconds) => prevSeconds - 1);
                } else {
                    if (minutes > 0) {
                        setMinutes((prevMinutes) => prevMinutes - 1);
                        setSeconds(59);
                    } else {
                        setIsRunning(false);
                        clearInterval(countdownInterval);
                    }
                }
            }, 1000);
        }

        return () => clearInterval(countdownInterval);
    }, [isRunning, minutes, seconds]);
    const handleStartClick = () => {
        if (minutes > 0 || seconds > 0) {
            setIsRunning(true);
        }
    };

    const handleResetClick = () => {
        setIsRunning(false);
        setMinutes(0);
        setSeconds(0);
    };

    const handleMinutesChange = (e) => {
        const value = parseInt(e.target.value, 10);
        setMinutes(value >= 0 && value < 60 ? value : 0);
    };

    const handleSecondsChange = (e) => {
        const value = parseInt(e.target.value, 10);
        setSeconds(value >= 0 && value < 60 ? value : 0);
    };

    const handleStopClick = () => {
        setIsRunning(false);
    };


    const remainingTimeStyle = {
        color: minutes === 0 && seconds < 30 ? 'red' : 'black',
    };

    return (
        <div className=" absolute font-poppins top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] flex flex-col gap-5 items-center justify-center md:w-[400px] ">
            <h1 className='text-4xl font-bold text-white'>Timer</h1>
            <div className="flex flex-row items-center justify-center gap-5">
                <label className='flex items-center justify-center flex-col bg-black/70 text-white w-[100px] h-[100px] rounded-md'>
                    Minutes
                    <input type="number" className='w-[100px] text-center bg-transparent outline-none no-spinners' value={minutes} onChange={handleMinutesChange} />
                </label>
                <label className='flex items-center justify-center flex-col bg-black/70 text-white w-[100px] h-[100px] rounded-md'>
                    Seconds
                    <input type="number" className='w-[100px] text-center bg-transparent outline-none no-spinners' value={seconds} onChange={handleSecondsChange} />
                </label>
            </div>
            <div className='flex flex-row items-center justify-center gap-3'>
                <button onClick={handleStartClick} disabled={isRunning}>
                    Start
                </button>
                <button onClick={handleStopClick} disabled={!isRunning}>
                    Stop
                </button>
                <button onClick={handleResetClick} disabled={!isRunning && (minutes === 0 && seconds === 0)}>
                    Reset
                </button>
            </div>
            <div>
                <h1 className='text-4xl text-center leading-relaxed font-medium' style={remainingTimeStyle}>
                    <span className='text-white font-medium'>Remaining Time:</span>
                    <br className='my-2' />
                    {`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}
                </h1>
            </div>
        </div>
    );
}
