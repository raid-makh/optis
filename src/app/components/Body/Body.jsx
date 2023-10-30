'use client'

import './Body.css'
import { Suspense } from "react";
import dynamic from "next/dynamic";
import UsePath from './UsePath/UsePath';
const R3fViewer = dynamic(() => import('../R3Viewer'), {
    loading: () => <h1 className="absolute top-1/2 left-1/2">Loading ...</h1>,
    ssr: false,
});
import Image from 'next/image';

export default function Body() {

    return (
        <>

            <div className='w-full h-fit mt-5 flex items-center justify-center'>
                <h1 className=' text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center text-poppins m-3'>How Does It Work?</h1>
            </div>
            <UsePath />
            <section className={'bg-white'}>
                <R3fViewer filePath={'./firstPage.gltf'} />
                <div className="absolute top-0 left-0 z-10 h-[40px] md:h-[80px] lg:h-[120px] w-full bg-[url('/bottom2_.png')] bg-cover rotate-[180deg] backdrop:blur-lg" />
            </section>
        </>

    )
}