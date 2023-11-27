import Image from "next/image"
import { useEffect, useState, useRef } from "react";
import './UsePath.css'

export default function UsePath() {
  const containerRef = useRef(); 

  useEffect(() => {
    let isHovered = false; 

    const scrollbox = document.getElementById("control-scrollbox");
    const scrollCircle = document.getElementById("scroll-circle");
    const content = document.getElementById("content");

    const handleScroll = () => {
      if (isHovered) {
        content.style.top = "-" + scrollbox.scrollTop + "px";
        scrollCircle.style.paddingTop = (scrollbox.scrollTop * 2 + 300) + "px";
      }
    };

    scrollbox.addEventListener("scroll", handleScroll);

    const container = containerRef.current;

    const handleMouseEnter = () => {
      isHovered = true;
      handleScroll(); 
    };

    const handleMouseLeave = () => {
      isHovered = false;
    };

    if (container) {
      container.addEventListener("mouseenter", handleMouseEnter);
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      scrollbox.removeEventListener("scroll", handleScroll);
      if (container) {
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);


  return (
    <section className="relative h-fit p-10 flex items-center justify-center">
      <div className="relative w-fit h-fit scale-[0.35] sm:scale-[0.5] md:scale-[0.8] lg:scale-[1.1]">
        <div id="visible-scrollbox">
          <div id="visible-scrollbox-cirle"></div>
          <div id="content" className="w-[200px]">
            <div id="scroll-circle"></div>
            <h1>How to use?</h1>
            <p className="">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, voluptate! Nostrum, commodi possimus eaque veniam excepturi quod quaerat ut tempore laborum, saepe aliquid tempora sed blanditiis! At eos autem error?
              Molestias magnam unde repellat similique soluta obcaecati consectetur ut. Necessitatibus odit, neque atque quod officiis ex facere excepturi animi, recusandae cupiditate delectus. Iusto eius, modi ducimus expedita atque facilis quam?
              Nisi, ad quos quaerat reprehenderit incidunt qui numquam aspernatur, modi est dolore pariatur earum consequatur nobis. Ab sit corporis corrupti voluptas qui quis, quasi dolorum enim reprehenderit? Facere, nihil asperiores.
              Nihil culpa architecto hic ipsum voluptate quas voluptas natus incidunt quibusdam maxime eum id aliquam accusamus repudiandae ea cupiditate iste libero adipisci quia illum sed, similique delectus dolorum odit. Sit!
              Harum, iusto ea nesciunt ad non impedit at error minima quia rerum iure corporis, optio assumenda repellat nobis cupiditate officia qui in, magnam sint nulla molestiae id. Qui, assumenda dolores.
            </p>
          </div>
          <div className="absolute bottom-0 left-0 z-10 w-full h-10 bg-gradient-to-t from-white to-transparent" />
        </div>
        <div id="control-scrollbox">
          <div id="scroll-length" ref={containerRef}></div>
        </div>
        <div id="top-circle">
          <Image className="h-full w-full" src={'/optislogo.png'} alt="" height={100} width={100} unoptimized />
        </div>
      </div>
    </section>

  );
}
