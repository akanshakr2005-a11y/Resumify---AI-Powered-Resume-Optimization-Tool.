import { useRef, useState, useEffect } from "react";
import Title from './Title';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Example() {
    const videoRef = useRef(null);
    const sectionRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const fullText = "Build Your Resume";
    const [typedText, setTypedText] = useState("");

    const handlePlay = () => {
        setIsPlaying(true);
    };

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        let started = false;

        ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 70%",
            onEnter: () => {
                if (started) return;
                started = true;

                let i = 0;

                const interval = setInterval(() => {
                    setTypedText(fullText.slice(0, i + 1));
                    i++;
                    if (i === fullText.length) clearInterval(interval);
                }, 60);
            }
        });

    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % 3);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;400;600;800&display=swap');
                * {
                    font-family: 'Poppins', sans-serif;
                }

                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }

                .float {
                    animation: float 4s ease-in-out infinite;
                }

                @keyframes typeWrite {
                    from { width: 0; }
                    to { width: 100%; }
                }
                @keyframes aiEnhancedShow {
                    0%, 45% { opacity: 0; transform: scale(0.95); }
                    55%, 100% { opacity: 1; transform: scale(1); }
                }
                @keyframes sweep {
                    0% { top: 0%; }
                    50% { top: 100%; }
                    100% { top: 0%; }
                }
                @keyframes fadeOut {
                    0%, 40% { opacity: 1; }
                    50%, 100% { opacity: 0; }
                }
                @keyframes fadeIn {
                    0%, 45% { opacity: 0; }
                    55%, 100% { opacity: 1; }
                }
            `}</style>

            <section
                ref={sectionRef}
                id="guide"
                className="flex flex-col items-center py-24 px-6 scroll-mt-12 max-w-7xl mx-auto"
            >
                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-100 border border-green-200 rounded-full px-4 py-1.5 mb-8">
                    <svg className="w-4 h-4" viewBox="0 0 13 14" fill="none">
                        <path
                            d="M1.613 8.2a.62.62 0 0 1-.553-.341.59.59 0 0 1 .076-.637l6.048-6.118a.31.31 0 0 1 .375-.069c.061.033.11.084.137.147a.3.3 0 0 1 .014.197L6.537 4.991a.59.59 0 0 0 .07.552.61.61 0 0 0 .504.257h4.276a.62.62 0 0 1 .553.341.59.59 0 0 1-.076.637l-6.048 6.119a.31.31 0 0 1-.375.067.295.295 0 0 1-.15-.344l1.172-3.61a.59.59 0 0 0-.70-.553.61.61 0 0 0-.504-.257z"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                        />
                    </svg>
                    <span className="font-medium">Build in Minutes</span>
                </div>

                <div className="text-center mb-16">
                    <Title
                        className="'text-slate-800 font-bold text-5xl md:text-6xl mt-6"
                        title={
                            <>
                                {typedText}
                                <span className="animate-pulse">|</span>
                            </>
                        }
                        description="A quick beginner guide to create your first resume with Resumify."
                    />
                </div>

                <section className="flex flex-col md:flex-row items-center justify-between gap-16 w-full">
                    <div className="relative shadow-2xl shadow-indigo-600/40 rounded-3xl overflow-hidden shrink-0 float w-full max-w-xl">
                        {isPlaying ? (
                            <div ref={videoRef} className="relative w-full h-[340px] md:h-[400px] rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl transition-all duration-300">
                                {/* Browser Header */}
                                <div className="h-10 bg-slate-800 border-b border-slate-700 flex items-center px-4 gap-2">
                                    <span className="size-3 rounded-full bg-red-500" />
                                    <span className="size-3 rounded-full bg-yellow-500" />
                                    <span className="size-3 rounded-full bg-green-500" />
                                    <span className="ml-4 text-[10px] text-slate-400 font-mono flex items-center gap-1.5 bg-slate-900/50 px-3 py-1 rounded-md">
                                        <span className="size-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                        resumify.app/builder/demo
                                    </span>
                                </div>
                                
                                {/* Browser Viewport */}
                                <div className="absolute inset-0 top-10 flex bg-slate-950 text-slate-200">
                                    {activeIndex === 0 && (
                                        <div className="flex w-full h-full animate-[fadeIn_0.5s_ease-in-out]">
                                            {/* Sidebar: Templates */}
                                            <div className="w-[38%] bg-slate-900 border-r border-slate-800 p-3 flex flex-col gap-2">
                                                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Templates</span>
                                                <div className="border border-slate-800 bg-slate-950/60 p-2 rounded-lg flex flex-col gap-1 transition">
                                                    <span className="text-[9px] font-semibold text-slate-400">Classic</span>
                                                    <div className="h-1 bg-slate-800 rounded w-full" />
                                                    <div className="h-1 bg-slate-800 rounded w-2/3" />
                                                </div>
                                                <div className="border-2 border-indigo-500 bg-slate-800 p-2 rounded-lg flex flex-col gap-1 relative overflow-hidden">
                                                    <span className="text-[9px] font-semibold text-white">Modern</span>
                                                    <div className="h-1 bg-indigo-400/40 rounded w-full" />
                                                    <div className="h-1 bg-indigo-400/40 rounded w-5/6" />
                                                    {/* Clicking Cursor Simulation */}
                                                    <div className="absolute right-1 bottom-1 size-3.5 rounded-full bg-indigo-500 border-2 border-white animate-ping" />
                                                </div>
                                                <div className="border border-slate-800 bg-slate-950/60 p-2 rounded-lg flex flex-col gap-1 transition">
                                                    <span className="text-[9px] font-semibold text-slate-400">Minimal</span>
                                                    <div className="h-1 bg-slate-800 rounded w-full" />
                                                    <div className="h-1 bg-slate-800 rounded w-3/4" />
                                                </div>
                                            </div>
                                            {/* Preview Page */}
                                            <div className="flex-1 bg-slate-950 p-4 flex items-center justify-center">
                                                <div className="w-[140px] h-[190px] bg-white text-slate-800 p-3 rounded shadow-lg flex flex-col gap-1.5 transition-all duration-500 scale-105 border-t-4 border-indigo-500">
                                                    <div className="flex justify-between items-center">
                                                        <div className="size-5 rounded-full bg-indigo-200 border border-indigo-400 shrink-0" />
                                                        <div className="flex-1 ml-2 space-y-1">
                                                            <div className="h-2 bg-indigo-600 rounded w-2/3" />
                                                            <div className="h-1 bg-slate-300 rounded w-1/2" />
                                                        </div>
                                                    </div>
                                                    <div className="h-1.5 bg-indigo-100 rounded w-full mt-1" />
                                                    <div className="space-y-1">
                                                        <div className="h-1 bg-slate-200 rounded w-full" />
                                                        <div className="h-1 bg-slate-200 rounded w-11/12" />
                                                        <div className="h-1 bg-slate-200 rounded w-5/6" />
                                                    </div>
                                                    <div className="h-1.5 bg-indigo-100 rounded w-full mt-1" />
                                                    <div className="space-y-1">
                                                        <div className="h-1 bg-slate-200 rounded w-full" />
                                                        <div className="h-1 bg-slate-200 rounded w-10/12" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeIndex === 1 && (
                                        <div className="flex w-full h-full animate-[fadeIn_0.5s_ease-in-out]">
                                            {/* Sidebar: Details Input */}
                                            <div className="w-[45%] bg-slate-900 border-r border-slate-800 p-3 flex flex-col gap-3 justify-between">
                                                <div className="space-y-2">
                                                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Experience Form</span>
                                                    <div className="space-y-1">
                                                        <span className="text-[8px] text-slate-400">Description</span>
                                                        <div className="bg-slate-950 border border-slate-800 rounded p-1.5 text-[8px] font-mono leading-tight min-h-[60px] relative overflow-hidden">
                                                            <span className="text-slate-300 font-semibold animate-pulse">|</span>
                                                            <div className="animate-[typeWrite_2s_steps(40,end)_forwards] overflow-hidden whitespace-nowrap border-r-2 border-transparent">
                                                                Coded React apps using JavaScript.
                                                            </div>
                                                            {/* AI Enhanced overlay text */}
                                                            <div className="absolute inset-0 bg-slate-950/95 p-1.5 text-indigo-400 font-sans font-medium animate-[aiEnhancedShow_3s_ease-in-out_infinite] opacity-0 flex flex-col gap-1">
                                                                <span className="text-[7px] text-indigo-300 uppercase font-mono tracking-wider font-bold">✨ Enhanced by AI:</span>
                                                                <span>Architected critical React pages, improving page loading performance by 40%.</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <button className="w-full py-1.5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded text-[9px] font-bold flex items-center justify-center gap-1 shadow-md">
                                                    ✨ Enhance with AI
                                                </button>
                                            </div>
                                            {/* Preview Page */}
                                            <div className="flex-1 bg-slate-950 p-4 flex items-center justify-center">
                                                <div className="w-[140px] h-[190px] bg-white text-slate-800 p-3 rounded shadow-lg flex flex-col gap-1.5 border-t-4 border-indigo-500">
                                                    <div className="flex items-center">
                                                        <div className="size-5 rounded-full bg-indigo-200 border border-indigo-400 shrink-0" />
                                                        <div className="flex-1 ml-2 space-y-1">
                                                            <div className="h-2 bg-indigo-600 rounded w-2/3" />
                                                            <div className="h-1 bg-slate-300 rounded w-1/2" />
                                                        </div>
                                                    </div>
                                                    <div className="h-1.5 bg-indigo-100 rounded w-full mt-1" />
                                                    <div className="space-y-1">
                                                        <div className="h-1 bg-slate-200 rounded w-full" />
                                                        <div className="h-1 bg-slate-200 rounded w-11/12" />
                                                        {/* Typed output updates in preview document */}
                                                        <div className="h-[30px] bg-indigo-50 border border-indigo-100 rounded p-1 text-[5px] leading-tight text-slate-700 overflow-hidden relative select-none">
                                                            <div className="absolute inset-1 animate-[fadeOut_3s_ease-in-out_infinite]">
                                                                Coded React apps using JavaScript.
                                                            </div>
                                                            <div className="absolute inset-1 text-indigo-600 font-semibold opacity-0 animate-[fadeIn_3s_ease-in-out_infinite]">
                                                                Architected critical React pages, improving page loading performance by 40%.
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="h-1.5 bg-indigo-100 rounded w-full mt-0.5" />
                                                    <div className="space-y-1">
                                                        <div className="h-1 bg-slate-200 rounded w-full" />
                                                        <div className="h-1 bg-slate-200 rounded w-10/12" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeIndex === 2 && (
                                        <div className="flex w-full h-full animate-[fadeIn_0.5s_ease-in-out]">
                                            {/* Left Panel: Score and Tips */}
                                            <div className="w-[45%] bg-slate-900 border-r border-slate-800 p-3 flex flex-col justify-between">
                                                <div className="space-y-2">
                                                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">AI Analysis</span>
                                                    <div className="flex items-center gap-3 bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                                                        {/* Circular gauge */}
                                                        <div className="relative size-10 rounded-full border-4 border-slate-800 border-t-green-500 shrink-0 flex items-center justify-center">
                                                            <span className="text-[9px] font-bold text-green-400 font-mono">92%</span>
                                                        </div>
                                                        <div className="space-y-0.5">
                                                            <div className="h-2 bg-green-500/20 border border-green-500/30 rounded px-1 text-[6px] text-green-400 font-bold w-fit">Excellent</div>
                                                            <p className="text-[7px] text-slate-400">Ready for recruiter reviews</p>
                                                        </div>
                                                    </div>
                                                    <div className="space-y-1 bg-slate-950/40 p-2 rounded-lg border border-slate-800 text-[8px] text-slate-400">
                                                        <div className="flex items-center gap-1 text-green-400 font-medium">
                                                            <span>✓</span> ATS optimization: Perfect
                                                        </div>
                                                        <div className="flex items-center gap-1 text-green-400 font-medium">
                                                            <span>✓</span> Keywords matched
                                                        </div>
                                                        <div className="flex items-center gap-1 text-green-400 font-medium">
                                                            <span>✓</span> Clean format
                                                        </div>
                                                    </div>
                                                </div>
                                                <button className="w-full py-1.5 bg-green-600 hover:bg-green-700 text-white rounded text-[9px] font-bold flex items-center justify-center gap-1 shadow-md transition animate-bounce">
                                                    📥 Export PDF
                                                </button>
                                            </div>
                                            {/* Preview Page with sweep animation */}
                                            <div className="flex-1 bg-slate-950 p-4 flex items-center justify-center relative overflow-hidden">
                                                <div className="w-[140px] h-[190px] bg-white text-slate-800 p-3 rounded shadow-lg flex flex-col gap-1.5 border-t-4 border-indigo-500 relative overflow-hidden">
                                                    {/* Scanning light sweep effect */}
                                                    <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent top-0 animate-[sweep_2s_infinite] shadow-[0_0_8px_#4ade80]" />
                                                    
                                                    <div className="flex items-center">
                                                        <div className="size-5 rounded-full bg-indigo-200 border border-indigo-400 shrink-0" />
                                                        <div className="flex-1 ml-2 space-y-1">
                                                            <div className="h-2 bg-indigo-600 rounded w-2/3" />
                                                            <div className="h-1 bg-slate-300 rounded w-1/2" />
                                                        </div>
                                                    </div>
                                                    <div className="h-1.5 bg-indigo-100 rounded w-full mt-1" />
                                                    <div className="space-y-1">
                                                        <div className="h-1 bg-slate-200 rounded w-full" />
                                                        <div className="h-1 bg-slate-200 rounded w-11/12" />
                                                    </div>
                                                    <div className="h-1.5 bg-indigo-100 rounded w-full mt-0.5" />
                                                    <div className="space-y-1">
                                                        <div className="h-1 bg-slate-200 rounded w-full" />
                                                        <div className="h-1 bg-slate-200 rounded w-10/12" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <img
                                ref={videoRef}
                                className="w-full h-[340px] md:h-[400px] object-cover rounded-3xl"
                                src="/images/resume_02.png"
                                alt="Resume builder demo preview"
                            />
                        )}

                        {!isPlaying && (
                            <div
                                onClick={handlePlay}
                                className="cursor-pointer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white size-16 flex items-center justify-center backdrop-blur rounded-full hover:scale-110 transition"
                            >
                                <svg width="15" height="18" viewBox="0 0 15 18" fill="none">
                                    <path
                                        d="M1.027 3.371c0-1.374 1.512-2.213 2.678-1.484l9.11 5.693a1.75 1.75 0 0 1 0 2.969l-9.11 5.693c-1.166.729-2.678-.11-2.678-1.484z"
                                        fill="#fff"
                                    />
                                </svg>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col gap-6 w-full max-w-xl">
                        {[0,1,2].map((i) => {
                            const isActive = activeIndex === i;
                            const base = "p-6 flex gap-4 rounded-xl transition-all duration-300 w-full border";
                            const activeStyles = [
                                "bg-indigo-100 border-indigo-300",
                                "bg-green-100 border-green-300",
                                "bg-orange-100 border-orange-300"
                            ];

                            return (
                                <div
                                    key={i}
                                    onMouseEnter={() => setActiveIndex(i)}
                                    className="cursor-pointer"
                                >
                                    <div className={`${base} ${isActive ? activeStyles[i] : "border-transparent"}`}>
                                        {i === 0 && (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="size-6 stroke-violet-600 mt-1 shrink-0" fill="none" strokeWidth="2" stroke="currentColor">
                                                <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
                                                <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
                                            </svg>
                                        )}

                                        {i === 1 && (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="size-6 stroke-green-600 mt-1 shrink-0" fill="none" strokeWidth="2" stroke="currentColor">
                                                <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
                                            </svg>
                                        )}

                                        {i === 2 && (
                                            <svg className="size-6 stroke-orange-600 mt-1 shrink-0" fill="none" strokeWidth="2" stroke="currentColor">
                                                <path d="M12 15V3" />
                                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                <path d="m7 10 5 5 5-5" />
                                            </svg>
                                        )}

                                        <div className="space-y-2">
                                            <h3 className="text-base font-semibold text-slate-700">
                                                {i === 0 && "Choose a Template"}
                                                {i === 1 && "Add Your Details"}
                                                {i === 2 && "Analyze and Export"}
                                            </h3>
                                            <p className="text-sm text-slate-600 max-w-xs">
                                                {i === 0 && "Pick a clean layout that matches your role and career level."}
                                                {i === 1 && "Fill each section step by step, then use AI to improve weak descriptions."}
                                                {i === 2 && "Check your resume score, fix the suggestions, and download the final version."}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </section>
        </>
    );
}
