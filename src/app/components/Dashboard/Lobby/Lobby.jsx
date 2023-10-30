'use client'

import { Canvas } from "@react-three/fiber"
import { PerspectiveCamera, PresentationControls, useGLTF } from "@react-three/drei"
import { useEffect } from "react"
import LevelPanel from "./LevelPanel"
import HpXp from "./HpXp"
import Image from "next/image"

export default function Lobby() {
    const filePath = '/char.gltf';
    const character = useGLTF(filePath)

    return (
        <div className="relative h-full w-full bg-[url('/defult.png')] bg-auto bg-no-repeat bg-bottom">
            <div className="w-full h-full absolute top-0 left-0 -z-1 flex items-center justify-center">
                <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] md:h-[600px] md:w-[600px]">
                    <Canvas className="w-[500px] h-[500px]">
                        <PresentationControls
                            enabled
                            snap
                            speed={0.5}
                            polar={[-Math.PI / 3, Math.PI / 3]}
                            azimuth={[-Math.PI / 3, Math.PI / 3]}
                        >
                            {character && <primitive object={character.scene} />}
                        </PresentationControls>
                        <PerspectiveCamera makeDefault fov={10} position={[0, 0, 35]} />
                        <ambientLight intensity={1} />
                    </Canvas>
                </div>
            </div>
            <div className="absolute flex flex-row top-0 left-0 origin-top-left scale-[0.38] m-3 sm:scale-[0.5] md:scale-[0.7]">
                <LevelPanel maxValue={100} value={35} />
                <HpXp hp={76} xp={50}/>
            </div>
            <Image src={'/map.png'} alt="map" height={100} width={100} className="absolute bottom-0 left-0 m-6 origin-bottom-left scale-75 sm:scale-100 md:scale-125"/>
            <Image src={'/profile-user.png'} alt="user" height={80} width={80} className="absolute top-0 right-0 m-2 origin-top-right scale-75 sm:scale-100 md:scale-125"/>
        </div>


    )
}
