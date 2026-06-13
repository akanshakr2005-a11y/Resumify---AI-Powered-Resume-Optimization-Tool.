import React, { useRef, useLayoutEffect } from 'react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
    const featureRef = useRef(null);

    const featuresData = [
        {
            title: "AI Resume Analysis",
            description: "Upload a PDF resume and get a clear ATS score with practical suggestions for improving content, skills, and structure.",
            image: "/images/feature-ai-analysis.svg",
            alt: "resume analysis preview",
            hasTrending: true,
            imageClass: "max-w-56"
        },
        {
            title: "Guided Resume Builder",
            description: "Fill simple step-by-step forms for personal details, education, projects, experience, and skills.",
            image: "/images/feature-builder.svg",
            alt: "resume builder preview",
            hasTrending: false,
        },
        {
            title: "Professional Templates",
            description: "Choose clean resume layouts, customize accent colors, preview instantly, and export when you are ready.",
            image: "/images/feature-export.svg",
            alt: "resume template preview",
            hasTrending: false,
            imageClass: "max-w-60"
        }
    ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        gsap.fromTo(".feature-text",
            {
                opacity: 0,
                y: 40
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: featureRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );

        gsap.utils.toArray(".feature-card").forEach((card, i) => {
            gsap.fromTo(card,
                {
                    opacity: 0,
                    y: 80,
                    scale: 0.96
                },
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
                        toggleActions: "play none none none"
                    }
                }
            );
        });

    }, featureRef);

    return () => ctx.revert();
}, []);

    return (
        <>
            <div className='bg-transparent min-h-screen'>
                <section
                    ref={featureRef}
                    className='py-24 px-6'
                >
                    <div className='flex items-center flex-col justify-center text-center max-w-6xl mx-auto'>
                        <div id="features" className="flex flex-col items-center scroll-mt-12">
                            <div className="feature-text flex items-center gap-2 text-sm text-indigo-700 bg-indigo-100 border border-indigo-200 rounded-full px-4 py-1.5 w-fit">
                                <span className="font-medium">Our Features</span>
                            </div>

                            <h2 className='feature-text text-slate-800 font-bold text-4xl mt-6'>
                                Everything you need to create a job-ready resume.
                            </h2>

                            <p className='feature-text text-base text-slate-500 max-w-lg mt-3'>
                                Resumify helps you build, improve, upload, analyze, and export resumes from one simple workspace.
                            </p>

                            <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16'>
                                {featuresData.map((feature, index) => (
                                    <div
                                        key={index}
                                        className='feature-card bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-8 flex flex-col will-change-transform'
                                    >
                                        {feature.hasTrending && (
                                            <div className='bg-green-100 px-2 py-1 rounded-full flex items-center gap-1.5 w-fit ml-auto mb-4'>
                                                <svg width="16" height="16" fill="#16a34a">
                                                    <path d="M16 7h6v6M22 7l-8.5 8.5-5-5L2 17" />
                                                </svg>
                                                <p className='text-xs text-green-700'>ATS</p>
                                            </div>
                                        )}

                                        <div className='flex-1 flex items-center justify-center'>
                                            <img
                                                loading="lazy"
                                                decoding="async"
                                                className={`w-full object-contain ${feature.imageClass}`}
                                                src={feature.image}
                                                alt={feature.alt}
                                            />
                                        </div>

                                        <h3 className='text-lg font-semibold text-slate-800 mt-8 text-left'>
                                            {feature.title}
                                        </h3>

                                        <p className='text-sm text-slate-500 mt-2 text-left leading-relaxed'>
                                            {feature.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default Features;
