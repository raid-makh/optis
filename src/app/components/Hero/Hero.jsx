'use client'

import Image from "next/image"
import './Hero.css'
import ImageSequenceAnimation from "./getStarted"
import Link from "next/link"


export default function Home() {



  return (
    <section className="relative overflow-hidden h-[100vh] Head bg-[url('/HERObg.png')]">
      {/*<BgVideo videoUrl={'./HeroBG.mp4'}/>*/}
      {/*<Image src={'/HERObg.png'} alt="herobg" className="absolute top-0 left-0 w-full h-full -z-1" width={1000} height={1000} unoptimized/>*/}
      <Image src={'/hero2.png'} alt='hero' className="heroImage" width={1000} height={1000} />
      <div className="heroText absolute flex items-center sm:top-[60px] top-0 left-[50px] flex-col">
        {/*<Image src={'/greenBubble.png'} className="Bubble absolute -z-1 " width={1500} height={1500} alt="bubble"/>
          <Image src={'/bubbleFence.png'} className="Bubble Fence absolute -z-2 scale-200" width={1500} height={1500} alt="bubble"/>
          <h1>Gamify</h1>
          <h1>Your Daily</h1>
          <h1>Quests !</h1>*/}
        <Image className="relative" src={'/HeroSlogan.png'} alt='slogan' height={500} width={500}/>
        <div className="relative Sequence z-10">
          <Link href={'/Signup'} prefetch={false}>
            <ImageSequenceAnimation />
          </Link>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 z-2 h-[40px] md:h-[80px] w-full bg-[url('/bottom1.png')] "/>
    </section>
  )
}
