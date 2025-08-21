'use client'

import { useState } from 'react'
import './Tasks.css'

export default function Toggle({isDone, color, onSubmit}) {
    const [isChecked, setCheck] = useState(isDone)
    const toggleStyle = isChecked ? { backgroundColor: color } : {}
    const toggleClass = (e) => {
        setCheck(!isChecked)
        e.target.style.backgroundColor = color;
        onSubmit();
    };
    
    return (
        <>
            <input type="checkbox" id="switch"  className={isChecked ? 'done' : ''} />
            <label className={(isChecked ? 'labelCheck' : '') + ' toggleLabel'} onClick={toggleClass} style={toggleStyle}>
                Toggle
            </label>
        </>
    )
}
