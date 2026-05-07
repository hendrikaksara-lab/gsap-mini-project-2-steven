import { useEffect, useRef } from "react";
import gsap from "../gsap";

const cards = [
  {
    title: "Strategy",
    text: "Every project begins with thoughtful planning.",
  },
  {
    title: "Design",
    text: "Crafting visuals that feel alive and immersive.",
  },
  {
    title: "Development",
    text: "Fast, scalable, animation-rich experiences.",
  },
];

const LayeredCards = () => {
  const ref = useRef();

  useEffect(() => {
    const cards = gsap.utils.toArray(".story-card");

    cards.forEach((card, index) => {
      gsap.to(card, {
        scale: index === cards.length - 1 ? 1 : 0.9,
        opacity: index === cards.length - 1 ? 1 : 0.4,
        scrollTrigger: {
          trigger: card,
          start: "top center",
          scrub: true,
        },
      });
    });

    ScrollTrigger.create({
      trigger: ref.current,
      pin: true,
      start: "top top",
      end: "+=2000",
      scrub: true,
    });
  }, []);

  return (
    <section className="layered-section" ref={ref}>
      {cards.map((card, index) => (
        <div className="story-card" key={index}>
          <h2>{card.title}</h2>
          <p>{card.text}</p>
          <button>Learn More</button>
        </div>
      ))}
    </section>
  );
};

export default LayeredCards;
}
