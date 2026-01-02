import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'

function App() {
  let [showContent, setShowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    })
    .to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function() {
        if(this.progress() >= .9){
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
  }
  });
});

  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    });
    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.to(".character", {
      scale: 1.4,
      x:"-50%",
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.to(".text", {
      scale: 1,
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth- 0.5) * 40;
      gsap.to(".main .text", {
      x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
      x: xMove,
      });
      gsap.to(".bg", {
      x: xMove * 1.7,
      });
    })
  }, [showContent]);

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-100 w-full h-screen overflow-hidden bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  JINX
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          <div className="landing overflow-hidden relative h-screen bg-black">
            <div className="navbar absolute top-0 left-0 z-10 w-full py-5 px-5 ">
              <div className='logo flex gap-7'>
                <div className="lines flex flex-col gap-1.25">
                  <div className="line w-15 h-2 bg-white"></div>
                  <div className="line w-8 h-2 bg-white"></div>
                  <div className="line w-5 h-2 bg-white"></div>
                </div>
                <h3 className="text-4xl -mt-2 leading-none text-white">Arcane</h3>
              </div>
            </div>
            
            <div className="imagesdiv relative overflow-hidden w-full h-screen">
              <img 
                className="absolute sky scale-[1.5] rotate-[-20deg] top-0 left-0 w-full h-full object-cover"
                src="./sky.png" 
                alt="" 
              />
              <img 
                className="absolute bg scale-[1.8] -rotate-3 top-0 left-0 w-full h-full object-cover"
                src="./bg.png" 
                alt=""
              />
              <div className="text text-white flex flex-col gap-2 absolute top-30 left-1/2 -translate-x-1/2 scale-[1.4] rotate-[-10deg]">
                <h1 className="text-9xl leading-none ml-55">ARCANE</h1>
                <h1 className="text-8xl leading-none ml-15">LEAGUE of LEGENTS</h1>
              </div>
              <img 
                className="absolute character -bottom-[150%] left-1/2 -translate-x-1/2 scale-[3] rotate-[-20deg]"
                src="./girlbg.png" 
                alt=""
              />
            
            </div>
            <div className="btmbar text-white absolute bottom-0 left-0 w-full py-15 px-10 bg-linear-to-t from-black to-transparent">
              <div className="flex gap-4 items-center">
                <i className="text-4xl ri-arrow-down-line"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">Scroll Down</h3>
              </div>

              <img 
                className="absolute h-11.25 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
                src="./ps5.png" 
                alt="" 
                />
            </div>
          </div>
          <div className="w-full h-screen flex items-center justify-center bg-black">
            <div className="cntnr flex text-white w-full h-[80%]">
              <div className="limg relative w-1/2 h-full">
            <img className="absolute scale-[0.6] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                 src="./imag.png" 
                 alt=""
            />
            </div>
            <div className="rg w-[30%]">
              <h1 className="text-4xl">But He Didn't Make Jinx.</h1>
              <h1 className="text-5xl">You Did.</h1>
              <p className="mt-10 text-x font-[Helvetica_Now_Display]">
                This interface isn’t meant to be read — it’s meant to be explored. 
                Every screen, transition, and interaction is designed to feel responsive, reactive, 
                and intentional, turning visual storytelling into a playable experience.
              </p>
              <p className="mt-3 text-x font-[Helvetica_Now_Display]">
                Inspired by the Arcane universe and reinterpreted through a gamified UI lens, this page blends character narrative with interface logic. 
                Motion, hierarchy, and feedback work together like game mechanics — guiding attention, rewarding interaction, and maintaining flow.
              </p>
              <p className="mt-10 text-x font-[Helvetica_Now_Display]">
                Built as a concept for modern, game-inspired web experiences, this project demonstrates how UI systems, animation, 
                and narrative design can merge to create interfaces that feel alive, immersive, and controlled — even in chaos.
              </p>
              <button className="mt-8 bg-yellow-500 px-6 py-6 text-black text-4xl">Download Now</button>
            </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App