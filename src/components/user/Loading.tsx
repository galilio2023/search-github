import { Loader2, ShieldCheck, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

const Loading = () => {
  const [step, setStep] = useState(0);
  const steps = [
    "Initializing Digital Void...",
    "Connecting to GitHub API...",
    "Decrypting User Data...",
    "Rendering 3D Environment...",
    "Finalizing Interface..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-40 text-center space-y-10 animate-in fade-in duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
        <div className="relative p-10 rounded-[3rem] bg-secondary/50 border border-white/10 shadow-2xl">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
        </div>
      </div>
      
      <div className="space-y-4 max-w-xs">
        <div className="flex items-center justify-center gap-2 text-primary">
          <Terminal className="w-4 h-4" />
          <span className="text-[10px] font-black tracking-[0.3em] uppercase">System Scan</span>
        </div>
        <h3 className="text-2xl font-black tracking-tight text-white transition-all duration-300">
          {steps[step]}
        </h3>
        <div className="w-full h-1 bg-secondary/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out" 
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-muted-foreground/40">
        <ShieldCheck className="w-4 h-4" />
        <span className="text-[9px] font-black tracking-widest uppercase">Secure Connection Established</span>
      </div>
    </div>
  );
};

export default Loading;
