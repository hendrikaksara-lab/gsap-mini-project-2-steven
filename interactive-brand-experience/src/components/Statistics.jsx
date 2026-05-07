import { useEffect, useRef } from "react";
import gsap from "../gsap";

const stats = [
  { number: 120, label: "Projects" },
  { number: 80, label: "Clients" },
  { number: 15, label: "Awards" },
];

const Statistics = () => {
  const ref = useRef();

  useEffect(() => {
    gsap.from(".stat-card", {
      scrollTrigger: {
        trigger: ref.current,
        start: "top 70%",
      },
      opacity: 0,
      y: 50,
      stagger: 0.2,
    });

    document.querySelectorAll(".count").forEach((el) => {
      const target = +el.dataset.target;

      gsap.fromTo(
        el,
        { innerText: 0 },
        {
          innerText: target,
          duration: 2,
          ease: "power1.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });

    gsap.to(".stats", {
      backgroundPosition: "200% center",
      duration: 15,
      repeat: -1,
      ease: "none",
    });
  }, []);

  return (
    <section className="stats" ref={ref}>
      <h2>Our Numbers</h2>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <h3>
              <span className="count" data-target={item.number}>
                0
              </span>
              +
            </h3>

            <p>{item.label}</p>
          </div>
        ))}
      </div>

      <button>Start Your Project</button>
    </section>
  );
};

export default Statistics;