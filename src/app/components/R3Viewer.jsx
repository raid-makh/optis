'use client'

import { Canvas } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls, PerspectiveCamera, PresentationControls, useGLTF } from "@react-three/drei";
import { useEffect, useState, useRef } from 'react';

export default function R3fViewer({filePath}) {
  const containerRef = useRef();
  const sceneRef = useRef();

  function GLTFViewer() {
    //const [gltf, setGltf] = useState(null);

     /* const loader = new GLTFLoader();
      loader.load(filePath, (gltf) => {
        setGltf(gltf);

        if (sceneRef.current) {
          sceneRef.current.rotation.z = Math.PI / 3;
        }
      });*/
      const gltf = useGLTF(filePath)


    return gltf && <primitive object={gltf.scene} ref={sceneRef} />;
  }

  useEffect(() => {
    const handleResize = () => {
      const { clientWidth, clientHeight } = containerRef.current;
      const canvas = document.querySelector('.threedContainer canvas');
      canvas.style.width = `${clientWidth}px`;
      canvas.style.height = `${clientHeight}px`;
    };

    handleResize();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute threedContainer w-full h-full"
      style={{ width: '100%', height: '100%' }}
    >
      <Canvas className="w-full h-full bg-white">
        <GLTFViewer />
        <OrbitControls
          enableRotate
          enableDamping
          enablePan={false}
          enableZoom={false}
        />
        <ambientLight intensity={2.5} />
        <PerspectiveCamera makeDefault fov={50} position={[0, 0, 15]} />
      </Canvas>
    </div>
  );
}
