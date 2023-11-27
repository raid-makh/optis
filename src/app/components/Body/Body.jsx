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
            <section className={'bg-white h-[120vh] disappearSec'}>
                <R3fViewer filePath={'./firstPage.gltf'} />
                <div className='absolute top-0 left-0 h-full w-full flex items-center justify-center bg-white disappear trasform duration-300'>
                    <Image src={'/orbit.png'} alt='' height={500} width={500} />
                </div>
                <div className="absolute top-0 left-0 z-10 h-[40px] md:h-[80px] lg:h-[120px] w-full bg-[url('/bottom2_.png')] bg-cover rotate-[180deg] backdrop:blur-lg" />
                <div className="absolute bottom-0 left-0 z-10 h-[40px] md:h-[80px] lg:h-[120px] w-full bg-[url('/bottom2_.png')] bg-cover" />
            </section>
            {/* <section className='h-full flex it'>
            <div className="absolute top-0 left-0 z-10 h-[350px] md:h-[400px] lg:h-[480px] w-full bg-[url('/bottom3.png')] bg-bottom bg-cover" />
            <Image src={'/slogan2.png'} alt='slogan' height={500} width={500} className='absolute h-[300px] w-auto translate-x-[-180px] top-1/2 left-1/2 sm:scale-[1.2] md:h-[400px] lg:[450px]'/>
    </section>*/}
        </>

    )
}