import React from 'react';
import { ChefHat, BrainCircuit, Terminal, Zap, Building, GalleryVertical } from 'lucide-react';

const MapPage: React.FC = () => {
    return (
        <div className="p-4 md:p-8 min-h-screen bg-[#000000] text-[#f8fafc] font-['Plus_Jakarta_Sans',_sans-serif]">
            {/* --- STYLES --- */}
            <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
        
        .main-container { max-width: 1400px; margin: 0 auto; width: 95%; }
        .glass { background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.08); }
        .code-glow { text-shadow: 0 0 10px rgba(56, 189, 248, 0.5); color: #38bdf8; font-weight: 700; }
        th { font-size: 0.8rem !important; color: #64748b; padding: 1rem 1.5rem !important; text-transform: uppercase; letter-spacing: 0.1em; }
        td { font-size: 1rem !important; padding: 1.25rem 1.5rem !important; line-height: 1.6; vertical-align: top; }
        .section-tag { font-size: 2.5rem; font-weight: 800; color: white; margin-bottom: 2rem; }
      `}} />

            {/* --- HEADER --- */}
            <header className="main-container text-center mb-20 pt-10">
                <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent italic tracking-tighter">
                    THE GITSTATS MASTER MAP
                </h1>
                <p className="text-sky-400 text-lg font-bold tracking-[0.3em] uppercase opacity-70">Code + Logic + Human</p>
            </header>

            <main className="main-container space-y-24 pb-32">

                {/* 1. SKELETON */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><Building className="w-10 h-10 text-sky-400" /> 1. The Skeleton (Project Setup & Config)</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5">
                            <tr>
                                <th className="w-1/6">File</th>
                                <th className="w-1/4">The Code Snippet</th>
                                <th className="w-1/3">Human Translation (The "Why")</th>
                                <th>The Logic Tree Connection</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-bold text-white italic">package.json</td>
                                    <td className="font-mono code-glow">"dependencies": {'{'} ... {'}'}</td>
                                    <td className="text-slate-300">The <strong>Shopping List</strong>. These are the tools we bought to build the house.</td>
                                    <td className="text-slate-400"><strong>The Foundation:</strong> Without these, the project has no "brain" (Apollo) or "eyes" (Recharts).</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">vite.config.ts</td>
                                    <td className="font-mono code-glow">alias: {'{'} '@': './src' {'}'}</td>
                                    <td className="text-slate-300">The <strong>GPS Shortcut</strong>. We told the computer "@ means the src folder."</td>
                                    <td className="text-slate-400"><strong>The Map:</strong> It makes imports cleaner so we don't get lost in `../../` folders.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">tsconfig.json</td>
                                    <td className="font-mono code-glow">"paths": {'{'} "@/*": ["src/*"] {'}'}</td>
                                    <td className="text-slate-300">The <strong>Legal Map</strong>. Tells the code-editor: "Don't show a red line for `@`, it's allowed."</td>
                                    <td className="text-slate-400"><strong>The Permission:</strong> It keeps the IDE from getting confused about your shortcuts.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">tailwind.config.js</td>
                                    <td className="font-mono code-glow">colors: {'{'} background: 'hsl(...)' {'}'}</td>
                                    <td className="text-slate-300">The <strong>Paint Swatches</strong>. We use CSS variables so the theme can change easily.</td>
                                    <td className="text-slate-400"><strong>The Style:</strong> This allows the app to support Dark Mode or Light Mode by changing one variable.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 2. NERVOUS SYSTEM */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><Zap className="w-10 h-10 text-yellow-400" /> 2. The Nervous System (Connection & Data)</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5">
                            <tr>
                                <th className="w-1/6">File</th>
                                <th className="w-1/4">The Code Snippet</th>
                                <th className="w-1/3">Human Translation (The "Why")</th>
                                <th>The Logic Tree Connection</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-bold text-white italic">main.tsx</td>
                                    <td className="font-mono code-glow">&lt;ApolloProvider client={'{'}client{'}'}&gt;</td>
                                    <td className="text-slate-300">The <strong>Power Grid</strong>. We wrap the app so everyone can talk to GitHub.</td>
                                    <td className="text-slate-400"><strong>The Spark:</strong> This is where the app "wakes up" and connects to the internet.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">apolloClient.ts</td>
                                    <td className="font-mono code-glow">Authorization: Bearer ${'{'}TOKEN{'}'}</td>
                                    <td className="text-slate-300">The <strong>Security Badge</strong>. We show this to GitHub so they know we are authorized.</td>
                                    <td className="text-slate-400"><strong>The Handshake:</strong> It handles the login so you don't have to think about it in every file.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">queries.ts</td>
                                    <td className="font-mono code-glow">query ($login: String!) {'{'} ... {'}'}</td>
                                    <td className="text-slate-300">The <strong>Order Form</strong>. We tell GitHub exactly what we want, nothing more.</td>
                                    <td className="text-slate-400"><strong>The Requirement:</strong> We don't waste time getting data we aren't going to show.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">types.ts</td>
                                    <td className="font-mono code-glow">export type User = {'{'} ... {'}'}</td>
                                    <td className="text-slate-300">The <strong>Legal Contract</strong>. We promise TypeScript exactly what a "User" looks like.</td>
                                    <td className="text-slate-400"><strong>The Safety Net:</strong> This is why you get "Red Lines"—it's the contract saying: "A name is missing!"</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 3. THE SEARCH OFFICE */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><Terminal className="w-10 h-10 text-green-400" /> 3. The Search Office (Input & Logic)</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5">
                            <tr>
                                <th className="w-1/6">File</th>
                                <th className="w-1/4">The Code Snippet</th>
                                <th className="w-1/3">Human Translation (The "Why")</th>
                                <th>The Logic Tree Connection</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-bold text-white italic">App.tsx</td>
                                    <td className="font-mono code-glow">[userName, setUserName] = useState(...)</td>
                                    <td className="text-slate-300">The <strong>Main Switch</strong>. This is the one variable the entire app is watching.</td>
                                    <td className="text-slate-400"><strong>The Heartbeat:</strong> If this string changes, the whole project "breathes" and updates.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">SearchForm.tsx</td>
                                    <td className="font-mono code-glow">(e: FormEvent | string)</td>
                                    <td className="text-slate-300">"I accept a <strong>Guard</strong> (Event) or a <strong>Resident</strong> (The name string itself)."</td>
                                    <td className="text-slate-400"><strong>The Two Doors:</strong> Handling data from the Input Box OR the History Buttons.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">SearchForm.tsx</td>
                                    <td className="font-mono code-glow">e.preventDefault()</td>
                                    <td className="text-slate-300">"Stop! Don't let the browser refresh. I'm handling this in React."</td>
                                    <td className="text-slate-400"><strong>The Anchor:</strong> It keeps the app from resetting every time you hit Enter.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">SearchForm.tsx</td>
                                    <td className="font-mono code-glow">typeof e === 'string' ? e : text</td>
                                    <td className="text-slate-300"><strong>The Decision:</strong> "If you clicked a button, use its name. If you typed, use the input."</td>
                                    <td className="text-slate-400"><strong>The Choice:</strong> Deciding where to grab the "Name" from before fetching.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">SearchForm.tsx</td>
                                    <td className="font-mono code-glow">localStorage.setItem(...)</td>
                                    <td className="text-slate-300">"Write the name in the <strong>History Book</strong> so it stays there after a refresh."</td>
                                    <td className="text-slate-400"><strong>The Memory:</strong> Keeping your 5 most recent searches saved in the browser.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 4. THE KITCHEN */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><ChefHat className="w-10 h-10 text-orange-400" /> 4. The Kitchen (Cooking the Raw Data)</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5">
                            <tr>
                                <th className="w-1/6">File</th>
                                <th className="w-1/4">The Code Snippet</th>
                                <th className="w-1/3">Human Translation (The "Why")</th>
                                <th>The Logic Tree Connection</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-bold text-white italic">useUser.ts</td>
                                    <td className="font-mono code-glow">useQuery(GET_USER, ...)</td>
                                    <td className="text-slate-300">The <strong>Watchman</strong>. It sits and waits. When a name is shouted, it fires the request.</td>
                                    <td className="text-slate-400"><strong>The Fetcher:</strong> It bridges the gap between your UI and the GitHub Database.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">utils.ts</td>
                                    <td className="font-mono code-glow">languageMap[name] = ... + 1</td>
                                    <td className="text-slate-300">The <strong>Tally Mark</strong>. Every time we see a language, we add a tick to the score.</td>
                                    <td className="text-slate-400"><strong>The Cooking:</strong> Turning raw repo text into numbers that a chart can understand.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">utils.ts</td>
                                    <td className="font-mono code-glow">.sort(...).slice(0, 5)</td>
                                    <td className="text-slate-300">The <strong>Plating</strong>. We only want the 5 biggest languages on the plate.</td>
                                    <td className="text-slate-400"><strong>The Focus:</strong> It keeps the charts clean and easy to read for the user.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 5. THE COMPONENT DISPLAY */}
                <div className="space-y-8">
                    <h2 className="section-tag flex items-center gap-4"><GalleryVertical className="w-10 h-10 text-purple-400" /> 5. The Component Display (The Gallery)</h2>
                    <div className="overflow-hidden rounded-[2rem] glass">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5">
                            <tr>
                                <th className="w-1/6">File</th>
                                <th className="w-1/4">The Code Snippet</th>
                                <th className="w-1/3">Human Translation (The "Why")</th>
                                <th>The Logic Tree Connection</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td className="font-bold text-white italic">UserProfile.tsx</td>
                                    <td className="font-mono code-glow">if (loading) return &lt;Loading /&gt;</td>
                                    <td className="text-slate-300">"The data is still traveling. Show the <strong>Ghost Skeletons</strong> so the user doesn't panic."</td>
                                    <td className="text-slate-400"><strong>The UX Flow:</strong> Providing feedback so the app feels professional and fast.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">UserCard.tsx</td>
                                    <td className="font-mono code-glow">&lt;Card className="backdrop-blur-sm"&gt;</td>
                                    <td className="text-slate-300">The <strong>Glass Effect</strong>. We use Tailwind to make the card look modern/transparent.</td>
                                    <td className="text-slate-400"><strong>The Look:</strong> Turning raw data into a beautiful, readable profile.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">RepoList.tsx</td>
                                    <td className="font-mono code-glow">&lt;ScrollArea className="h-[400px]"&gt;</td>
                                    <td className="text-slate-300">The <strong>Project Box</strong>. We keep all the repos in a neat, scrollable container.</td>
                                    <td className="text-slate-400"><strong>The Organization:</strong> Preventing the page from becoming 10 miles long.</td>
                                </tr>
                                <tr>
                                    <td className="font-bold text-white italic">UsedLanguages.tsx</td>
                                    <td className="font-mono code-glow">&lt;BarChart data={'{'}popularLanguages{'}'}&gt;</td>
                                    <td className="text-slate-300">The <strong>Final Image</strong>. Recharts takes our "Kitchen Tally" and draws the bars.</td>
                                    <td className="text-slate-400"><strong>The Visual:</strong> Converting numbers into an image that humans understand instantly.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* QUICK FIXES */}
                <div className="bg-slate-900/40 p-12 rounded-[3rem] border border-sky-500/20">
                    <h2 className="text-4xl font-black mb-8 flex items-center gap-6 text-sky-400">
                        <BrainCircuit className="w-10 h-10" /> Ibrahim’s "No-Headache" Quick Fixes
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 text-lg">
                        <div>
                            <h4 className="text-sky-400 font-bold mb-2">1. The "e" Parameter</h4>
                            <p className="text-slate-200 leading-relaxed italic">Remember the <strong>"Two Doors"</strong> analogy. `e` is just a messenger. If the messenger is a string, it *is* the name. If it's an object, it's just the "Enter" key trigger.</p>
                        </div>
                        <div>
                            <h4 className="text-sky-400 font-bold mb-2">2. The "Edges/Nodes"</h4>
                            <p className="text-slate-200 leading-relaxed italic">Think of this as a <strong>Tree</strong>. GitHub stores data on "Nodes" (leaves). To get there, you follow the "Edges" (branches). In your `types.ts`, you are just mapping out that tree.</p>
                        </div>
                        <div>
                            <h4 className="text-sky-400 font-bold mb-2">3. The "Red Lines"</h4>
                            <p className="text-slate-200 leading-relaxed italic">They are just TypeScript saying: "Ibrahim, you're trying to use a value that might be null. Check it first!" Use `?.` to stay safe.</p>
                        </div>
                        <div>
                            <h4 className="text-sky-400 font-bold mb-2">4. The Flow</h4>
                            <p className="text-slate-200 leading-relaxed italic">Change State → Trigger Hook → Call GraphQL → Cook Data → Update Chart.</p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="main-container text-center border-t border-white/5 pt-12 pb-20">
                <p className="text-slate-600 text-sm font-bold uppercase tracking-widest leading-tight">A Full-Project Blueprint for Ibrahim ElTablawy</p>
            </footer>
        </div>
    );
};

export default MapPage;
