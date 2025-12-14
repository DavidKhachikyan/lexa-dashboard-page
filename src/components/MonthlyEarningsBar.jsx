import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { monthlyEarningsBarData } from '../data/mockData';
import { useMediaQuery } from '../hooks/useMediaQuery';
import ChartContainer from './common/ChartContainer';
import ChartStats from './common/ChartStats';

const XL_BREAKPOINT = 1280; // Tailwind xl breakpoint

const MonthlyEarningsBar = () => {
  const isXl = useMediaQuery(XL_BREAKPOINT);

  const stats = [
    { value: '$ 2548', label: 'Marketplace' },
    { value: '$ 6985', label: 'Total Income' },
  ];

  return (
    <ChartContainer title="Monthly Earnings" headerClassName="p-5">
      <ChartStats
        stats={stats}
        className="xl:justify-between justify-around mb-11 pl-5 pr-5"
      />

      <div className="h-64 pr-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyEarningsBarData}>
            <CartesianGrid
              strokeDasharray="0"
              stroke="#ffffff"
              strokeWidth={1}
              opacity={0.8}
              horizontal={true}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              stroke="#9CA3AF"
              style={{ fontSize: '10px' }}
              angle={-45}
              textAnchor="end"
              height={60}
              interval={0}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              stroke="#9CA3AF"
              style={{ fontSize: '12px' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Bar
              dataKey="marketplace"
              fill="#60d1f6"
              stackId="stack"
              barSize={isXl ? 13 : 60}
            />
            <Bar
              dataKey="totalIncome"
              fill="#fff"
              stackId="stack"
              barSize={isXl ? 13 : 60}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
};

export default MonthlyEarningsBar;
