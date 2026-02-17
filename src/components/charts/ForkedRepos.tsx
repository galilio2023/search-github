import { Repository } from "@/types";
import { calculateMostForkedRepos } from "@/utils";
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

const ForkedRepos = ({ repositories }: { repositories: Repository[] }) => {
  const mostForkedRepos = calculateMostForkedRepos(repositories);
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
            data={mostForkedRepos}
            margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="repo"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 900 }}
              tickFormatter={(value) => value.length > 10 ? `${value.slice(0, 8)}...` : value}
            />
            <YAxis 
              dataKey="count" 
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }}
            />
            <ChartTooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              content={<ChartTooltipContent className="neo-glass border-white/10 rounded-xl" />} 
            />
            <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={40}>
              {mostForkedRepos.map((_, index) => (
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

export default ForkedRepos;
