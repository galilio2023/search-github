import  {useState, useEffect, useRef, Suspense, lazy} from "react";
import {Link, Navigate, Route, Routes, useNavigate} from "react-router-dom";
import SearchForm from "./components/form/SearchForm";
import {GithubIcon, Map as MapIcon, Sparkles, Layout, LayoutGrid, X} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const UserProfile = lazy(() => import("./components/user/UserProfile"));
const MapPage = lazy(() => import("./pages/MAP.tsx"));
const Scene3D = lazy(() => import("./components/Scene3D"));

gsap.registerPlugin(ScrollTrigger);

const App = () => {
    const [userName, setUserName] = useState("quincylarson");
    const [accentColor, setAccentColor] = useState("#a855f7");
    const [sceneStats, setSceneStats] = useState({ density: 2000, speed: 1 });
    const [layoutMode, setLayoutMode] = useState<"classic" | "immersive">("classic");
    const navigate = useNavigate();
    const [isUnlocked, setIsUnlocked] = useState(localStorage.getItem("tablawy_secret") === "unlocked");
    const headerRef = useRef(null);
    const mainRef = useRef(null);

    const handleMapAccess = () => {
        if (isUnlocked) {
            navigate("/map");
            return;
        }

        const password = prompt("Enter Developer Secret Key:");
        if (password === "tablawy2026") {
            localStorage.setItem("tablawy_secret", "unlocked");
            setIsUnlocked(true);
            navigate("/map");
        }
    };

    const handleClear = () => {
        setUserName("");
    };

    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(headerRef.current, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
        
        tl.fromTo(mainRef.current, 
            { y: 20, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", clearProps: "all" }, 
            "-=0.5"
        );

        ScrollTrigger.create({
            start: "top top",
            end: 100,
            onUpdate: (self) => {
                gsap.to(headerRef.current, {
                    height: self.progress > 0.5 ? 64 : 80,
                    backgroundColor: self.progress > 0.5 ? "rgba(5, 2, 10, 0.8)" : "rgba(5, 2, 10, 0.4)",
                    duration: 0.3
                });
            }
        });
    }, []);

    return (
        <div className="min-h-screen bg-transparent font-sans antialiased dark">
            <Suspense fallback={<div>Loading 3D Scene...</div>}>
                <Scene3D 
                    accentColor={accentColor} 
                    density={sceneStats.density} 
                    speed={sceneStats.speed} 
                />
            </Suspense>

            <header 
                ref={headerRef}
                className="sticky top-0 z-50 w-full border-b border-white/5 backdrop-blur-3xl transition-all duration-300"
            >
                <div className="mx-auto max-w-7xl px-6 h-full flex items-center justify-between">

                    <Link to="/" className="group flex items-center gap-4 hover:opacity-90 transition-all duration-500">
                        <div 
                          className="relative p-2 rounded-xl text-primary border border-primary/20 group-hover:scale-105 transition-all duration-500"
                          style={{ backgroundColor: `${accentColor}20`, color: accentColor, borderColor: `${accentColor}40` }}
                        >
                            <GithubIcon className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-lg font-black tracking-tighter text-plasma leading-none">
                                GITSTATS
                            </h1>
                        </div>
                    </Link>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center bg-secondary/30 p-1 rounded-xl border border-white/5">
                            <button 
                                onClick={() => setLayoutMode("classic")}
                                className={`p-1.5 rounded-lg transition-all ${layoutMode === "classic" ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-white"}`}
                            >
                                <Layout className="w-3.5 h-3.5" />
                            </button>
                            <button 
                                onClick={() => setLayoutMode("immersive")}
                                className={`p-1.5 rounded-lg transition-all ${layoutMode === "immersive" ? "bg-primary text-primary-foreground shadow-lg" : "text-muted-foreground hover:text-white"}`}
                            >
                                <LayoutGrid className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <button
                            onClick={handleMapAccess}
                            className="hidden sm:flex items-center gap-2 text-[8px] font-black tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-all bg-secondary/50 hover:bg-secondary/80 px-4 py-2 rounded-lg border border-white/5"
                        >
                            <MapIcon className="w-3 h-3" /> Blueprint
                        </button>

                        <Link to="/" className="text-[8px] font-black tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors">
                            App
                        </Link>
                    </div>
                </div>
            </header>

            <main 
                ref={mainRef}
                className="mx-auto max-w-7xl px-6 py-16"
            >
                <Suspense fallback={<div>Loading...</div>}>
                    <Routes>
                        <Route path="/" element={
                            <div className="space-y-20">
                                <div className="flex flex-col items-center lg:items-start space-y-8">
                                    <div className="space-y-4 text-center lg:text-left">
                                        <div 
                                          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[9px] font-black tracking-widest uppercase transition-all duration-500"
                                          style={{ backgroundColor: `${accentColor}10`, borderColor: `${accentColor}20`, color: accentColor }}
                                        >
                                            <Sparkles className="w-3 h-3" /> System Online
                                        </div>
                                        <h2 className="text-5xl font-black tracking-tighter sm:text-6xl lg:text-8xl leading-[0.9] text-balance">
                                            Explore the <br />
                                            <span className="text-plasma">Digital Void.</span>
                                        </h2>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <SearchForm userName={userName} setUserName={setUserName} />
                                        {userName && (
                                            <button onClick={handleClear} className="p-3 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors">
                                                <X className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                                
                                {userName ? (
                                    <div className="pt-8">
                                        <UserProfile 
                                            userName={userName} 
                                            setAccentColor={setAccentColor} 
                                            setSceneStats={setSceneStats}
                                            layoutMode={layoutMode}
                                            setLayoutMode={setLayoutMode}
                                        />
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-40 text-center space-y-8 neo-glass rounded-[3rem] border-dashed border-2 border-white/10">
                                        <div className="p-8 rounded-[2.5rem] bg-secondary/50 border border-white/5 shadow-2xl">
                                            <GithubIcon className="w-20 h-20 text-muted-foreground/30" />
                                        </div>
                                        <div className="space-y-3">
                                            <h3 className="text-3xl font-black tracking-tight text-white">Awaiting Input...</h3>
                                            <p className="text-muted-foreground font-medium">Enter a GitHub username to initialize the scan.</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        } />

                        <Route path="/map" element={isUnlocked ? <MapPage /> : <Navigate to="/" replace />} />
                    </Routes>
                </Suspense>
            </main>
            
            <footer className="py-20 border-t border-white/5 mt-32 bg-card/20">
                <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[9px] font-black text-muted-foreground/40 tracking-[0.4em] uppercase">
                        GITSTATS // INTELLIGENCE CORE &copy; 2024
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default App;
