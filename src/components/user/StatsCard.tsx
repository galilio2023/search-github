import { useRef } from "react";
import { Card } from "../ui/card";
import { formatLargeNumber } from "@/utils";
import gsap from "gsap";

type StatsCardProps = {
  title: string;
  count: number;
  icon: React.ReactNode;
};

const StatsCard = ({ count, title, icon }: StatsCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gsap.to(cardRef.current, {
      rotateY: x * 15,
      rotateX: -y * 15,
      scale: 1.02,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <div 
      className="perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Card 
        ref={cardRef}
        className="neo-glass border-white/5 rounded-[2rem] overflow-hidden group transition-all duration-500"
      >
        <div className="flex flex-row items-center p-6 gap-5">
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-primary/10 blur-lg rounded-full group-hover:bg-primary/30 transition-colors" />
            <div className="relative p-4 rounded-xl bg-secondary/50 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 border border-white/5">
              {icon}
            </div>
          </div>
          <div className="flex flex-col min-w-0">
            <p className="text-[9px] font-black tracking-[0.2em] uppercase text-muted-foreground/50 group-hover:text-accent transition-colors truncate">
              {title}
            </p>
            <h3 className="text-3xl font-black tracking-tighter text-plasma truncate">
              {formatLargeNumber(count)}
            </h3>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-10 group-hover:opacity-100 transition-opacity" />
      </Card>
    </div>
  );
};

export default StatsCard;
