import { useRef, useEffect } from "react";
import { useUser } from "@/hooks/useUser";
import UserCard from "./UserCard";
import StatsContainer from "./StatsContainer";
import ForkedRepos from "../charts/ForkedRepos";
import PopularRepos from "../charts/PopularRepos";
import UsedLanguages from "../charts/UsedLanguages";
import Loading from "./Loading";
import RepoList from "../repo/RepoList";
import { AlertCircle, LayoutGrid, PieChart, GitFork, BookOpen, Search, Cpu } from "lucide-react";
import { calculatePopularLanguages } from "@/utils";
import { useState } from "react";
import gsap from "gsap";

type UserProfileProps = {
  userName: string;
  setAccentColor?: (color: string) => void;
  setSceneStats?: (stats: { density: number, speed: number }) => void;
  layoutMode?: "classic" | "immersive";
  setLayoutMode?: (mode: "classic" | "immersive") => void;
};

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Python: "#3776ab", Java: "#b07219",
  HTML: "#e34c26", CSS: "#563d7c", Rust: "#dea584", Go: "#00add8", PHP: "#4f5d95",
  Ruby: "#701516", C: "#555555", "C++": "#f34b7d", "C#": "#178600", Swift: "#f05138",
  Kotlin: "#a97bff", Dart: "#00b4ab",
};

const EmptyState = ({ icon, title, description, isError = false }: any) => (
  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 neo-glass rounded-[2rem]">
    <div className={`p-6 rounded-3xl ${isError ? "bg-destructive/10 text-destructive" : "bg-secondary/50 text-muted-foreground"}`}>
      {icon}
    </div>
    <h2 className="text-3xl font-black tracking-tight">{title}</h2>
    <p className="text-muted-foreground max-w-md font-medium">{description}</p>
  </div>
);

