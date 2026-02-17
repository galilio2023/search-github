import React, { useEffect, useRef } from 'react';
import { ChefHat, BrainCircuit, Terminal, Zap, Building, GalleryVertical, Box, Sparkles, MousePointer2, Layers, Move, Layout, Cpu, Activity, Search, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MapPage: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sections = gsap.utils.toArray('.map-section');
        sections.forEach((section: any) => {
            gsap.fromTo(section, 
                { opacity: 0, y: 100, rotateX: -10, scale: 0.9 }, 
                { 
                    opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 1.2, ease: "expo.out",
                    scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none reverse" }
                }
            );
        });

        const rows = gsap.utils.toArray('tbody tr');
        rows.forEach((row: any) => {
            gsap.fromTo(row,
                { opacity: 0, x: -30 },
                { 
                    opacity: 1, x: 0, duration: 0.8,
                    scrollTrigger: { trigger: row, start: "top 90%", toggleActions: "play none none reverse" }
                }
            );
        });

        return () => ScrollTrigger.getAll().forEach(t => t.kill());
    }, []);

    return (
        <div ref={containerRef} className="p-4 md:p-8 min-h-screen bg-[#010204] text-[#f8fafc] font-['Plus_Jakarta_Sans',_sans-serif] perspective-2000">
            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
                .main-container { max-width: 1400px; margin: 0 auto; width: 95%; }
                .glass { background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(40px); border: 1px solid rgba(255, 255, 255, 0.08); }
                .code-glow { text-shadow: 0 0 10px rgba(56, 189, 248, 0.5); color: #38bdf8; font-weight: 700; }
                th { font-size: 0.75rem !important; color: #64748b; padding: 1.25rem 1.5rem !important; text-transform: uppercase; letter-spacing: 0.2em; border-bottom: 1px solid rgba(255,255,255,0.05); }
                td { font-size: 0.9rem !important; padding: 1.75rem 1.5rem !important; line-height: 1.7; vertical-align: top; }
                .section-tag { font-size: 3rem; font-weight: 900; color: white; margin-bottom: 3rem; letter-spacing: -0.05em; }
                .step-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); padding: 2.5rem; border-radius: 2.5rem; transition: all 0.5s; }
                .step-card:hover { background: rgba(255,255,255,0.05); border-color: rgba(56, 189, 248, 0.2); transform: translateY(-5px); }
            `}} />

            <header className="main-container text-center mb-40 pt-24">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-[0.3em] text-primary uppercase mb-8">
                    <Globe className="w-3 h-3" /> Technical Specification v2.0
                </div>
                <h1 className="text-7xl md:text-9xl font-black mb-8 bg-gradient-to-b from-white to-slate-600 bg-clip-text text-transparent tracking-tighter leading-none">
                    ENGINEERING <br /> THE VOID
                </h1>
                <p className="text-sky-400 text-xl font-bold tracking-[0.6em] uppercase opacity-60">Comprehensive 3D Architecture</p>
            </header>

            <main className="main-container space-y-48 pb-60">

                {/* 1. THE VOLUMETRIC ENGINE */}
                <section className="map-section space-y-12">
                    <div className="flex flex-col gap-4">
                        <h2 className="section-tag flex items-center gap-6 m-0"><Box className="w-14 h-14 text-primary" /> 1. Volumetric Engine</h2>
                        <p className="text-slate-400 text-xl max-w-3xl leading-relaxed">How we transitioned from a flat 2D document to a volumetric 3D environment using React Three Fiber and custom shaders.</p>
                    </div>
                    <div className="overflow-hidden rounded-[3.5rem] glass shadow-2xl">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/5">
                            <tr>
                                <th className="w-1/5">Module</th>
                                <th className="w-1/4">Implementation Detail</th>
                                <th className="w-1/3">The "Why" (Engineering Logic)</th>
                                <th>Example Movement</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Scene3D Core</td>
                                    <td className="font-mono code-glow text-xs">{"<Canvas camera={{fov: 75}} />"}</td>
                                    <td className="text-slate-300">We initialize a <strong>WebGL context</strong> that persists across the entire app. By using a high Field of View (75), we create a "fisheye" depth effect that makes the background feel infinite.</td>
                                    <td className="text-slate-400 italic">The background "warps" slightly as you move the mouse to the edges.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Particle Physics</td>
                                    <td className="font-mono code-glow text-xs">{"Math.pow(Math.random(), 1/3)"}</td>
                                    <td className="text-slate-300">Particles are distributed using <strong>Spherical Distribution</strong> math. Instead of a flat grid, they form a volumetric cloud. We use 1/3 power to ensure higher density near the center "core."</td>
                                    <td className="text-slate-400 italic">A dense "nebula" forms behind the main search bar.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Chameleon Sync</td>
                                    <td className="font-mono code-glow text-xs">{"gsap.to(THREE.Color, {duration: 1.5})"}</td>
                                    <td className="text-slate-300">We use <strong>Linear Interpolation (LERP)</strong> via GSAP to transition the background color. This prevents "color snapping" and makes the environment feel like a living organism.</td>
                                    <td className="text-slate-400 italic">Searching "gaearon" causes the void to "bleed" from purple to JS-Yellow.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* 2. KINETIC INTERACTION LAYER */}
                <section className="map-section space-y-12">
                    <div className="flex flex-col gap-4">
                        <h2 className="section-tag flex items-center gap-6 m-0"><Move className="w-14 h-14 text-yellow-400" /> 2. Kinetic Interaction</h2>
                        <p className="text-slate-400 text-xl max-w-3xl leading-relaxed">The physics engine that governs how the UI reacts to the user's physical presence (mouse and scroll).</p>
                    </div>
                    <div className="overflow-hidden rounded-[3.5rem] glass shadow-2xl">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/5">
                            <tr>
                                <th className="w-1/5">Interaction</th>
                                <th className="w-1/4">The Physics Code</th>
                                <th className="w-1/3">The "Why" (UX Psychology)</th>
                                <th>Example Movement</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">3D Tilt (Gyro)</td>
                                    <td className="font-mono code-glow text-xs">{"rotateY: (mouseX / width - 0.5) * 15"}</td>
                                    <td className="text-slate-300">We map the mouse coordinates to a <strong>-15 to +15 degree rotation</strong>. This creates "Tactile Feedback," making the glass cards feel like physical objects floating in water.</td>
                                    <td className="text-slate-400 italic">Hovering the top-right of a card makes it "lean" away from you.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Parallax Scroll</td>
                                    <td className="font-mono code-glow text-xs">{"pos.y = -window.scrollY * 0.005"}</td>
                                    <td className="text-slate-300">By moving the 3D particles at <strong>0.5% of the scroll speed</strong>, we create "Volumetric Depth." The UI moves fast, but the background moves slow, mimicking real-world perspective.</td>
                                    <td className="text-slate-400 italic">As you scroll to the charts, the stars drift upwards behind the glass.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Magnetic Buttons</td>
                                    <td className="font-mono code-glow text-xs">{"scale: 1.05, ease: 'elastic'"}</td>
                                    <td className="text-slate-300">Interactive elements use <strong>Elastic Easing</strong>. This mimics the tension of a spring, giving the digital interface a "weight" that feels premium and responsive.</td>
                                    <td className="text-slate-400 italic">The "Initialize" button "pops" and vibrates slightly when hovered.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* 3. INTELLIGENCE & DATA ARCHITECTURE */}
                <section className="map-section space-y-12">
                    <div className="flex flex-col gap-4">
                        <h2 className="section-tag flex items-center gap-6 m-0"><Cpu className="w-14 h-14 text-primary" /> 3. Intelligence Layer</h2>
                        <p className="text-slate-400 text-xl max-w-3xl leading-relaxed">The logic engine that interprets raw GitHub data and transforms it into actionable insights and personas.</p>
                    </div>
                    <div className="overflow-hidden rounded-[3.5rem] glass shadow-2xl">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/5">
                            <tr>
                                <th className="w-1/5">Logic Module</th>
                                <th className="w-1/4">The Algorithm</th>
                                <th className="w-1/3">The "Why" (Data Strategy)</th>
                                <th>Example Result</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Persona Engine</td>
                                    <td className="font-mono code-glow text-xs">{"if (stars > 1000) return 'Titan'"}</td>
                                    <td className="text-slate-300">We implemented a <strong>Heuristic Classifier</strong>. It looks at the ratio of stars, followers, and repos to assign a "Persona." This provides instant context without reading numbers.</td>
                                    <td className="text-slate-400 italic">Microsoft is identified as a "Corporate Entity" automatically.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Impact Scoring</td>
                                    <td className="font-mono code-glow text-xs">{"(stars * 1.5) + (repos * 2)"}</td>
                                    <td className="text-slate-300">A <strong>Weighted Impact Formula</strong>. We value original creation (repos) and community validation (stars) differently to calculate a single "Power Level."</td>
                                    <td className="text-slate-400 italic">A dev with 10 high-star repos scores higher than one with 100 empty ones.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Polymorphic API</td>
                                    <td className="font-mono code-glow text-xs">{"... on Organization { desc }"}</td>
                                    <td className="text-slate-300">We use <strong>GraphQL Fragments</strong> to handle type-safety. The app detects if the result is a User or Org and re-maps the fields (e.g., mapping 'description' to 'bio').</td>
                                    <td className="text-slate-400 italic">Searching "vercel" works seamlessly despite it not being a "User."</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* 4. DYNAMIC LAYOUT ENGINE */}
                <section className="map-section space-y-12">
                    <div className="flex flex-col gap-4">
                        <h2 className="section-tag flex items-center gap-6 m-0"><Layout className="w-14 h-14 text-purple-400" /> 4. Layout Morphing</h2>
                        <p className="text-slate-400 text-xl max-w-3xl leading-relaxed">The system that reconfigures the entire UI based on data volume and user preference.</p>
                    </div>
                    <div className="overflow-hidden rounded-[3.5rem] glass shadow-2xl">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/5">
                            <tr>
                                <th className="w-1/5">Layout Mode</th>
                                <th className="w-1/4">The Trigger Logic</th>
                                <th className="w-1/3">The "Why" (Usability)</th>
                                <th>Example Transition</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Classic (Sidebar)</td>
                                    <td className="font-mono code-glow text-xs">{"repos < 40 && type === 'User'"}</td>
                                    <td className="text-slate-300">Optimized for <strong>Individual Profiles</strong>. It keeps the user's identity (avatar/bio) fixed on the left while you browse their work.</td>
                                    <td className="text-slate-400 italic">Standard developer profiles load in this focused, personal view.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Immersive (Grid)</td>
                                    <td className="font-mono code-glow text-xs">{"repos > 40 || type === 'Org'"}</td>
                                    <td className="text-slate-300">Optimized for <strong>Big Data</strong>. It expands the charts to a 3-column grid, turning the app into a high-density analytics dashboard.</td>
                                    <td className="text-slate-400 italic">Searching "google" triggers a wide-screen "Command Center" view.</td>
                                </tr>
                                <tr>
                                    <td className="font-black text-white uppercase tracking-widest text-xs">Morphing Logic</td>
                                    <td className="font-mono code-glow text-xs">{"gsap.fromTo(scale: 0.98)"}</td>
                                    <td className="text-slate-300">We use <strong>State-Driven Morphing</strong>. When the layout changes, the entire UI scales down and fades back in, making the shift feel like a camera movement.</td>
                                    <td className="text-slate-400 italic">Clicking the layout toggle "zooms" the dashboard in and out.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* THE MASTER LOG */}
                <section className="map-section space-y-16">
                    <h2 className="section-tag flex items-center gap-6"><Activity className="w-14 h-14 text-primary" /> The 3D Transformation Log</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="step-card">
                            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center font-black text-primary mb-6">01</div>
                            <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Phase 1: Volumetric Shift</h4>
                            <p className="text-slate-400 leading-relaxed text-lg">We replaced the 2D CSS background with a <strong>Three.js Canvas</strong>. This allowed us to treat the entire screen as a 3D coordinate system (X, Y, Z) rather than a flat page.</p>
                        </div>
                        <div className="step-card">
                            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center font-black text-primary mb-6">02</div>
                            <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Phase 2: Kinetic Physics</h4>
                            <p className="text-slate-400 leading-relaxed text-lg">Integrated <strong>GSAP</strong> to handle the "weight" of the UI. We added staggered reveals and scale-bounces to ensure every data point "arrives" with physical impact.</p>
                        </div>
                        <div className="step-card">
                            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center font-black text-primary mb-6">03</div>
                            <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Phase 3: Intelligence Layer</h4>
                            <p className="text-slate-400 leading-relaxed text-lg">Upgraded the <strong>GraphQL</strong> logic to handle Organizations and added the <strong>Impact Score</strong> and <strong>Persona Logic</strong>. This turned the app from a "viewer" into an "analyzer."</p>
                        </div>
                        <div className="step-card">
                            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center font-black text-primary mb-6">04</div>
                            <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Phase 4: The Kinetic Void</h4>
                            <p className="text-slate-400 leading-relaxed text-lg">Implemented <strong>3D Tilt Physics</strong>, <strong>Parallax Scrolling</strong>, and <strong>Multi-Layout Morphing</strong>. The UI now reacts physically to mouse and scroll movement.</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="main-container text-center border-t border-white/5 pt-24 pb-32">
                <p className="text-slate-600 text-[11px] font-black uppercase tracking-[0.8em] leading-tight">
                    A Comprehensive 3D Architecture Blueprint // Ibrahim ElTablawy // 2024
                </p>
            </footer>
        </div>
    );
};

export default MapPage;
