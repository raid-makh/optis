'use client'

import { Suspense, useRef, useEffect } from "react"
import LevelPanel from "./LevelPanel"
import HpXp from "./HpXp"
import Image from "next/image"
import dynamic from "next/dynamic";
import Map from "./map"
import CircleProgressBar from "./circularProg"


const Char = dynamic(() => import('./char'), {
    loading: () => <h1 className="absolute top-1/2 left-1/2">Loading ...</h1>,
    ssr: false,
});


export default function Lobby() {

    const hp = 90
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

    return (
        <div className="relative h-[100vh] w-full bg-[url('/lobbyBG1.png')] bg-auto bg-no-repeat bg-center">
            <div className="w-full h-full absolute top-0 left-0 -z-1 flex items-center justify-center">
                <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] md:h-[600px] md:w-[600px] char">
                    <Suspense fallback={null}>
                        <Char filePath={'/char.gltf'} hp={hp} />
                    </Suspense>
                </div>
            </div>
            <div className="absolute flex flex-row top-0 left-0 origin-top-left scale-[0.38] m-3 sm:scale-[0.5] md:scale-[0.7] z-10">
                {/*<LevelPanel maxValue={100} value={35} />*/}
                <CircleProgressBar circleWidth={'200'} percentage={70} />
                <HpXp hp={hp} xp={50} />
            </div>
            {/*<Image src={'/map.png'} alt="map" height={100} width={100} className="absolute bottom-0 left-0 m-6 origin-bottom-left scale-75 sm:scale-100 md:scale-125" />*/}
            <div className="h-[150px] w-[150px] absolute bottom-0 left-0 m-6 origin-bottom-left scale-75 sm:scale-100 md:scale-125 lg:scale-150 cursor-pointer z-10" onClick={DisplayMap}>
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-[150%]] w-[150%] absolute -z-1 -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                    <path stroke="rgb(25, 245, 5)" fill="#FFFFFF" d="M70.5,-23.1C78.9,2.9,64.6,36,40.6,52.7C16.7,69.3,-16.9,69.4,-35.4,54.5C-54,39.7,-57.5,9.9,-49.1,-16.1C-40.7,-42.1,-20.3,-64.4,5.4,-66.1C31.1,-67.8,62.1,-49.1,70.5,-23.1Z" transform="translate(100 100)" />
                </svg>
                <Image src={'/map1.png'} height={150} width={150} alt="map" className="relative" />
            </div>
            <Image src={'/profile.png'} alt="user" height={80} width={80} className="absolute top-0 right-0 m-2 origin-top-right scale-75 sm:scale-100 md:scale-125 z-10" unoptimized />
            <div className="map absolute top-0 left-0 w-full h-full clip-path" >
                <span className="clip-path-pre w-full h-full absolute top-0 left-0" />
                <Map xp={50} />
            </div>
        </div>


    )
}
