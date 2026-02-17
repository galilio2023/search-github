import React, { useEffect, useRef } from 'react';
import { Box, Activity, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MapPage: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Reveal Animations for Sections
            const sections = gsap.utils.toArray('.map-section') as HTMLElement[];
            sections.forEach((section) => {
                gsap.fromTo(section,
                    { opacity: 0, y: 100, rotateX: -10, scale: 0.95 },
                    {
                        opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 1.2, ease: "expo.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });

            // 2. Staggered Row Reveal
            const rows = gsap.utils.toArray('tbody tr') as HTMLElement[];
            rows.forEach((row) => {
                gsap.fromTo(row,
                    { opacity: 0, x: -20 },
                    {
                        opacity: 1, x: 0, duration: 0.8, ease: "power2.out",
                        scrollTrigger: {
                            trigger: row,
                            start: "top 95%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });

            // 3. Magnetic Card Effect Logic
            const cards = gsap.utils.toArray('.step-card') as HTMLElement[];
            cards.forEach(card => {
                card.addEventListener('mousemove', (e: MouseEvent) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    gsap.to(card, {
                        x: x * 0.15,
                        y: y * 0.15,
                        rotateY: x * 0.05,
                        rotateX: -y * 0.05,
                        duration: 0.6,
                        ease: "power2.out"
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
                });
            });

        }, containerRef);

        // Ensure triggers align after layout
        const timer = setTimeout(() => ScrollTrigger.refresh(), 500);

        return () => {
            clearTimeout(timer);
            ctx.revert();
        };
    }, []);

    return (
        <div ref={containerRef} className="p-4 md:p-8 min-h-screen bg-[#010204] text-[#f8fafc] font-['Plus_Jakarta_Sans',_sans-serif] perspective-2000 overflow-x-hidden">
            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
                
                .main-container { max-width: 1400px; margin: 0 auto; width: 95%; }
                
                .glass, .step-card { 
                    background: rgba(255, 255, 255, 0.02); 
                    backdrop-filter: blur(40px); 
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    position: relative;
                }

                .map-section { will-change: transform, opacity; }

                .glass::after {
                    content: '';
                    position: absolute;
                    top: 0; left: -150%;
                    width: 100%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
                    transition: left 1.5s;
                }
                .glass:hover::after { left: 150%; }

                .code-glow { text-shadow: 0 0 10px rgba(56, 189, 248, 0.5); color: #38bdf8; font-weight: 700; }
                
                th { font-size: 0.7rem !important; color: #64748b; padding: 1.25rem 1.5rem !important; text-transform: uppercase; letter-spacing: 0.25em; border-bottom: 1px solid rgba(255,255,255,0.05); }
                td { font-size: 0.85rem !important; padding: 1.5rem 1.5rem !important; line-height: 1.7; vertical-align: top; border-bottom: 1px solid rgba(255,255,255,0.02); }
                
                .section-tag { font-size: clamp(1.5rem, 4vw, 2.5rem); font-weight: 900; color: white; letter-spacing: -0.05em; }
                
                .step-card { 
                    border-radius: 2rem; 
                    padding: 2.5rem; 
                    transition: border-color 0.3s;
                    cursor: crosshair;
                }
                .step-card:hover { border-color: rgba(56, 189, 248, 0.3); }
            `}} />

            {/* HEADER */}
            <header className="main-container text-center mb-40 pt-24">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-[0.3em] text-sky-400 uppercase mb-8">
                    <Globe className="w-3 h-3 animate-spin-slow" /> Technical Specification v2.0
                </div>
                <h1 className="text-6xl md:text-9xl font-black mb-8 bg-gradient-to-b from-white to-slate-600 bg-clip-text text-transparent tracking-tighter leading-[0.85]">
                    ENGINEERING <br /> THE VOID
                </h1>
                <p className="text-sky-400 text-xs md:text-sm font-bold tracking-[0.8em] uppercase opacity-60">Architecture & Kinetic Physics</p>
            </header>

            <main className="main-container space-y-48 pb-60">

                {/* 1. THE VOLUMETRIC ENGINE */}
                <section className="map-section space-y-12">
                    <div className="flex flex-col gap-4">
                        <h2 className="section-tag flex items-center gap-6 m-0">
                            <Box className="w-8 h-8 md:w-12 md:h-12 text-sky-500" />
                            1. Volumetric Engine
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
                            Transitioning from a flat 2D document to a 3D coordinate system using WebGL and vertex math.
                        </p>
                    </div>
                    <div className="overflow-x-auto rounded-[2rem] glass border border-white/10">
                        <table className="w-full text-left border-collapse min-w-[900px]">
                            <thead className="bg-white/5">
                            <tr>
                                <th>Module</th>
                                <th>Implementation Detail</th>
                                <th>Engineering Logic</th>
                                <th>Effect</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td className="font-black text-white uppercase tracking-tighter italic">Scene3D Core</td>
                                <td className="font-mono code-glow">{"<Canvas fov={75} />"}</td>
                                <td className="text-slate-300">Initialized a global WebGL context with a 75° Field of View to create peripheral depth warping.</td>
                                <td className="text-slate-400 italic">Infinite space simulation.</td>
                            </tr>
                            <tr>
                                <td className="font-black text-white uppercase tracking-tighter italic">Particle Physics</td>
                                <td className="font-mono code-glow">{"Math.pow(r, 1/3)"}</td>
                                <td className="text-slate-300">Spherical distribution utilizing cubic root scaling to ensure high density at the viewport center.</td>
                                <td className="text-slate-400 italic">Volumetric nebula effect.</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* THE KINETIC VOID LOG */}
                <section className="map-section space-y-16">
                    <h2 className="section-tag flex items-center gap-6">
                        <Activity className="w-8 h-8 md:w-12 md:h-12 text-sky-500" />
                        3D Transformation Log
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { id: "01", title: "Volumetric Shift", desc: "Replaced 2D CSS backgrounds with a Three.js Canvas to treat the viewport as a Z-axis coordinate system." },
                            { id: "02", title: "Kinetic Physics", desc: "Integrated GSAP observers to handle UI weight, creating 'physical' impact when data is fetched." },
                            { id: "03", title: "Intelligence Layer", desc: "Implemented heuristic classifiers for GitHub data to map raw numbers to developer personas." },
                            { id: "04", title: "Kinetic Void", desc: "Multi-layout morphing that reconfigures the DOM structure based on repo volume via state-driven LERP." }
                        ].map((step) => (
                            <div key={step.id} className="step-card group">
                                <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center font-black text-sky-400 mb-6 group-hover:bg-sky-500 group-hover:text-black transition-colors">{step.id}</div>
                                <h4 className="text-xl font-black text-white mb-4 uppercase tracking-tight">{step.title}</h4>
                                <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <footer className="main-container text-center border-t border-white/5 pt-24 pb-32">
                <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.8em]">
                    System Architecture // Ibrahim ElTablawy // 2026
                </p>
            </footer>
        </div>
    );
};

export default MapPage;