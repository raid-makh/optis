'use client'

import { React, useEffect, useRef } from 'react'
import Link from 'next/link'
import './BtmNav.css'

export default function BtmNav() {
    const nav = useRef()
    const bg = useRef()
    const svg = useRef()

    let currentHoverable

    useEffect(() => {
        nav.current = document.querySelector('.nav')
        bg.current = document.querySelector('.navbg')
        svg.current = document.querySelector('.plate')

    }, [])

    function activate() {
        nav.current.classList.toggle('active-nav')
        bg.current.classList.toggle('active-navbg')
        bg.current.classList.toggle('blur-grad')
        svg.current.classList.toggle('active')

    }

    function hover(e) {
        console.log(e.target.classList[0]);
        currentHoverable = e.target.classList[0]

    }


   /* let string = ''
    for (let index = 1; index <= 6; index++) {

        let angle = (Math.PI / 5) * (index - 1)
        let left = 100 * Math.cos(angle)
        let top = -1 * 100 * Math.sin(angle)
        string = string + `
        .nav :nth-child(`+ index + `) {
            transition-delay: `+ index % 3 * 0.1 + `s;
            transition-duration: 0.5s;
          }
        `
    }

    console.log(string);
*/
    return (
        <div className='fixed bottom-0 w-[100vw] h-[80px] z-[10] scale-[1.2] origin-bottom navbg'>
            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 bg-customGreen rounded-full h-[50px] w-[50px] mb-4 filter-gooey cursor-pointer'>
                <div className='nav text-customGreen text-center font-poppins'>
                    <div className="absolute  left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]">Hello</div>
                    <div className="absolute  left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]">Hello</div>
                    <div className="absolute  left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]">Hello</div>
                    <div className="Home hoverable absolute left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]" onMouseEnter={hover}><Link className='Home' href={'/Dashboard'} prefetch={false}>Home</Link></div>
                    <div className="Store hoverable absolute left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]" onMouseEnter={hover}><Link className='Store' href={'/Dashboard/Store'} prefetch={false}>Store</Link></div>
                    <div className="Challs hoverable absolute left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]" onMouseEnter={hover}><Link className='Challs' href={'/Dashboard/Challenges'} prefetch={false}>Challs</Link></div>
                </div>
            </div>
            <svg style={{ display: 'none' }}>
                <defs>
                    <filter id="filter">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -5" result="filter" />
                        <feComposite in="SourceGraphic" in2="filter" operator="atop" />
                    </filter>
                </defs>
            </svg>
            <svg>
                <defs>
                    <filter id="gooeyness">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" result="gooeyness" />
                        <feComposite in="SourceGraphic" in2="gooeyness" operator="atop" />
                    </filter>
                </defs>
            </svg>
            <div className="plate plate2 scale-75 absolute bottom-0 left-1/2 -translate-x-1/2 cursor-pointer" onClick={activate}>
                <svg className="burger" version="1.1" height="100" width="100" viewBox="0 0 100 100">
                    <path className="line line1" d="M 50,65 H 70 C 70,65 75,65.198488 75,70.762712 C 75,73.779026 74.368822,78.389831 66.525424,78.389831 C 22.092231,78.389831 -18.644068,-30.508475 -18.644068,-30.508475" />
                    <path className="line line2" d="M 50,35 H 70 C 70,35 81.355932,35.300135 81.355932,25.635593 C 81.355932,20.906215 78.841706,14.830508 72.881356,14.830508 C 35.648232,14.830508 -30.508475,84.322034 -30.508475,84.322034" />
                    <path className="line line3" d="M 50,50 H 30 C 30,50 12.288136,47.749959 12.288136,60.169492 C 12.288136,67.738339 16.712974,73.305085 40.677966,73.305085 C 73.791674,73.305085 108.47458,-19.915254 108.47458,-19.915254" />
                    <path className="line line4" d="M 50,50 H 70 C 70,50 81.779661,50.277128 81.779661,36.607372 C 81.779661,28.952694 77.941689,25 69.067797,25 C 39.95532,25 -16.949153,119.91525 -16.949153,119.91525" />
                    <path className="line line5" d="M 50,65 H 30 C 30,65 17.79661,64.618439 17.79661,74.152543 C 17.79661,80.667556 25.093813,81.355932 38.559322,81.355932 C 89.504001,81.355932 135.59322,-21.186441 135.59322,-21.186441" />
                    <path className="line line6" d="M 50,35 H 30 C 30,35 16.525424,35.528154 16.525424,24.152542 C 16.525424,17.535987 22.597755,13.559322 39.40678,13.559322 C 80.617882,13.559322 94.067797,111.01695 94.067797,111.01695" />
                </svg>
                <svg className="x" version="1.1" height="100" width="100" viewBox="0 0 100 100">
                    <path className="line" d="M 34,32 L 66,68" />
                    <path className="line" d="M 66,32 L 34,68" />
                </svg>
            </div>
            <div className='absolute top-1/2 left-1/2'>
                {currentHoverable}
            </div>
        </div>
    )
}
