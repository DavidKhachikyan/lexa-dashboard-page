import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { emailSentData, emailSentChartConfig } from '../data/mockData';
import ChartContainer from './common/ChartContainer';
import ChartStats from './common/ChartStats';

const EmailSentChart = () => {
  const { statsData, gradients, areas } = emailSentChartConfig;

  return (
    <ChartContainer
      title="Email Sent"
      className="xl:col-start-2 xl:col-end-4 p-5"
      headerClassName="mb-6"
    >
      <ChartStats stats={statsData} className="space-x-6 mb-11" />

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={emailSentData}>
            <defs>
              {gradients.map((gradient) => (
                <linearGradient
                  key={gradient.id}
                  id={gradient.id}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={gradient.color}
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor={gradient.color}
                    stopOpacity={0.1}
                  />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid
              strokeDasharray="0"
              stroke="#ffffff"
              strokeWidth={1}
              opacity={0.8}
              horizontal={true}
              vertical={false}
            />
            <XAxis
              dataKey="year"
              stroke="#9CA3AF"
              style={{ fontSize: '12px' }}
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
            {areas.map((area) => (
              <Area
                key={area.dataKey}
                type="monotone"
                dataKey={area.dataKey}
                stroke="none"
                strokeWidth={0}
                fillOpacity={1}
                fill={area.fill}
                activeDot={{ r: 6 }}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
};

export default EmailSentChart;
