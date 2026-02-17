import { useRef, useEffect } from "react";
import { Repository } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Star, GitFork, ExternalLink } from "lucide-react";
import gsap from "gsap";

type RepoListProps = {
    repositories: Repository[];
};

const RepoList = ({ repositories }: RepoListProps) => {
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (listRef.current) {
            const items = listRef.current.querySelectorAll('.repo-item');
            gsap.fromTo(items,
                {
                    opacity: 0,
                    x: -20,
                    filter: "blur(10px)"
                },
                {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    duration: 0.6,
                    stagger: 0.05,
                    ease: "power2.out"
                }
            );
        }
    }, [repositories]);

    return (
        <ScrollArea className="h-[500px] px-6">
            <div ref={listRef} className="space-y-4 py-4">
                {repositories.map((repo) => (
                    <div
                        /* ✅ FIX: Changed key from repo.name to repo.id */
                        key={repo.id}
                        className="repo-item group relative flex flex-col space-y-3 p-6 rounded-2xl bg-secondary/20 border border-white/5 hover:bg-secondary/40 hover:border-primary/20 transition-all duration-300"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1">
                                <a
                                    href={repo.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 text-lg font-black tracking-tight text-foreground hover:text-primary transition-colors"
                                >
                                    {repo.name}
                                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </a>
                                <p className="text-sm text-muted-foreground font-medium line-clamp-2 leading-relaxed">
                                    {repo.description || "No description provided for this repository."}
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/50 border border-white/5 text-[10px] font-black text-primary">
                                    <Star className="w-3 h-3 fill-primary" />
                                    {repo.stargazerCount}
                                </div>
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/50 border border-white/5 text-[10px] font-black text-muted-foreground">
                                    <GitFork className="w-3 h-3" />
                                    {repo.forkCount}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                            {repo.languages.edges.map((lang) => (
                                <span
                                    /* ✅ Ensure language keys are unique (name usually is within a single repo) */
                                    key={lang.node.name}
                                    className="px-2 py-0.5 rounded-md bg-primary/5 text-[10px] font-bold tracking-wider uppercase text-primary/70 border border-primary/10"
                                >
                  {lang.node.name}
                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    );
};

export default RepoList;