const UserProfile = ({ userName, setAccentColor, setSceneStats, layoutMode = "classic", setLayoutMode }: UserProfileProps) => {
  const { data, loading, error } = useUser(userName);
  const [repoFilter, setRepoFilter] = useState("");
  const [persona, setPersona] = useState("Analyzing...");
  const chartsRef = useRef<HTMLDivElement>(null);
  const repoListRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (data?.user) {
      const repos = data.user.repositories.nodes;
      const totalStars = repos.reduce((acc: number, r: any) => acc + r.stargazerCount, 0);
      const totalRepos = data.user.repositories.totalCount;
      
      if (setSceneStats) {
        const density = Math.min(1000 + (totalStars * 10), 5000);
        const speed = Math.min(0.5 + (totalRepos / 50), 3);
        setSceneStats({ density, speed });
      }

      let p = "Standard Developer";
      if (totalStars > 1000) p = "Open Source Titan";
      else if ((data.user as any).followers?.totalCount > 500) p = "Community Leader";
      else if (totalRepos > 50) p = "Prolific Creator";
      else if ((data.user as any).__typename === "Organization") p = "Corporate Entity";
      setPersona(p);

      if (setLayoutMode) {
        if ((data.user as any).__typename === "Organization" || totalRepos > 40) {
          setLayoutMode("immersive");
        } else {
          setLayoutMode("classic");
        }
      }

      if (setAccentColor) {
        const langs = calculatePopularLanguages(repos);
        if (langs.length > 0) {
          setAccentColor(LANGUAGE_COLORS[langs[0].language] || "#a855f7");
        }
      }

      const tl = gsap.timeline();
      if (chartsRef.current) {
        tl.fromTo(chartsRef.current.children, 
          { opacity: 0, scale: 0.8, y: 40 }, 
          { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.2)" },
          "+=0.5"
        );
      }
    }
  }, [data, setAccentColor, setSceneStats, setLayoutMode]);

  if (loading) return <Loading />;
  if (error) return <EmptyState icon={<AlertCircle className="w-12 h-12" />} title="System Error" description={error.message} isError />;
  if (!data || !data.user) return <EmptyState icon={<AlertCircle className="w-12 h-12" />} title="User Not Found" description={`The operative "${userName}" could not be located.`} />;

  const {
    avatarUrl, name, login, bio, url, location, company, twitterUsername, websiteUrl,
    repositories, followers, following, gists
  } = data.user;

  const filteredRepos = repositories.nodes.filter((repo: any) => 
    repo.name.toLowerCase().includes(repoFilter.toLowerCase()) ||
    (repo.description && repo.description.toLowerCase().includes(repoFilter.toLowerCase()))
  );

  const isClassic = layoutMode === "classic";

  return (
    <div ref={profileRef} className={`grid grid-cols-1 gap-10 items-start ${isClassic ? 'lg:grid-cols-12' : 'lg:grid-cols-1'}`}>
      
      {/* Profile Column - BULLETPROOF STICKY */}
      <div className={`${isClassic ? 'lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 z-20' : 'w-full max-w-4xl mx-auto'}`}>
        <div className="space-y-6">
          <div className="neo-glass p-4 rounded-2xl border-primary/20 flex items-center gap-4">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] font-black tracking-[0.3em] text-muted-foreground uppercase">Persona Identified</span>
              <span className="text-sm font-black tracking-tight text-white">{persona}</span>
            </div>
          </div>
          <UserCard avatarUrl={avatarUrl} bio={bio} url={url} name={name} login={login} location={location} company={company} twitterUsername={twitterUsername} websiteUrl={websiteUrl} />
        </div>
      </div>

      {/* Content Column */}
      <div className={`${isClassic ? 'lg:col-span-8 xl:col-span-9' : 'w-full'} space-y-10`}>
        <StatsContainer 
          totalRepos={repositories.totalCount} 
          followers={followers?.totalCount || 0} 
          following={following?.totalCount || 0} 
          gists={gists?.totalCount || 0}
          repositories={repositories.nodes}
        />
        
        {repositories.totalCount > 0 && (
          <div className="space-y-10">
            <div ref={chartsRef} className={`grid grid-cols-1 gap-8 ${isClassic ? 'xl:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
              <ChartWrapper title="Language Distribution" icon={<PieChart className="w-4 h-4" />}><UsedLanguages repositories={repositories.nodes} /></ChartWrapper>
              <ChartWrapper title="Most Popular Repos" icon={<LayoutGrid className="w-4 h-4" />}><PopularRepos repositories={repositories.nodes} /></ChartWrapper>
              <ChartWrapper title="Fork Analysis" icon={<GitFork className="w-4 h-4" />} fullWidth={isClassic}><ForkedRepos repositories={repositories.nodes} /></ChartWrapper>
            </div>
            
            <div ref={repoListRef} className={`neo-glass rounded-[3rem] border-white/5 overflow-hidden ${!isClassic ? 'max-w-5xl mx-auto' : ''}`}>
              <div className="px-10 py-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/20">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-2xl font-black tracking-tighter text-plasma">Repositories</h3>
                    <span className="text-[10px] font-black tracking-[0.3em] text-accent uppercase opacity-60">Data Stream</span>
                  </div>
                </div>
                
                <div className="relative group max-w-xs w-full">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Filter repositories..."
                    value={repoFilter}
                    onChange={(e) => setRepoFilter(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary/30 border border-white/5 rounded-xl text-xs font-bold tracking-tight focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                  />
                </div>
              </div>
              <div className="p-4"><RepoList repositories={filteredRepos} /></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ChartWrapper = ({ children, title, icon, fullWidth = false }: any) => (
  <div className={`neo-glass p-10 rounded-[3rem] border-white/5 flex flex-col gap-8 ${fullWidth ? 'xl:col-span-2' : ''}`}>
    <div className="flex items-center gap-4">
      <div className="p-2.5 rounded-xl bg-secondary/50 text-muted-foreground border border-white/5">{icon}</div>
      <h3 className="text-[11px] font-black tracking-[0.4em] uppercase text-muted-foreground/80">{title}</h3>
    </div>
    <div className="flex-grow min-h-[350px]">{children}</div>
  </div>
);

export default UserProfile;
