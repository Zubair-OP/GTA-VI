import React, { useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import "./index.css";
import "remixicon/fonts/remixicon.css";

function App() {
  const [content, setcontent] = useState(false);
  useGSAP(() => {
    const t1 = gsap.timeline();

    t1.from(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
      delay: 0.5,
    });

    t1.to(".vi-mask-group", {
      rotate: 0,
      scale: 10,
      opacity: 0,
      duration: 2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
      delay: -1.8,
      onUpdate: () => {
        if (t1.progress() >= 0.9) {
          document.querySelector(".Svg").remove();
          setcontent(true);
          t1.kill();
        }
      },
    });
  });

  useEffect(() => {
    if (!content) return;

    gsap.to(".main", {
      rotate: 0,
      scale: 1,
      ease: "Expo4.inOut",
      duration: 1.4,
    });

    gsap.to(".sky", {
      scale:1.2,
      rotate:0,
      ease: "Expo4.inOut",
      duration: 1.4,
    });
    gsap.to(".bg", {
      scale:1.2,
      rotate:0,
      ease: "Expo4.inOut",
      duration: 1.4,
    });
    gsap.to(".character", {
      scale:1.2,
      rotate:0,
      ease: "Expo4.inOut",
      duration: 1.4,
      bottom:'-30%',
      delay:'-.2'
    });

    const main = document.querySelector(".main");
    if (!main) return;

    const handleMouseMove = (e) => {
      const Xmove = (e.clientX / window.innerWidth - 0.5) * 30;

      gsap.to(".imagesdiv .text", {
        x: `${Xmove * 0.8}px`,
      });
      gsap.to(".imagesdiv .sky", {
        x: `${Xmove * 0.8}px`,
      });
      gsap.to(".imagesdiv .bg", {
        x: `${Xmove * 0.8}px`,
      });
    };

    main.addEventListener("mousemove", handleMouseMove);
    return () => {
      main.removeEventListener("mousemove", handleMouseMove);
    };
  }, [content]);

  return (
    <>
      <div className="Svg flex items-center justify-center fixed w-full h-screen left-0 top-0 overflow-hidden z-10 bg-[#111]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100vw" height="100vh" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="170"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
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

      {content && (
        <div className="main w-full scale-[1.6] rotate-[-10deg]">
          <div className="landing h-screen w-full relative">
            <div className="navbar py-5 px-5 w-full flex items-center gap-5 leading-none absolute top-0 left-0 z-[10]">
              <div className="logo flex flex-col gap-1">
                <div className="lines bg-white h-1 w-8"></div>
                <div className="lines bg-white h-1 w-6"></div>
                <div className="lines bg-white h-1 w-4"></div>
              </div>
              <h3 className="text-white text-xl -mt-1">RockStar</h3>
            </div>
            <div className="imagesdiv relative w-full h-screen overflow-hidden">
              <img
                className="w-full scale-[1.5] rotate-[-10deg] sky top-0 left-0 absolute h-full object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="w-full scale-[1.6] rotate-[-15deg] bg top-0 left-0 absolute h-full object-cover"
                src="./bg.png"
                alt=""
              />
              <div className="text absolute top-[20%] flex flex-col gap-1 left-1/2  -translate-x-1/2 -translate-y-1/2  text-white text-6xl">
                <h1 className="leading-none -ml-10">grand</h1>
                <h1 className="leading-none ml-10">theft</h1>
                <h1 className="leading-none -ml-10">auto</h1>
              </div>
              <img
                className="absolute character -bottom-[150%] rotate-[-15deg] scale-[1.9] left-1/2 -translate-x-1/2  object-cover w-[400px]"
                src="./girlbg.png"
                alt=""
              />
            </div>
            <div className="footer w-full text-white py-9 px-5 bg-gradient-to-t from-black to-transparent absolute bottom-0 left-0 z-[10]">
              <div className="flex gap-5 items-center">
                <i className="ri-arrow-down-line"></i>
                <h3 className="">Scroll Down</h3>
              </div>
              <img
                className="h-[50px] absolute bottom-5 right-5"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>

          <div className=" page2 w-full h-screen bg-black flex items-center justify-center overflow-hidden px-5">
            <div className="w-full h-[100vh] py-10 flex">
              <div className="left w-1/2 h-full flex items-center justify-center">
                <img
                  className="w-full object-cover h-full"
                  src="./imag.png"
                  alt=""
                />
              </div>
              <div className="right w-[80%] h-full flex flex-col gap-5 justify-center pl-10">
                <h1 className="text-white text-6xl leading-none">About Game</h1>
                <p className="text-gray-400 text-lg w-[90%]">
                  Grand Theft Auto V is an action-adventure game developed by
                  Rockstar North and published by Rockstar Games. It was
                  released in September 2013 for PlayStation 3 and Xbox 360,
                  followed by releases for PlayStation 4 and Xbox One in
                  November 2014, and for Microsoft Windows in April 2015. The
                  game is set in the fictional state of San Andreas, which is
                  based on Southern California, and features a sprawling open
                  world that players can explore freely.
                </p>
                <button className="bg-yellow-500 w-[150px] py-3 rounded-full text-black font-bold hover:scale-105 duration-300">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
