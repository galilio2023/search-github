import { type Repository } from "@/types";
import { calculatePopularLanguages } from "@/utils";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const COLORS = [
  "hsl(280, 100%, 60%)", // Plasma Purple
  "hsl(160, 100%, 50%)", // Toxic Mint
  "hsl(190, 100%, 50%)", // Electric Cyan
  "hsl(330, 100%, 60%)", // Hot Pink
  "hsl(45, 100%, 50%)",  // Radioactive Gold
];

const UsedLanguages = ({ repositories }: { repositories: Repository[] }) => {
  const popularLanguages = calculatePopularLanguages(repositories);

  const chartConfig = {
    language: {
      label: "Language",
    },
  } satisfies ChartConfig;

  return (
    <div className="w-full h-full flex flex-col items-center">
      <ChartContainer config={chartConfig} className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={popularLanguages}
              dataKey="count"
              nameKey="language"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={8}
              stroke="none"
              label={({ language }) => language}
            >
              {popularLanguages.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                />
              ))}
            </Pie>
            <ChartTooltip 
              content={<ChartTooltipContent className="neo-glass border-white/10 rounded-xl" />} 
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
      
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {popularLanguages.map((lang, index) => (
          <div key={lang.language} className="flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]" 
              style={{ backgroundColor: COLORS[index % COLORS.length], color: COLORS[index % COLORS.length] }} 
            />
            <span className="text-[10px] font-black tracking-widest uppercase text-muted-foreground">
              {lang.language}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsedLanguages;
