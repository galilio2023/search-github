import { type Repository } from "@/types";
import { calculateMostStarredRepos } from "@/utils";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell, ResponsiveContainer } from "recharts";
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

const PopularRepos = ({ repositories }: { repositories: Repository[] }) => {
  const popularRepos = calculateMostStarredRepos(repositories);
  const chartConfig = {
    repo: {
      label: "Repository",
    },
  } satisfies ChartConfig;

  return (
    <div className="w-full h-full">
      <ChartContainer config={chartConfig} className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={popularRepos} 
            layout="vertical" 
            margin={{ left: 20, right: 20, top: 10, bottom: 10 }}
          >
            <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <YAxis
              dataKey="repo"
              type="category"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 900 }}
              width={120}
              tickFormatter={(value) => value.length > 15 ? `${value.slice(0, 12)}...` : value}
            />
            <XAxis dataKey="stars" type="number" hide />
            <ChartTooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
              content={<ChartTooltipContent className="neo-glass border-white/10 rounded-xl" />} 
            />
            <Bar dataKey="stars" radius={[0, 10, 10, 0]} barSize={24}>
              {popularRepos.map((_, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default PopularRepos;
