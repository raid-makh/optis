'use client'

import {useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import AiChat from './tools/AiChat'
import Timer from './tools/Timer'
import AudioPlayer from './tools/AudioPlayer'
import './BtmNav.css'
import getCookie from '../utils/getCookie'

export default function BtmNav() {
    const nav = useRef()
    const bg = useRef()
    const svg = useRef()
    const doc = useRef()


    const [id, setId] = useState('');

    useEffect(() => {
        doc.current = document
        nav.current = document.querySelector('.nav')
        bg.current = document.querySelector('.navbg')
        svg.current = document.querySelector('.plate')
        setId(getCookie('userId'))
    }, [])

    function activate() {
        nav.current.classList.toggle('active-nav')
        bg.current.classList.toggle('active-navbg')
        bg.current.classList.toggle('blur-grad')
        svg.current.classList.toggle('active')

    }


    //-------------------------------------------

    const [content, setContent] = useState('');
    const [selectedComponent, setSelectedComponent] = useState(null);


    const handleIconHover = useCallback((iconType) => {
        switch (iconType) {
        case 'home':
          setContent('Home');
          break;
        case 'store':
          setContent('Store');
          break;
        case 'guild':
          setContent('Guild');
          break;
        case 'timer':
          setContent('Timer');
          break;
        case 'chat':
          setContent('AI-Chat');
          break;
        case 'music':
          setContent('Music');
          break;
        default:
          setContent('');
          break;
      }
    }, []);
    const handleIconLeave = useCallback(() => {
        setContent('');
      }, []);


      const handleIconClick = useCallback((iconType) => {
        // Set the component to be displayed based on the iconType
        switch (iconType) {
          case 'chat':
            setSelectedComponent(<AiChat />);
            break;
          case 'timer':
            setSelectedComponent(<Timer />);
            break;
          case 'music':
            setSelectedComponent(<AudioPlayer />);
            break;
          default:
            setSelectedComponent(null);
            break;
        }
      }, []);
    
      const handleClearComponent = useCallback(() => {
        setSelectedComponent(null);
      }, []);
    


    return (
        <div className='fixed bottom-0 w-[100vw] h-[80px] z-[10] scale-[1.2] origin-bottom navbg'>
            {content && <div className='absolute top-1/2 -translate-x-1/2 left-1/2 text-balck font-bold text-[10vw] scale-x-[1.2] text-center font-poppins'>{content}</div>}
            {   selectedComponent &&
                <div className='absolute z-[99999] w-full h-full top-0 left-0 bg-black/40'>
                    <button onClick={handleClearComponent} className='absolute top-[23%] -translate-x-1/2 left-[20%] text-lg w-10 h-6 text-white'>Close</button>
                    {selectedComponent}
                </div>
            }


            <div className='absolute bottom-0 left-1/2 -translate-x-1/2 bg-customGreen rounded-full h-[50px] w-[50px] mb-4 filter-gooey cursor-pointer'>
                <div className='nav text-customGreen text-center font-poppins'>
                    <div className="absolute hoverable left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]" onMouseEnter={() => handleIconHover('chat')} onMouseLeave={() => handleIconLeave()} onClick={() => handleIconClick('chat')}>
                        <Image src={'/wand.png'} height={32} width={32} alt='' />
                    </div>
                    <div className="absolute hoverable left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]"  onMouseEnter={() => handleIconHover('timer')} onMouseLeave={() => handleIconLeave()} onClick={() => handleIconClick('timer')}>
                        <Image src={'/timer.png'} height={32} width={32} alt='' />
                    </div>
                    <div className="absolute hoverable left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]"  onMouseEnter={() => handleIconHover('music')} onMouseLeave={() => handleIconLeave()} onClick={() => handleIconClick('music')}>
                        <Image src={'/music.png'} height={25} width={25} alt='' />
                    </div>
                    <div className="Home hoverable absolute left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]"  onMouseEnter={() => handleIconHover('home')} onMouseLeave={() => handleIconLeave()}>
                        <Link className='Home' href={'/' + id} prefetch={false}>
                        <Image src={'/home.png'} height={25} width={25} alt='' />
                    </Link>
                    </div>
                    <div className="Store hoverable absolute left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]"  onMouseEnter={() => handleIconHover('store')} onMouseLeave={() => handleIconLeave()}>
                        <Link className='Store' href={'/'+ id +'/Store'} prefetch={false}>
                        <Image src={'/cart.png'} height={25} width={25} alt='' />
                    </Link></div>
                    <div className="Challs hoverable absolute left-[0%] bg-customGreen h-11 w-11 rounded-full flex items-center justify-center hover:scale-[1.2]"  onMouseEnter={() => handleIconHover('guild')} onMouseLeave={() => handleIconLeave()}>
                        <Link className='Challs' href={'/' + id +'/Guild'} prefetch={false}>
                        <Image src={'/swords.png'} height={25} width={25} alt='' />
                    </Link></div>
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
            <div className="plate plate2 scale-75 absolute bottom-0 left-1/2 -translate-x-1/2 cursor-pointer bg-customGreen rounded-full" onClick={activate}>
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
        </div>
    )
}
