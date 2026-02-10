import { type Repository } from "@/types";
import { calculateMostStarredRepos } from "@/utils";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088FE"];

const PopularRepos = ({ repositories }: { repositories: Repository[] }) => {
  const popularRepos = calculateMostStarredRepos(repositories);
  const chartConfig = {
    repo: {
      label: "Repository",
    },
  } satisfies ChartConfig;

  return (
    <div>
      <h2 className="text-2xl font-semibold text-center mb-4">Popular Repos</h2>
      <ChartContainer config={chartConfig} className="h-[350px] w-full">
        <BarChart accessibilityLayer data={popularRepos} layout="vertical" margin={{ left: 0 }}>
          <CartesianGrid horizontal={false} />
          <YAxis
            dataKey="repo"
            type="category"
            tickLine={false}
            tickMargin={10}
            width={100}
            tickFormatter={(value) => value.length > 10 ? `${value.slice(0, 10)}...` : value}
          />
          <XAxis dataKey="stars" type="number" hide />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
          <Bar dataKey="stars" radius={4} barSize={32}>
            {popularRepos.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  );
};

export default PopularRepos;
