import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import coverphoto from "../../assets/coverphoto.jpeg";
import { PulsatingButton } from "../ui/pulsating-button";
import gsap from "gsap";
import { useSelector } from "react-redux";

const Hero = () => {
  const { user } = useSelector((state) => state.auth);
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Features", href: "#features" },
    { label: "Templates", href: "#templates" },
    { label: "Guide", href: "#guide" },
    { label: "Reviews", href: "#testimonials" },
  ];

  const navRef = useRef(null);
  const leftRef = useRef(null);
  const rightImgRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(navRef.current, {
        y: -60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        force3D: true,
      });

      tl.from(
        leftRef.current.children,
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          force3D: true,
        },
        "-=0.4"
      );

      tl.from(
        rightImgRef.current,
        {
          scale: 0.9,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          force3D: true,
        },
        "-=0.8"
      );

      gsap.to(cardRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <nav ref={navRef} className="w-full px-6 md:px-16 lg:px-24 xl:px-32 pt-6">
        <div className="flex items-center justify-between px-6 md:px-10 h-20 overflow-hidden rounded-xl border border-slate-300/70 bg-white/70 backdrop-blur-sm">
          <h1>
            <img src="/Resumify (2).svg" alt="Resumify" className="h-63 w-auto" />
          </h1>

          <div className="hidden md:flex items-center gap-10 text-[16px] font-medium text-slate-700">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="relative group">
                {item.label}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-slate-800 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              to="/app?state=login"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 h-10 rounded-full text-sm font-medium shadow-md flex items-center"
              hidden={user}
            >
              Login
            </Link>
            <Link
              to="/app"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 h-10 rounded-full text-sm font-medium shadow-md flex items-center"
              hidden={!user}
            >
              Dashboard
            </Link>
          </div>

          <button className="md:hidden text-sm font-semibold text-slate-700" onClick={() => setIsOpen((prev) => !prev)}>
            Menu
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-3 rounded-xl border border-slate-300/70 bg-white/95 p-4 shadow-sm">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>
              ))}
              <Link to="/app?state=login" hidden={user} onClick={() => setIsOpen(false)}>
                Login
              </Link>
              <Link to="/app" hidden={!user} onClick={() => setIsOpen(false)}>
                Dashboard
              </Link>
            </div>
          </div>
        )}
      </nav>

      <section className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between min-h-[85vh] px-6 md:px-16 lg:px-24 xl:px-32">
        <div ref={leftRef} className="flex flex-col items-center md:items-start gap-6">
          <div className="flex items-center mt-16">
            <div className="flex -space-x-3 pr-3">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200" className="size-8 rounded-full border-2 border-white" />
              <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200" className="size-8 rounded-full border-2 border-white" />
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200" className="size-8 rounded-full border-2 border-white" />
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200" className="size-8 rounded-full border-2 border-white" />
              <img src="https://randomuser.me/api/portraits/men/75.jpg" className="size-8 rounded-full border-2 border-white" />
            </div>

            <div>
              <div className="flex">
                {Array(5).fill(0).map((_, i) => (
                  <svg key={i} width="16" height="16" className="fill-indigo-600">
                    <path d="M12 2l3 6 6 .9-4.5 4.4 1 6.3L12 17l-5.5 2.9 1-6.3L3 8.9 9 8z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-700">Used by 10,000+ users</p>
            </div>
          </div>

          <h1 className="text-[44px] sm:text-6xl md:text-7xl lg:text-[72px] font-semibold leading-tight max-w-[650px] text-slate-900">
            Turn your{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              AI
            </span>{" "}
            resume into a job offer.
          </h1>

          <p className="text-base md:text-lg text-slate-600 max-w-xl">
            Create a polished resume, improve it with AI, upload an existing PDF, and check how ready it is for recruiters.
          </p>

          <div className="flex items-center gap-5 mt-4">
            <Link to="/app">
              <PulsatingButton className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-12 text-base font-medium rounded-lg shadow-md" hidden={user}>
                Get started
              </PulsatingButton>
            </Link>

            <a href="#guide" className="flex items-center gap-2 border border-slate-400 text-slate-700 rounded-lg px-7 h-12 text-base hover:bg-slate-100">
              Watch demo
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center mt-10 md:mt-0">
          <img
            ref={rightImgRef}
            src={coverphoto}
            alt="hero"
            className="w-[260px] sm:w-[340px] md:w-[400px] lg:w-[460px] xl:w-[500px] rounded-2xl shadow-xl object-contain"
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-[120%]">
            <div
              ref={cardRef}
              className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg px-6 py-4 flex items-center gap-3 border border-slate-200"
            >
              <div>
                <h2 className="text-xl font-semibold text-slate-900">95%</h2>
                <p className="text-sm text-slate-500">ATS Score</p>
              </div>
              <div className="text-red-400 text-lg">Ready</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
