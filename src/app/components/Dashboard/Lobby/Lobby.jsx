'use client'

import { Suspense, useRef, useEffect, useState } from "react"
import HpXp from "./HpXp"
import Image from "next/image"
import dynamic from "next/dynamic";
import Map from "./map"
import CircleProgressBar from "./circularProg"
import { useRouter } from 'next/navigation' 


const Char = dynamic(() => import('./char'), {
    loading: () => <h1 className="absolute top-1/2 left-1/2">Loading ...</h1>,
    ssr: false,
});


export default function Lobby({ Data }) {

    const router = useRouter();
    const { HP, XP, LVL, RANK, COINS } = Data
    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const map = useRef(null)
    const char = useRef(null)

    useEffect(() => {
        map.current = document.querySelector('.map')
        char.current = document.querySelector('.char')
    }, [])


    function DisplayMap() {
        map.current.classList.toggle('display-map')
        char.current.classList.toggle('visible-char')

    }

    const handleProfileClick = () => {
        setIsProfileOpen(!isProfileOpen)
    }

    const Logout = () => {
        //SetCookie('userId', null)
        document.cookie = `userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        router.replace('/')
    }
    return (
        <div className="relative h-[100vh] w-full bg-[url('/lobbyBG1.png')] bg-auto bg-no-repeat bg-center">
            <div className="w-full h-full absolute top-0 left-0 -z-1 flex items-center justify-center">
                <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] md:h-[600px] md:w-[600px] char">
                    <Suspense fallback={null}>
                        <Char filePath={'/char.gltf'} hp={HP} />
                    </Suspense>
                </div>
            </div>
            <div className="absolute flex flex-row top-0 left-0 origin-top-left scale-[0.38] m-3 sm:scale-[0.5] md:scale-[0.7] z-10">
                <CircleProgressBar circleWidth={'200'} percentage={LVL} />
                <div className="flex flex-col justify-center items-start">
                    <HpXp hp={HP} xp={XP} />
                    <h1 className=" font-poppins text-border-sm-white text-2xl ml-6 mt-0">Rank # <span className="text-customGreen">{RANK ? RANK : 10000}</span></h1>
                    <h1 className=" font-poppins text-border-sm-white text-2xl ml-6 mt-0"><span className="text-customGreen">{COINS ? COINS : 0}
                        <Image src={'/coin.png'} height={19} width={19} alt="" className=" mx-4 inline-block" />
                    </span></h1>
                </div>
            </div>
            {/*<Image src={'/map.png'} alt="map" height={100} width={100} className="absolute bottom-0 left-0 m-6 origin-bottom-left scale-75 sm:scale-100 md:scale-125" />*/}
            <div className="h-[150px] w-[150px] absolute bottom-0 left-0 m-6 origin-bottom-left scale-75 sm:scale-100 md:scale-125 lg:scale-150 cursor-pointer z-10" onClick={DisplayMap}>
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-[150%]] w-[150%] absolute -z-1 -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                    <path stroke="rgb(25, 245, 5)" fill="#FFFFFF" d="M70.5,-23.1C78.9,2.9,64.6,36,40.6,52.7C16.7,69.3,-16.9,69.4,-35.4,54.5C-54,39.7,-57.5,9.9,-49.1,-16.1C-40.7,-42.1,-20.3,-64.4,5.4,-66.1C31.1,-67.8,62.1,-49.1,70.5,-23.1Z" transform="translate(100 100)" />
                </svg>
                <Image src={'/map1.png'} height={150} width={150} alt="map" className="relative" />
            </div>
            <div className="absolute top-0 right-0 m-2 origin-top-right scale-75 sm:scale-100 md:scale-125 z-10">
                <Image src={'/profile.png'} alt="user" height={80} width={80}  unoptimized  onClick={handleProfileClick}/>
                {
                    isProfileOpen ? <div className="text-red-500 font-poppins  bg-black/40 p-2 rounded-lg " onClick={Logout}>Log Out</div> : null
                }

            </div>
            <div className="map absolute top-0 left-0 w-full h-full clip-path" >
                <span className="clip-path-pre w-full h-full absolute top-0 left-0" />
                <Map xp={XP} />
            </div>
        </div>

    )
}
