'use client'

import './Body.css'
import Image from 'next/image';
import { useEffect } from 'react';
import Aos from "aos";
import 'aos/dist/aos.css';

export default function Body() {


    useEffect(() => {
        Aos.init()

        const texts = document.querySelectorAll('.text');
        const images = document.querySelectorAll('.image');
        const heights = ['28.22%', '46%', '46.16%', '73%']

        function resetStyles() {
            texts.forEach((text) => {
                text.style.fontWeight = 'normal';
                text.style.color = 'black';
            });
            images.forEach((img, index) => {
                img.style.top = heights[index];
            });
        }

        texts.forEach((text) => {
            text.addEventListener('mouseover', (event) => {
                const imageNumber = event.target.getAttribute('data-image');
                images.forEach((img, index) => {
                    const imgNumber = img.getAttribute('data-image');
                    if (imgNumber === imageNumber) {
                        const currentTop = parseInt(window.getComputedStyle(img).top);
                        img.style.transition = 'top 0.3s ease-in-out';
                        img.style.top = `${currentTop - 100}px`;
                    }
                });
            });

            text.addEventListener('mouseleave', resetStyles);
        });

        images.forEach((img) => {
            img.addEventListener('mouseover', (event) => {
                const imageNumber = event.target.getAttribute('data-image');
                texts.forEach((text) => {
                    const textNumber = text.getAttribute('data-image');
                    if (textNumber === imageNumber) {
                        text.style.fontWeight = 'bold';
                        text.style.color = 'black';

                    } else {
                        text.style.fontWeight = 'normal';
                        text.style.color = 'black';
                    }
                });
            });

            img.addEventListener('mouseleave', resetStyles);
        });

        function wrapWordsInSpans(textContent) {
            const words = textContent.split(' ');
            const wrappedWords = words.map((word) => `<span class="hover:font-bold duration-200">${word}</span>`);
            return wrappedWords.join(' ');
        }

        const elements = document.querySelectorAll('.hoverWords');
        elements.forEach((element) => {
            const originalContent = element.textContent;
            const wrappedContent = wrapWordsInSpans(originalContent);
            element.innerHTML = wrappedContent;
        });


    }, [])



    return (
        <>
            <section className='h-[100vh] font-poppins pt-12'>
                <Image data-aos='fade-up' data-aos-duration='500' data-aos-anchor-placement='center-bottom' src={'/heroBGBub.png'} height={557} width={584} alt='' unoptimized className='w-full h-auto absolute bottom-0' />
                <div className='w-[90%] flex p-5 absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 items-start justify-center'>
                    <div className='mr-[60px] w-[35%] flex justify-center items-stert flex-col scale-x-[1.1] origin-right tracking-wider'>
                        <div data-aos='fade-right' data-aos-duration='500' className='text-[56px] text-border-sm-white w-full text-[rgb(20,51,6)] font-bold leading-[1.589] text-right'>
                            <span className='hover:tracking-widest duration-300'>Fully</span>
                            <br />
                            <span className='hover:tracking-widest duration-300'>Interactive &</span>
                            <br />
                            <span className='hover:tracking-widest duration-300 text-right'>Customisable</span>
                            <br />
                            <span className='hover:tracking-widest duration-300'>Character</span>
                            <br />
                        </div>
                        <div data-aos='fade-in' data-aos-delay='-200' data-aos-duration='200' data-aos-anchor-placement="top-bottom" className='text-[19px] text-[rgb(20,51,6)] leading-[1.2] text-right w-full hoverWords cursor-default '>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
                        </div>
                    </div>
                    <Image data-aos='fade-left' data-aos-duration='500' src={'/vh1.png'} height={557} width={584} className='' alt='' unoptimized />
                </div>
            </section>
            <section className='relative h-[1148px]'>
                <div className=''>
                    <div data-aos='fade-right-up' data-aos-delay='200' data-aos-duration='500' className='absolute z-10 top-[12.16%] font-bold tracking-widest left-[5.62%] text-[56px] text-border-sm-white text-[rgb(20,51,6)] leading-[1.589] text-right' style={{ transform: 'matrix( 1.1,-0.80025075823463,0,1,0,0)' }}>
                        Ituitive <br />
                        User Inerface
                    </div>
                    <div className='absolute left-[68%] top-[5%] flex flex-row items-center justify-between font-normal tracking-[4px] origin-bottom-left text-[30px] z-[1001] text-white leading-[2.637]' style={{ transform: 'matrix( 0.49648293184546,0.34977549873748,0.10734954678283,0.53453942965579,0,0)' }}>
                        <span data-image="1" className='text mr-[60px] duration-200 hover:bg-white rounded-full px-3'>Tasks</span>
                        <span data-image="2" className='text mr-[60px] text-black duration-200 hover:bg-white rounded-full px-3'>Projects</span>
                        <span data-image="3" className='text mr-[60px] duration-200 hover:bg-white rounded-full px-3'>Guild</span>
                        <span data-image="4" className='text mr-[60px] duration-200 hover:bg-white rounded-full px-3'>Events</span>
                    </div>
                    <Image src={'/herotex2.png'} height={557} width={584} alt='' unoptimized className='w-full h-auto absolute top-0' />
                    <Image src={'/polytree.png'} height={347} width={584} alt='' unoptimized className='w-[41%] h-auto absolute top-[-10%] left-[30%]' />
                    <Image src={'/rocks.png'} height={347} width={584} alt='' unoptimized className='w-[27%] h-auto absolute top-[20%] left-[18%]' />
                    <Image src={'/heroThumb2.png'} height={347} width={584} alt='' unoptimized className=' absolute w-[28.23%] h-auto left-[34.31%] top-[11.32%]' />
                    <Image data-image="1" data-aos='fade-down' data-aos-duration='500' src={'/taskCard.png'} height={300} width={500} alt='' unoptimized className='raisable absolute w-[31.69%] h-auto left-[70%] top-[28.22%] image' style={{ transform: 'matrix( 1.47051333257726,-1.14185344157579,2.29642735331009,1.82390819134692,0,0)', scale: '0.3' }} />
                    <Image data-image="2" data-aos='fade-down' data-aos-duration='500' src={'/projectCard.png'} height={300} width={500} alt='' unoptimized className='raisable absolute w-[33.84%] left-[45.92%] top-[46%] h-auto scale-x-[1.1] image' style={{ transform: 'matrix( 1.47051333257726,-1.14185344157579,2.29642735331009,1.82390819134692,0,0)', scale: '0.3' }} />
                    <Image data-image="3" src={'/guildstamp.png'} height={347} width={584} alt='' unoptimized className='image absolute w-[40%] h-auto left-[0] top-[46.16%] ' />
                    <Image data-image="4" data-aos='fade-down' data-aos-duration='500' src={'/eventCard.png'} height={300} width={500} alt='' unoptimized className='raisable absolute w-[40%] scale-x-[1.3] left-[18%] top-[73%] z-20 h-auto hover:top-[60%] image' style={{ transform: 'matrix( 1.47051333257726,-1.14185344157579,2.29642735331009,1.82390819134692,0,0)', scale: '0.3' }} />
                    {/*<div className='z-20 h-[300px] w-[150%] top-[40%] left-0 absolute origin-top bg-black' style={{ transform: 'matrix( 1.47051333257726,-1.14185344157579,2.29642735331009,1.82390819134692,0,0)', scale: '0.3' }}>
                        <Image data-image="1" src={'/taskCard.png'} height={300} width={500} alt='' unoptimized className='image scale-x-[1.1] origin-right h-full w-auto top-0 right-0 absolute  w -[40%] h -auto left -[0] top -[46.16%] ' />
                        <Image data-image="2" src={'/projectCard.png'} height={300} width={500} alt='' unoptimized className='image h-full w-auto ml-[150px] absolute left-1/2 top-0 scale-x-[1.3] origin-right -translate-x-1/2' />
                        <Image data-image="4" src={'/EventCard.png'} height={300} width={500} alt='' unoptimized className='image h-full top-0 left-0 w-auto absolute scale-x-[1.3] origin-right' />

                    </div>*/}
                </div>
            </section>
            <section className='h-[1147px] w-[100vw] overflow-hidden'>
                <Image src={'/herotex2_5_1.png'} height={973} width={1345} alt="" className='absolute top-0 left-0 w-[71%] h-full' />
                <div className='absolute left-[5%] top-[17%] w-[31.61%] z-10 flex items-start justify-start flex-col'>
                    <div className='mb-6 text-[50px] text-border-sm-white w-full text-[rgb(20,51,6)] font-bold leading-[1.589] text-left scale-x-[1.3] origin-left tracking-wider'>
                        Make Your <br /> Own Identity
                    </div>
                    <span className='mb-[49px] text-xl text-white leading-[1.2] scale-x-[1.25] origin-left tracking-wide'>Lorem Ipsum</span>
                    <span className='text-sm w-[60%] text-white leading-[1.714] scale-x-[1.2] origin-left tracking-wider font-light text-justify hoverWords cursor-default'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
                    </span>
                </div>
                <div className='absolute left-[4.5%] top-[57%] w-[38.46%] flex items-start justify-center'>
                    <span className=' hover:underline text-[35px] text-white font-bold leading-[1.2] text-right scale-x-[1.2] origin-right mr-5 font-poppins hover:mr-6 duration-300 cursor-pointer'>
                        Discover <br />
                        More <br />
                        <span className=' no-underline'>{'>'}</span>
                    </span>
                    <div className='bg-[rgb(93,200,127)] w-[284px] h-[379px] rounded-[31px] flex items-center justify-center flex-col overflow-hidden'>
                        <Image src={'/robotSticker4.png'} height={300} width={300} alt="" className='' />
                        <span className='text-[25px] text-white font-bold leading-[3.194] text-center'>Lorem Ipsum</span>
                    </div>
                    <div className='absolute bottom-0 w-full h-[50%] bg-gradient-to-t from-[#65ff59] to-[transparent]'></div>
                </div>
                <div data-aos='fade-up' data-aos-duration='500' className='display-card w-[416px] h-[752px] rounded-3xl absolute top-[14.11%] left-[43.76%] bg-white shadow-2xl'>
                    <div className="absolute duration-300 rounded-[25px] w-full h-full -z-1 bg-gradient-to-tr from-[#d1f7c1] to-[#ecffe3] opacity-0" />
                    <div className='h-[86px] rounded-bl-[25px] rounded-br-[25px] w-full absolute flex items-center justify-between px-[40px] flex-row bottom-0 bg-gradient-to-tr from-[#30ff00] to-[#40d32c]'>
                        <div className="h-4 w-4 cursor-pointer flex justify-center items-center">
                            <Image src={'/choices2.png'} height={5} width={16} alt="" />
                        </div>
                        <div className=" flex items-center flex-row ">
                            <span className="mx-4 text-md text-white leading-[5.703] text-center scale-x-[1.1]">200</span>
                            <Image src={'/coin.png'} height={19} width={19} alt="" />
                        </div>
                    </div>
                    <span className='cardTitle duration-300 w-[80%] absolute left-1/2 top-[78%] tracking-wider scale-x-[1.2] text-[28.736px] text-[rgb(82,224,19)] font-semibold  text-center -translate-x-1/2'>QuBot Collection</span>
                    <Image src={'/robotSticker2.png'} height={268} width={225} alt="" className='LeftRobot duration-300 absolute left-0 -translate-x-1/2 top-[40%]' />
                    <Image src={'/robotSticker3.png'} height={207} width={192} alt="" className='RightRobot duration-300 absolute right-[15px] translate-x-1/2 top-[45%]' />
                    <Image src={'/robotSticker.png'} height={676} width={493} alt="" className='CenterRobot h-auto origin-bottom duration-300 absolute left-1/2 -translate-x-1/2 top-2' />
                </div>
                <div className='w-[20%] absolute right-[20px] top-[15.67%] flex flex-col justify-center items-center'>
                    <span className='mb-4 text-[19px] text-black leading-[1.2] text-center font-light tracking-wide scale-x-[1.3]'>Other Popular <br /> Goods</span>
                    <div className='w-[80%] flex flex-row items-start justify-center mb-4 hover:scale-[0.9] duration-200 cursor-pointer'>
                        <div className='mr-5 h-[100px] w-[100px] rounded-xl bg-emerald-900 opacity-30'>
                        </div>
                        <div className='w-[60%] text-[17px] text-black leading-[1.2] text-left tracking-wider scale-x-[1.2] origin-left font-light'>
                            Lorem ipsum dolor sit amet
                        </div>
                    </div>
                    <div className='w-[80%] flex flex-row items-start justify-center mb-4 hover:scale-[0.9] duration-200 cursor-pointer'>
                        <div className='mr-5 h-[100px] w-[100px] rounded-xl bg-emerald-900 opacity-30'>
                        </div>
                        <div className='w-[60%] text-[17px] text-black leading-[1.2] text-left tracking-wider scale-x-[1.2] origin-left font-light'>
                            Lorem ipsum dolor sit amet
                        </div>
                    </div>
                    <div className='w-[80%] flex flex-row items-start justify-center mb-4 hover:scale-[0.9] duration-200 cursor-pointer'>
                        <div className='mr-5 h-[100px] w-[100px] rounded-xl bg-emerald-900 opacity-30'>
                        </div>
                        <div className='w-[60%] text-[17px] text-black leading-[1.2] text-left tracking-wider scale-x-[1.2] origin-left font-light'>
                            Lorem ipsum dolor sit amet
                        </div>
                    </div>
                    <div className='w-[80%] flex flex-row items-start justify-center mb-4 hover:scale-[0.9] duration-200 cursor-pointer'>
                        <div className='mr-5 h-[100px] w-[100px] rounded-xl bg-emerald-900 opacity-30'>
                        </div>
                        <div className='w-[60%] text-[17px] text-black leading-[1.2] text-left tracking-wider scale-x-[1.2] origin-left font-light'>
                            Lorem ipsum dolor sit amet
                        </div>
                    </div>
                </div>
            </section>
            <section className='h-[1080px]'>
                <Image src={'/herotex3.png'} height={973} width={1345} alt="" className='absolute top-[-2px] left-0 w-full h-auto' />
                <Image data-aos='fade-right' src={'/phones.png'} height={852} width={927} alt="" className='absolute top-[17.78%] left-[0] w-[50.92%] h-auto' unoptimized />
                <div data-aos='fade-left' className='text-[79px]  text-[rgb(21,56,34)] font-bold leading-[1.367] text-right absolute top-[29.35%] left-[44.08%] w-[44.60%] scale-x-[1.2] origin-right tracking-wider'>
                    <span className='hover:tracking-widest duration-300'>Enjoy </span>
                    <span className='hover:tracking-widest duration-300'>an </span>
                    <br />
                    <span className='relative'>
                        <span className='hover:tracking-widest duration-300'>AI</span>
                        <Image src={'/shines.png'} height={30} width={30} alt="" className="absolute top-0 -left-5 hover:hue-rotate-180" />
                    </span>
                    -
                    <span className='hover:tracking-widest duration-300'>Powered</span>
                    <br />
                    <span className='hover:tracking-widest duration-300'>Experience</span>
                </div>

            </section>
            <section className='h-[972px]'>
                <Image src={'/herotex4.png'} height={973} width={1358} alt="" className='absolute top-0 left-0 w-full h-auto ' />
                <Image src={'/guildPage.png'} height={661} width={1024} alt="" className='absolute top-[17%] left-1/2 -translate-x-1/2 w-[75%]] h-auto ' />
                <div className='text-[79px] text-[rgb(21,56,34)] text-border-sm-white font-bold leading-[1.367] text-center -translate-x-1/2 scale-x-[1.1] tracking-wide absolute left-1/2 top-[55px] cursor-default'>
                    <span className='hover:tracking-widest duration-300'>Join </span>
                    <span className='hover:tracking-widest duration-300'>Guild</span>
                    <br />
                    <span className='hover:tracking-widest duration-300'>&</span>
                    <span className='hover:tracking-widest duration-300'> Collaborate</span>
                </div>
                

            </section>

        </>

    )
}



/*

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
    </section>
    <svg 
 xmlns="http://www.w3.org/2000/svg"
 xmlns:xlink="http://www.w3.org/1999/xlink"
 width="955px" height="1148px">
<image  x="0px" y="0px" width="955px" height="1148px"  xlink:href="data:img/png;base64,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" />
</svg>
*/