import { useEffect, useRef } from "react";
import gsap from "../gsap";

const features = [
  "Performance",
  "Animation Control",
  "Responsive Design",
  "Creative Development",
];

const Features = () => {
  const ref = useRef();

  useEffect(() => {
    const cards = gsap.utils.toArray(".feature-card");

    gsap.from(cards, {
      scrollTrigger: {
        trigger: ref.current,
        start: "top 70%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 100,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  return (
    <section className="features" ref={ref}>
      <h2>Core Features</h2>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3>{feature}</h3>
            <p>
              Beautifully animated interactions crafted with precision and
              performance.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;