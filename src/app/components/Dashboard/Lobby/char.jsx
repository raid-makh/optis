'use client'

import { Canvas } from "@react-three/fiber"
import { PresentationControls, PerspectiveCamera, useGLTF, OrbitControls } from "@react-three/drei"

export default function Char({ filePath, hp }) {

    const character = useGLTF(filePath.toString())
    //const emotion = useGLTF(emotionPath.toString())
    const happy = useGLTF('smileyeyes.gltf')
    const closed = useGLTF('closedeyes.gltf')
    const regular = useGLTF('regulareyes.gltf')
    const bored = useGLTF('boredeyes.gltf')
    const tired = useGLTF('tiredeyes1.gltf')
    const dead = useGLTF('deadeyes.gltf')
    const front = useGLTF('mustach.gltf')
    const up = useGLTF('backpack.gltf')


    character.scene.children[3].material.emissiveIntensity = 0.9
    character.scene.children[3].material.color = {
        r: 0,
        g: 0,
        b: 0
    }

    const emotions = [happy, regular, bored, tired, dead]
    let emotion = happy


    if (hp >= 80) {
        emotions.forEach(element => {
            element.scene.visible = false
        });

        emotions[0].scene.visible = true
        emotion = emotions[0]
        character.scene.children[3].material.emissive.b = 0
        character.scene.children[3].material.emissive.g = 1
        character.scene.children[3].material.emissive.r = 0.01

    }
    else if (hp >= 60) {
        emotions.forEach(element => {
            element.scene.visible = false
        });

        emotions[1].scene.visible = true
        emotion = emotions[1]
        character.scene.children[3].material.emissive.b = 1
        character.scene.children[3].material.emissive.g = 0.8
        character.scene.children[3].material.emissive.r = 0
    }
    else if (hp >= 40) {
        emotions.forEach(element => {
            element.scene.visible = false
        });

        emotions[2].scene.visible = true
        emotion = emotions[2]
        character.scene.children[3].material.emissive.r = 1
        character.scene.children[3].material.emissive.g = 0.8
    }
    else if (hp >= 20) {
        emotions.forEach(element => {
            element.scene.visible = false
        });

        emotions[3].scene.visible = true
        emotion = emotions[3]
        character.scene.children[3].material.emissive.r = 1
        character.scene.children[3].material.emissive.g = 0.5
    }
    else if (hp >= 0) {
        emotions.forEach(element => {
            element.scene.visible = false
        });

        emotions[4].scene.visible = true
        emotion = emotions[4]
        character.scene.children[3].material.emissive.r = 1
        character.scene.children[3].material.emissive.g = 0
        character.scene.children[3].material.emissive.b = 0
    }


    closed.scene.visible = false;


    const closeEyes = () => {
        closed.scene.visible = true;
        emotion.scene.visible = false;

    }
    const openEyes = () => {
        closed.scene.visible = false;
        emotion.scene.visible = true;

    }
    return (
        <Canvas className="w-[500px] h-[500px]" onPointerDown={closeEyes} onPointerUp={openEyes}>
            <PresentationControls
                enabled
                snap
                speed={0.5}
                polar={[-Math.PI / 3, Math.PI / 3]}
                azimuth={[-Math.PI / 3, Math.PI / 3]}
            >
                {character && <primitive object={character.scene}  />}
                {happy && <primitive object={happy.scene} />}
                {regular && <primitive object={regular.scene} />}
                {bored && <primitive object={bored.scene} />}
                {tired && <primitive object={tired.scene} />}
                {dead && <primitive object={dead.scene} />}
                {closed && <primitive object={closed.scene} />}
                {front && <primitive object={front.scene} />}
                {/*up && <primitive object={up.scene} />*/}
            </PresentationControls>
            <PerspectiveCamera makeDefault fov={10} position={[0, 0, 35]} />
            <ambientLight intensity={1} />
        </Canvas>
    )
}
