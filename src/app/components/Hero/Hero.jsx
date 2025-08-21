'use client'

import Image from "next/image"
import './Hero.css'
import ImageSequenceAnimation from "./getStarted"
import Link from "next/link"


export default function Home() {



  return (
    <section className="h-[110vh] hero">
      <Image src={'/heroThumb.png'} height={726} width={757} alt="" className="absolute top-[60%] left-[75%] -translate-x-1/2 -translate-y-1/2 h-auto w-[50%]" unoptimized />
      <div className="absolute top-[120px] left-[89px] w-[34%] h-[68%] flex items-start flex-col justify-start">
        <div className="text-[71px] text-[rgb(32,68,10)] font-black text-left w-full leading-[1.125] scale-x-[1.1] tracking-[17px] mb-[40px] origin-left">
          Gamify Your Daily Tasks
        </div>
        <div className="hoverWords w-[80%] text-base font-light text-black leading-normal h-[111.062px] tracking-widest text-justify scale-x-[1.1] origin-left">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
        </div>
        <div className="w-full flex items-center justify-center">
        <div className="relative Sequence z-10">
            <Link href={'/Signup'} prefetch={false}>
              <ImageSequenceAnimation />
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 z-[10] h-[40px] md:h-[80px] w-full bg-[url('/bottom1.png')] "/>
    </section>
  )
}


/*
    <section className="relative overflow-hidden h-[100vh] Head bg-[url('/HERObg.png')]">
      <Image src={'/hero2.png'} alt='hero' className="heroImage" width={1000} height={1000} />
      <div className="heroText absolute flex items-center sm:top-[60px] top-0 left-[50px] flex-col">
        {/*<Image src={'/greenBubble.png'} className="Bubble absolute -z-1 " width={1500} height={1500} alt="bubble"/>
          <Image src={'/bubbleFence.png'} className="Bubble Fence absolute -z-2 scale-200" width={1500} height={1500} alt="bubble"/>
          <h1>Gamify</h1>
          <h1>Your Daily</h1>
          <h1>Quests !</h1>
          <Image className="relative" src={'/HeroSlogan.png'} alt='slogan' height={500} width={500}/>

        </div>
        <div className="absolute bottom-0 left-0 z-2 h-[40px] md:h-[80px] w-full bg-[url('/bottom1.png')] "/>
      </section>

*/