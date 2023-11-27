'use client'

import { useState } from 'react'
import './Tasks.css'

export default function Toggle({isDone, color}) {
    const [isChecked, setCheck] = useState(isDone)
    const toggleStyle = isChecked ? { backgroundColor: color } : {}
    const toggleClass = (e) => {
        setCheck(!isChecked)
        e.target.style.backgroundColor = color;
        console.log(e.target.style);
    };
    
    return (
        <>
            <input type="checkbox" id="switch"  className={isChecked ? 'done' : ''} />
            <label className={isChecked ? 'label' : ''} onClick={toggleClass} style={toggleStyle}>
                Toggle
            </label>
        </>
    )
}
