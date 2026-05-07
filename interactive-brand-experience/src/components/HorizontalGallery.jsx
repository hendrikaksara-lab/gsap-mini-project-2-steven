import { useEffect, useRef } from "react";
import gsap from "../gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const panels = [1, 2, 3, 4, 5];

const HorizontalGallery = () => {
  const sectionRef = useRef();

  useEffect(() => {
    const panels = gsap.utils.toArray(".panel");

    gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (panels.length - 1),
        end: () => "+=" + sectionRef.current.offsetWidth,
      },
    });

    panels.forEach((panel) => {
      gsap.from(panel.querySelector(".panel-content"), {
        opacity: 0,
        y: 50,
        scrollTrigger: {
          trigger: panel,
          containerAnimation: ScrollTrigger.getAll()[0],
          start: "left center",
        },
      });
    });

    gsap.to(".panel:last-child img", {
      scale: 1.1,
      scrollTrigger: {
        trigger: ".panel:last-child",
        containerAnimation: ScrollTrigger.getAll()[0],
        scrub: true,
      },
    });
  }, []);

  return (
    <section className="horizontal-section" ref={sectionRef}>
      <div className="horizontal-wrapper">
        {panels.map((item) => (
          <div className="panel" key={item}>
            <div className="panel-content">
              <h2>Creative Panel {item}</h2>

              <p>
                Building immersive storytelling experiences with fluid motion.
              </p>

              <img
                src={`https://picsum.photos/600/400?random=${item}`}
                alt=""
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HorizontalGallery;