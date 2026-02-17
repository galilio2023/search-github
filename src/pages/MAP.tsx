import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileCode, Database, Search, ChefHat, Layout, Brain, Sparkles, Palette } from 'lucide-react';

const MapPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans p-6 md:p-12">
            <div className="max-w-5xl mx-auto space-y-12">
                
                {/* Header */}
                <header className="space-y-6 border-b border-border pb-8">
                    <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4">
                        <ArrowLeft className="w-4 h-4" /> Back to App
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                        🗺️ The GitStats Master Map
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Code + Logic + Human: A Full-Project Blueprint for Ibrahim ElTablawy
                    </p>
                </header>

                {/* Section 1: The Skeleton */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold text-primary">
                        <FileCode className="w-8 h-8" />
                        <h2>1. The Skeleton (Project Setup & Config)</h2>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="p-4 font-medium">File</th>
                                    <th className="p-4 font-medium">The Code Snippet</th>
                                    <th className="p-4 font-medium">Human Translation (The "Why")</th>
                                    <th className="p-4 font-medium">The Logic Tree Connection</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">package.json</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">"dependencies": &#123; ... &#125;</td>
                                    <td className="p-4">The <strong>Shopping List</strong>. These are the tools we bought to build the house.</td>
                                    <td className="p-4"><strong>The Foundation:</strong> Without these, the project has no "brain" (Apollo) or "eyes" (Recharts).</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">vite.config.ts</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">alias: &#123; '@': './src' &#125;</td>
                                    <td className="p-4">The <strong>GPS Shortcut</strong>. We told the computer "@ means the src folder."</td>
                                    <td className="p-4"><strong>The Map:</strong> It makes imports cleaner so we don't get lost in <code className="text-xs">../../</code> folders.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">tsconfig.json</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">"paths": &#123; "@/*": ["src/*"] &#125;</td>
                                    <td className="p-4">The <strong>Legal Map</strong>. Tells the code-editor: "Don't show a red line for @, it's allowed."</td>
                                    <td className="p-4"><strong>The Permission:</strong> It keeps the IDE from getting confused about your shortcuts.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">tailwind.config.js</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">colors: &#123; background: 'hsl(...)' &#125;</td>
                                    <td className="p-4">The <strong>Paint Swatches</strong>. We use CSS variables so the theme can change easily.</td>
                                    <td className="p-4"><strong>The Style:</strong> This allows the app to support Dark Mode or Light Mode by changing one variable.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 2: The Nervous System */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold text-primary">
                        <Database className="w-8 h-8" />
                        <h2>2. The Nervous System (Connection & Data)</h2>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="p-4 font-medium">File</th>
                                    <th className="p-4 font-medium">The Code Snippet</th>
                                    <th className="p-4 font-medium">Human Translation (The "Why")</th>
                                    <th className="p-4 font-medium">The Logic Tree Connection</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">main.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">&lt;ApolloProvider client=&#123;client&#125;&gt;</td>
                                    <td className="p-4">The <strong>Power Grid</strong>. We wrap the app so everyone can talk to GitHub.</td>
                                    <td className="p-4"><strong>The Spark:</strong> This is where the app "wakes up" and connects to the internet.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">apolloClient.ts</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">Authorization: Bearer $&#123;TOKEN&#125;</td>
                                    <td className="p-4">The <strong>Security Badge</strong>. We show this to GitHub so they know we are authorized.</td>
                                    <td className="p-4"><strong>The Handshake:</strong> It handles the login so you don't have to think about it in every file.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">queries.ts</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">query ($login: String!) &#123; ... &#125;</td>
                                    <td className="p-4">The <strong>Order Form</strong>. We tell GitHub exactly what we want, nothing more.</td>
                                    <td className="p-4"><strong>The Requirement:</strong> We don't waste time getting data we aren't going to show.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">types.ts</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">export type User = &#123; ... &#125;</td>
                                    <td className="p-4">The <strong>Legal Contract</strong>. We promise TypeScript exactly what a "User" looks like.</td>
                                    <td className="p-4"><strong>The Safety Net:</strong> This is why you get "Red Lines"—it's the contract saying: "A name is missing!"</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 3: The Search Office */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold text-primary">
                        <Search className="w-8 h-8" />
                        <h2>3. The Search Office (Input & Logic)</h2>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="p-4 font-medium">File</th>
                                    <th className="p-4 font-medium">The Code Snippet</th>
                                    <th className="p-4 font-medium">Human Translation (The "Why")</th>
                                    <th className="p-4 font-medium">The Logic Tree Connection</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">App.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">[userName, setUserName] = useState(...)</td>
                                    <td className="p-4">The <strong>Main Switch</strong>. This is the one variable the entire app is watching.</td>
                                    <td className="p-4"><strong>The Heartbeat:</strong> If this string changes, the whole project "breathes" and updates.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">SearchForm.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">(e: FormEvent | string)</td>
                                    <td className="p-4">"I accept a <strong>Guard</strong> (Event) or a <strong>Resident</strong> (The name string itself)."</td>
                                    <td className="p-4"><strong>The Two Doors:</strong> Handling data from the Input Box OR the History Buttons.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">SearchForm.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">e.preventDefault()</td>
                                    <td className="p-4">"Stop! Don't let the browser refresh. I'm handling this in React."</td>
                                    <td className="p-4"><strong>The Anchor:</strong> It keeps the app from resetting every time you hit Enter.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">SearchForm.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">typeof e === 'string' ? e : text</td>
                                    <td className="p-4"><strong>The Decision:</strong> "If you clicked a button, use its name. If you typed, use the input."</td>
                                    <td className="p-4"><strong>The Choice:</strong> Deciding where to grab the "Name" from before fetching.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">SearchForm.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">localStorage.setItem(...)</td>
                                    <td className="p-4">"Write the name in the <strong>History Book</strong> so it stays there after a refresh."</td>
                                    <td className="p-4"><strong>The Memory:</strong> Keeping your 5 most recent searches saved in the browser.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 4: The Kitchen */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold text-primary">
                        <ChefHat className="w-8 h-8" />
                        <h2>4. The Kitchen (Cooking the Raw Data)</h2>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="p-4 font-medium">File</th>
                                    <th className="p-4 font-medium">The Code Snippet</th>
                                    <th className="p-4 font-medium">Human Translation (The "Why")</th>
                                    <th className="p-4 font-medium">The Logic Tree Connection</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">useUser.ts</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">useQuery(GET_USER, ...)</td>
                                    <td className="p-4">The <strong>Watchman</strong>. It sits and waits. When a name is shouted, it fires the request.</td>
                                    <td className="p-4"><strong>The Fetcher:</strong> It bridges the gap between your UI and the GitHub Database.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">utils.ts</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">languageMap[name] = ... + 1</td>
                                    <td className="p-4">The <strong>Tally Mark</strong>. Every time we see a language, we add a tick to the score.</td>
                                    <td className="p-4"><strong>The Cooking:</strong> Turning raw repo text into numbers that a chart can understand.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">utils.ts</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">.sort(...).slice(0, 5)</td>
                                    <td className="p-4">The <strong>Plating</strong>. We only want the 5 biggest languages on the plate.</td>
                                    <td className="p-4"><strong>The Focus:</strong> It keeps the charts clean and easy to read for the user.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 5: The Component Display */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold text-primary">
                        <Layout className="w-8 h-8" />
                        <h2>5. The Component Display (The Gallery)</h2>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="p-4 font-medium">File</th>
                                    <th className="p-4 font-medium">The Code Snippet</th>
                                    <th className="p-4 font-medium">Human Translation (The "Why")</th>
                                    <th className="p-4 font-medium">The Logic Tree Connection</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">UserProfile.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">if (loading) return &lt;Loading /&gt;</td>
                                    <td className="p-4">"The data is still traveling. Show the <strong>Ghost Skeletons</strong> so the user doesn't panic."</td>
                                    <td className="p-4"><strong>The UX Flow:</strong> Providing feedback so the app feels professional and fast.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">UserCard.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">&lt;Card className="backdrop-blur-sm"&gt;</td>
                                    <td className="p-4">The <strong>Glass Effect</strong>. We use Tailwind to make the card look modern/transparent.</td>
                                    <td className="p-4"><strong>The Look:</strong> Turning raw data into a beautiful, readable profile.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">RepoList.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">&lt;ScrollArea className="h-[400px]"&gt;</td>
                                    <td className="p-4">The <strong>Project Box</strong>. We keep all the repos in a neat, scrollable container.</td>
                                    <td className="p-4"><strong>The Organization:</strong> Preventing the page from becoming 10 miles long.</td>
                                </tr>
                                <tr className="hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-mono text-primary">UsedLanguages.tsx</td>
                                    <td className="p-4 font-mono text-xs bg-muted/30 rounded">&lt;BarChart data=&#123;popularLanguages&#125;&gt;</td>
                                    <td className="p-4">The <strong>Final Image</strong>. Recharts takes our "Kitchen Tally" and draws the bars.</td>
                                    <td className="p-4"><strong>The Visual:</strong> Converting numbers into an image that humans understand instantly.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section 6: The Visual Magic (3D & Animations) */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold text-primary">
                        <Sparkles className="w-8 h-8" />
                        <h2>6. The Visual Magic (3D & Animations)</h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* 3D Scene Card */}
                        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
                            <div className="flex items-center gap-2 text-xl font-bold text-primary">
                                <Palette className="w-5 h-5" />
                                <h3>The 3D Background (Scene3D.tsx)</h3>
                            </div>
                            <p className="text-muted-foreground">
                                The floating particles in the background aren't a video—they are <strong>real-time math</strong> running in your graphics card.
                            </p>
                            <ul className="space-y-3 text-sm text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="font-mono text-primary bg-muted/30 px-1 rounded">@react-three/fiber</span>
                                    <span>The bridge that lets us write 3D code like standard React components.</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="font-mono text-primary bg-muted/30 px-1 rounded">@react-three/drei</span>
                                    <span>A helper library that gives us pre-made shapes like <code className="text-xs">Points</code> and <code className="text-xs">Float</code>.</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="font-mono text-primary bg-muted/30 px-1 rounded">GSAP</span>
                                    <span>The "GreenSock Animation Platform". It handles the smooth color transitions when you change themes.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Implementation Details Card */}
                        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
                            <div className="flex items-center gap-2 text-xl font-bold text-primary">
                                <Brain className="w-5 h-5" />
                                <h3>How It Works (The Logic)</h3>
                            </div>
                            <div className="space-y-4 text-sm text-muted-foreground">
                                <div>
                                    <strong className="text-foreground">1. The Particles (Stars):</strong>
                                    <p>We create 2,000 points. Instead of placing them randomly, we use <strong>Spherical Coordinates</strong> (radius, theta, phi) to arrange them in a globe shape around the user.</p>
                                </div>
                                <div>
                                    <strong className="text-foreground">2. The Movement:</strong>
                                    <p>We use the <code className="font-mono text-xs">useFrame</code> loop (runs 60 times per second). Every frame, we rotate the entire globe slightly to create the "drifting" effect.</p>
                                </div>
                                <div>
                                    <strong className="text-foreground">3. The Parallax:</strong>
                                    <p>We track your mouse and scroll position. When you scroll down, we move the camera up. This creates a feeling of depth.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 7: Quick Fixes */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-semibold text-primary">
                        <Brain className="w-8 h-8" />
                        <h2>7. Ibrahim’s "No-Headache" Quick Fixes</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                            <h3 className="font-bold text-lg mb-2 text-primary">1. The "e" Parameter</h3>
                            <p className="text-muted-foreground">Remember the <strong>"Two Doors"</strong> analogy. <code className="bg-muted/30 px-1 rounded">e</code> is just a messenger. If the messenger is a string, it <em>is</em> the name. If it's an object, it's just the "Enter" key trigger.</p>
                        </div>
                        <div className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                            <h3 className="font-bold text-lg mb-2 text-primary">2. The "Edges/Nodes"</h3>
                            <p className="text-muted-foreground">Think of this as a <strong>Tree</strong>. GitHub stores data on "Nodes" (leaves). To get there, you follow the "Edges" (branches). In your <code className="bg-muted/30 px-1 rounded">types.ts</code>, you are just mapping out that tree.</p>
                        </div>
                        <div className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                            <h3 className="font-bold text-lg mb-2 text-primary">3. The "Red Lines"</h3>
                            <p className="text-muted-foreground">They are just TypeScript saying: "Ibrahim, you're trying to use a value that might be null. Check it first!" Use <code className="bg-muted/30 px-1 rounded">?.</code> to stay safe.</p>
                        </div>
                        <div className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
                            <h3 className="font-bold text-lg mb-2 text-primary">4. The Flow</h3>
                            <p className="text-muted-foreground font-mono text-sm">Change State → Trigger Hook → Call GraphQL → Cook Data → Update Chart.</p>
                        </div>
                    </div>
                </section>

                <footer className="pt-12 pb-8 text-center text-muted-foreground text-sm">
                    <p>GitStats Master Map // Ibrahim ElTablawy</p>
                </footer>
            </div>
        </div>
    );
};

export default MapPage;
