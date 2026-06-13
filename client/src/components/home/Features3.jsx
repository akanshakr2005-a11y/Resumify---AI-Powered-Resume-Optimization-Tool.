import React, { useRef, useLayoutEffect } from "react";
import { AuroraText } from "@/components/ui/aurora-text";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FeaturesList = () => {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  const cards = [
    { img: "/images/resume_01.png", title: "Classic" },
    { img: "/images/resume_02.png", title: "Modern" },
    { img: "/images/resume_03.png", title: "Minimal" },
    { img: "/images/resume_01.png", title: "Professional" },
    { img: "/images/resume_02.png", title: "ATS Friendly" },
  ];

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".feature3-text",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.utils.toArray(".feature3-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} id="templates" className="bg-transparent py-20 overflow-hidden scroll-mt-12">
      <div className="text-center mb-12 px-4">
        <h1 className="feature3-text text-4xl md:text-4xl font-semibold mb-4">
          Choose your{" "}
          <AuroraText className="text-blue-600 font-bold">
            resume template
          </AuroraText>
          , AI will do the rest
        </h1>

        <p className="feature3-text text-slate-600 text-lg max-w-xl mx-auto">
          Preview resume designs that users can create inside Resumify, then customize them with your own details and colors.
        </p>
      </div>

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 
          bg-white shadow-md rounded-full px-3 py-2 hover:scale-110"
        >
          &lt;
        </button>

        <button
          onClick={() => scroll("right")}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 
          bg-white shadow-md rounded-full px-3 py-2 hover:scale-110"
        >
          &gt;
        </button>

        <div
          ref={scrollRef}
          className="flex gap-10 px-10 overflow-x-auto no-scrollbar"
          style={{ willChange: "transform" }}
        >
          {cards.map((card, index) => (
            <div key={index} className="feature3-card flex flex-col items-center group">
              <div className="relative min-w-[300px] md:min-w-[340px] aspect-[3/4] 
              bg-white rounded-xl overflow-hidden shadow-md 
              transition-transform duration-300 
              hover:scale-105 hover:-translate-y-3 will-change-transform">
                <img
                  loading="lazy"
                  decoding="async"
                  src={card.img}
                  alt={`${card.title} resume template`}
                  className="w-full h-full object-cover object-top"
                />

                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-opacity duration-300"></div>
              </div>

              <span className="mt-5 px-6 py-2 text-lg font-semibold 
              bg-white border border-slate-200 rounded-full shadow-sm
              group-hover:bg-blue-600 group-hover:text-white 
              transition-colors duration-300">
                {card.title} Resume
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesList;
