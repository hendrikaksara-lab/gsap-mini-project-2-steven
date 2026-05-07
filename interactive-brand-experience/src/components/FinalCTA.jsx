import { useEffect, useRef } from "react";
import gsap from "../gsap";

const FinalCTA = () => {
  const ref = useRef();

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start: "top center",
        end: "bottom top",
        scrub: true,
      },
    });

    tl.to(".cta-title", {
      scale: 0.8,
      y: -50,
    })
      .from(
        ".cta-subtitle",
        {
          opacity: 0,
          y: 30,
        },
        "-=0.2"
      )
      .from(
        ".cta-btn",
        {
          scale: 0,
          opacity: 0,
        },
        "-=0.2"
      )
      .from(
        ".glow",
        {
          opacity: 0,
          scale: 0,
        },
        "-=0.5"
      );
  }, []);

  return (
    <section className="cta" ref={ref}>
      <div className="glow"></div>

      <h1 className="cta-title">
        Let’s Create Something Amazing
      </h1>

      <p className="cta-subtitle">
        Build interactive digital experiences that people remember.
      </p>

      <button className="cta-btn">Get Started</button>
    </section>
  );
};

export default FinalCTA;