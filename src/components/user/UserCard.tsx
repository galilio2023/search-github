import { useRef } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { MapPin, Building2, Link as LinkIcon, Twitter, ExternalLink, ShieldCheck } from "lucide-react";
import gsap from "gsap";

type UserCardProps = {
  avatarUrl: string;
  name: string;
  login: string;
  bio: string;
  url: string;
  location: string;
  company: string;
  twitterUsername: string;
  websiteUrl: string;
};

const UserCard = ({
  avatarUrl, name, login, bio, url, location, company, twitterUsername, websiteUrl,
}: UserCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gsap.to(cardRef.current, {
      rotateY: x * 10,
      rotateX: -y * 10,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <div 
      className="perspective-2000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Card 
        ref={cardRef}
        className="w-full h-full neo-glass rounded-[2.5rem] overflow-hidden group/card transition-all duration-700 border-white/5"
      >
        <CardHeader className="relative flex flex-col items-center text-center pt-10 pb-6">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/20 blur-[80px] -z-10 animate-pulse" />
          
          <div className="relative group/avatar mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary rounded-[2rem] blur-xl opacity-20 group-hover/avatar:opacity-50 transition-opacity duration-700" />
            <img
              src={avatarUrl}
              alt={name}
              className="relative w-36 h-36 rounded-[2rem] object-cover border-4 border-white/10 shadow-2xl transition-all duration-700 group-hover/avatar:scale-105"
            />
            <div className="absolute -bottom-2 -right-2 p-2 bg-accent rounded-xl text-accent-foreground shadow-lg shadow-accent/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          
          <div className="space-y-2 px-4 w-full">
            <h2 className="text-3xl font-black tracking-tighter text-plasma leading-tight truncate" title={name || login}>
              {name || login}
            </h2>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
              <p className="text-accent font-black tracking-[0.2em] uppercase text-[8px]">
                @{login}
              </p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-8 px-8 pb-10">
          {bio && (
            <div className="relative">
              <p className="text-center text-xs text-muted-foreground leading-relaxed font-medium italic opacity-80 line-clamp-3">
                "{bio}"
              </p>
            </div>
          )}
          
          <div className="grid grid-cols-1 gap-4 py-6 border-y border-white/5">
            <InfoItem icon={<Building2 className="w-3.5 h-3.5" />} label={company} />
            <InfoItem icon={<MapPin className="w-3.5 h-3.5" />} label={location} />
            {websiteUrl && <InfoItem icon={<LinkIcon className="w-3.5 h-3.5" />} label={websiteUrl} href={websiteUrl} isAccent />}
            {twitterUsername && <InfoItem icon={<Twitter className="w-3.5 h-3.5" />} label={`@${twitterUsername}`} href={`https://twitter.com/${twitterUsername}`} />}
          </div>

          <Button asChild className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-black tracking-[0.1em] uppercase text-[9px] shadow-lg group/btn" size="lg">
            <a href={url} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2">
              Access Profile
              <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

const InfoItem = ({ icon, label, href, isAccent }: { icon: React.ReactNode, label: string, href?: string, isAccent?: boolean }) => {
  if (!label) return null;
  const content = (
    <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-all group/item min-w-0">
      <div className={`p-2 rounded-lg bg-secondary/50 group-hover/item:bg-primary/20 group-hover/item:text-primary transition-all border border-white/5 shrink-0 ${isAccent ? 'text-accent' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-black tracking-widest uppercase truncate">{label}</span>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer" className="block min-w-0">{content}</a> : content;
};

export default UserCard;
