import { useRef, useEffect } from "react";
import StatsCard from "./StatsCard";
import { BookOpen, Users, Star, Zap, GitFork, Award } from "lucide-react";
import gsap from "gsap";

type StatsContainerProps = {
  totalRepos: number;
  followers: number;
  following: number;
  gists: number;
  repositories?: any[];
};

const StatsContainer = ({
  totalRepos,
  followers,
  following,
  gists,
  repositories = [],
}: StatsContainerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate Advanced Intelligence
  const totalStars = repositories.reduce((acc: number, repo: any) => acc + repo.stargazerCount, 0);
  const totalForks = repositories.reduce((acc: number, repo: any) => acc + repo.forkCount, 0);
  
  // Impact Score: A weighted formula (Stars * 2 + Followers + Repos)
  const impactScore = Math.round((totalStars * 1.5) + (followers * 0.5) + (totalRepos * 2));

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.children;
      gsap.fromTo(cards, 
        { opacity: 0, y: 30, rotateX: -15, scale: 0.9 }, 
        { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" }
      );
    }
  }, [totalRepos]);

  const stats = [
    {
      id: 1,
      icon: <Star className="w-6 h-6" />,
      title: "Total Stars",
      count: totalStars,
    },
    {
      id: 2,
      icon: <Award className="w-6 h-6" />,
      title: "Impact Score",
      count: impactScore,
    },
    {
      id: 3,
      icon: <GitFork className="w-6 h-6" />,
      title: "Total Forks",
      count: totalForks,
    },
    {
      id: 4,
      icon: <Users className="w-6 h-6" />,
      title: "Followers",
      count: followers,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 px-2">
        <Zap className="w-4 h-4 text-primary animate-pulse" />
        <span className="text-[10px] font-black tracking-[0.4em] uppercase text-muted-foreground/60">Intelligence Metrics</span>
      </div>
      <div 
        ref={containerRef}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 perspective-1000"
      >
        {stats.map((stat) => (
          <StatsCard key={stat.id} {...stat} />
        ))}
      </div>
    </div>
  );
};

export default StatsContainer;
