import { useEffect, useRef } from "react";
import gsap from "../gsap";

const Hero = () => {
  const heroRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-title", {
        y: 120,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      })
        .from(
          ".hero-subtitle",
          {
            opacity: 0,
            y: 20,
            duration: 1,
          },
          "-=0.5"
        )
        .from(
          ".shape",
          {
            opacity: 0,
            scale: 0,
            rotate: 180,
            stagger: 0.2,
            duration: 1,
            ease: "back.out(1.7)",
          },
          "-=0.8"
        );

      gsap.to(".shape", {
        y: 20,
        rotation: "+=15",
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut",
        stagger: 0.2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>
      <div className="shape shape4"></div>

      <h1 className="hero-title">
        Crafting Digital Stories Through Motion
      </h1>

      <p className="hero-subtitle">
        GSAP powered immersive brand experiences
      </p>
    </section>
  );
};

export default Hero;