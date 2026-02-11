import React from 'react';
import {ChefHat, ClipboardCheck, Terminal, Zap} from 'lucide-react';

const MapPage: React.FC = () => {
    return (
        <div className="p-4 md:p-8 min-h-screen bg-[#000000] text-[#f8fafc] font-['Plus_Jakarta_Sans',_sans-serif]">
            {/* --- REFINED STYLES --- */}
            <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
        
        .main-container { 
          max-width: 1400px; 
          margin: 0 auto; 
          width: 95%;
        }

        .glass { 
          background: rgba(15, 23, 42, 0.6); 
          backdrop-filter: blur(20px); 
          border: 1px solid rgba(255, 255, 255, 0.08); 
        }

        .house-card {
          transition: all 0.4s cubic-bezier(0.2, 1, 0.3, 1);
          height: 100%;
        }

        .house-card:hover {
          transform: translateY(-5px);
          border-color: #38bdf8;
          background: rgba(15, 23, 42, 0.9);
        }
        
        .code-glow { 
          text-shadow: 0 0 10px rgba(56, 189, 248, 0.5); 
          color: #38bdf8; 
          font-weight: 700; 
        }

        .megaphone { animation: pulse 2.5s infinite; }
        @keyframes pulse { 
          0%, 100% { transform: scale(1); } 
          50% { transform: scale(1.05); opacity: 0.8; } 
        }
        
        th { font-size: 1rem !important; color: #64748b; padding: 1.5rem !important; text-transform: uppercase; letter-spacing: 0.1em; }
        td { font-size: 1.1rem !important; padding: 1.5rem !important; line-height: 1.7; vertical-align: top; }
        .section-tag { font-size: 2.5rem; font-weight: 800; color: white; margin-bottom: 2rem; }
      `}} />

            {/* --- REFINED HEADER --- */}
            <header className="main-container text-center mb-16 pt-10">
                <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent italic tracking-tighter">
                    TABLAWY MAP
                </h1>
                <p className="text-sky-400 text-lg font-bold tracking-[0.3em] uppercase opacity-70">Project Architecture & Logic</p>
            </header>

            {/* --- 🏠 REFINED LOGIC CARDS (Clean & Sized Correctly) --- */}
            <section className="max-w-5xl mx-auto mb-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

                    <div className="glass p-8 rounded-[2rem] house-card flex flex-col items-center justify-center text-center">
                        <div className="text-5xl mb-4">⌨️</div>
                        <h3 className="text-xl font-black text-sky-400 mb-2 uppercase tracking-widest">Input House</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Data lives in <strong>text</strong> state. <br/>Enter triggers the <strong>Guard</strong>.
                        </p>
                    </div>

                    <div className="glass p-8 rounded-[2.5rem] border-2 border-sky-500/30 relative flex flex-col items-center justify-center text-center bg-sky-900/10">
                        <div className="text-6xl mb-4 megaphone">📢</div>
                        <h3 className="text-2xl font-black text-white mb-4 uppercase">The Office</h3>
                        <div className="bg-black rounded-xl p-4 text-xs font-mono text-sky-400 border border-sky-500/20 w-full">
                            query = typeof e === 'string' ? e : text;
                        </div>
                    </div>

                    <div className="glass p-8 rounded-[2rem] house-card flex flex-col items-center justify-center text-center">
                        <div className="text-5xl mb-4">📜</div>
                        <h3 className="text-xl font-black text-sky-400 mb-2 uppercase tracking-widest">History House</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Data lives in a button. <br/>Clicking sends the <strong>Resident</strong>.
                        </p>
                    </div>

                </div>
            </section>

            {/* --- 📋 THE DATA TABLES (Full Content) --- */}
            <main className="main-container space-y-24 pb-32">

                {/* 1. SKELETON */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><Terminal className="w-10 h-10 text-sky-400" /> 1. The Skeleton</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5">
                            <tr>
                                <th className="w-1/4">File</th>
                                <th className="w-1/3">Code Snippet</th>
                                <th>Human Translation & Logic</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                            <tr>
                                <td className="font-bold text-white italic">package.json</td>
                                <td className="font-mono code-glow">"dependencies"</td>
                                <td className="text-slate-300">
                                    <span className="text-white font-bold block mb-1">The Shopping List.</span>
                                    Foundation: Without these, no brain (Apollo) or eyes (Recharts).
                                </td>
                            </tr>
                            <tr>
                                <td className="font-bold text-white italic">vite.config.ts</td>
                                <td className="font-mono code-glow">alias: {'{'} '@': './src' {'}'}</td>
                                <td className="text-slate-300">
                                    <span className="text-white font-bold block mb-1">The GPS Shortcut.</span>
                                    Map Tree: Cleaner imports so we don't get lost in folders.
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 2. NERVOUS SYSTEM */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><Zap className="w-10 h-10 text-yellow-400" /> 2. Nervous System</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <tbody className="divide-y divide-white/5">
                            <tr>
                                <td className="p-6 font-bold text-white w-1/4 italic">main.tsx</td>
                                <td className="p-6 font-mono code-glow w-1/3">&lt;ApolloProvider&gt;</td>
                                <td className="p-6 text-slate-300">
                                    <span className="text-white font-bold block mb-1">The Power Grid.</span>
                                    Spark: Where the app wakes up and connects to the world.
                                </td>
                            </tr>
                            <tr>
                                <td className="p-6 font-bold text-white italic">queries.ts</td>
                                <td className="p-6 font-mono code-glow">query ($login: String!)</td>
                                <td className="p-6 text-slate-300">
                                    <span className="text-white font-bold block mb-1">The Order Form.</span>
                                    Requirement: Only ask GitHub for exactly what we need.
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 3. THE KITCHEN */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><ChefHat className="w-10 h-10 text-orange-400" /> 3. The Kitchen</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <tbody className="divide-y divide-white/5">
                            <tr>
                                <td className="p-6 font-bold text-white w-1/4 italic">utils.ts</td>
                                <td className="p-6 font-mono code-glow w-1/3">languageMap[name] + 1</td>
                                <td className="p-6 text-slate-300">
                                    <span className="text-white font-bold block mb-1">The Tally Mark.</span>
                                    Cooking: Turning raw repo text into numbers for charts.
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 🧠 QUICK FIXES */}
                <div className="bg-slate-900/40 p-12 rounded-[3rem] border border-sky-500/20">
                    <h2 className="text-4xl font-black mb-8 flex items-center gap-6 text-sky-400">
                        <ClipboardCheck className="w-10 h-10" /> QUICK FIXES
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                            <h4 className="text-sky-400 font-bold text-lg mb-2 uppercase">1. The "e" Messenger</h4>
                            <p className="text-slate-200 text-lg leading-relaxed italic">Messenger: String = Name. Object = Enter Key.</p>
                        </div>
                        <div>
                            <h4 className="text-rose-400 font-bold text-lg mb-2 uppercase">2. Red Lines</h4>
                            <p className="text-slate-200 text-lg leading-relaxed italic">Safety: Use `?.` to stop the app from crashing on empty data.</p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="main-container text-center border-t border-white/5 pt-12 pb-20">
                <p className="text-slate-600 text-sm font-bold uppercase tracking-widest leading-tight">Invent the Future • Ibrahim ElTablawy</p>
            </footer>
        </div>
    );
};

export default MapPage;