"use client";
import { memo, useRef, useEffect, useCallback, useState } from "react";
import { motion } from "framer-motion";

import Image from "next/image";
import heroImg from "../assets/user.svg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useIntro } from "./IntroWrapper";

const Hero = memo(function Hero() {
  const { introComplete } = useIntro();
  const firstText = useRef(null);
  const secondText = useRef(null);
  const slider = useRef(null);
  const xPercentRef = useRef(0);
  const directionRef = useRef(-1);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(slider.current, {
        scrollTrigger: {
          trigger: document.documentElement,
          scrub: 0.5,
          start: 0,
          end: window.innerHeight,
          onUpdate: (e) => (directionRef.current = e.direction * -1),
        },
        x: "-500px",
      });
    });

    let animationId;
    const animate = () => {
      if (xPercentRef.current < -100) {
        xPercentRef.current = 0;
      } else if (xPercentRef.current > 0) {
        xPercentRef.current = -100;
      }
      if (firstText.current && secondText.current) {
        gsap.set(firstText.current, { xPercent: xPercentRef.current });
        gsap.set(secondText.current, { xPercent: xPercentRef.current });
      }
      xPercentRef.current += 0.1 * directionRef.current;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      ctx.revert();
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      className={`relative w-full h-screen mx-auto banner overflow-hidden`}
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={introComplete ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`absolute inset-0 top-[120px] sm:top-[150px] z-10 max-w-7xl mx-auto sm:px-16 px-6 flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <motion.div
            initial={{ scale: 0 }}
            animate={introComplete ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-5 h-5 rounded-full bg-[#915EFF]"
          />
          <motion.div
            initial={{ height: 0 }}
            animate={introComplete ? { height: "auto" } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-1 sm:h-80 h-40 violet-gradient"
          />
        </div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`font-black lg:text-[90px] md:text-[70px] sm:text-[60px] xs:text-[50px] text-[40px] leading-tight lg:leading-[115px] mt-20 text-white`}
          >
            Hi, I'm{" "}
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={introComplete ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-[60px] lg:text-[110px] block pb-2"
            >
              Varsha
            </motion.span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-5"
          >
            <a
              href="https://www.linkedin.com/in/varsha-e-439330253/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#915EFF] py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary hover:bg-purple-700 transition-all duration-300 flex items-center gap-2"
            >
              LinkedIn
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={introComplete ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="sliderContainer z-0"
      >
        <div
          ref={slider}
          className="slider overflow-hidden text-secondary/30 text-[50px] sm:text-[80px] md:text-[120px] lg:text-[180px] pointer-events-none"
        >
          <p ref={firstText}>Java Developer.</p>
          <p ref={secondText}>Java Developer.</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={introComplete && imageLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <Image
          fetchPriority="high"
          src={heroImg}
          alt="hero"
          className="z-0 absolute bottom-0 right-0 h-[60%] sm:h-[70%] md:h-[80%] lg:h-auto w-auto object-contain opacity-40 lg:opacity-100 pointer-events-none animation"
          onLoad={() => setImageLoaded(true)}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={introComplete ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 1 }}
        className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-30 cursor-pointer"
      >
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 cursor-pointer">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </motion.div>
    </section>
  );
});

export default Hero;
