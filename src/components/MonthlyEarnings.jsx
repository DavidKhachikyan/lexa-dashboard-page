import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  Sector,
  Label,
} from 'recharts';
import { monthlyEarningsData } from '../data/mockData';
import { useState } from 'react';
import ChartContainer from './common/ChartContainer';
import ChartStats from './common/ChartStats';

const COLORS = ['#7a6fbf', '#29bbe3', '#f0f1f5'];

const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } =
    props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 10}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

const MonthlyEarnings = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  const stats = [
    {
      value: `$${monthlyEarningsData.marketplace.toLocaleString()}`,
      label: 'Marketplace',
    },
    {
      value: `$${monthlyEarningsData.totalIncome.toLocaleString()}`,
      label: 'Total Income',
    },
  ];

  return (
    <ChartContainer
      title="Monthly Earnings"
      className="p-5"
      headerClassName="mb-6"
    >
      <ChartStats stats={stats} className="mb-6" />

      <div className="w-full h-72 [&_path]:cursor-pointer">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={monthlyEarningsData.salesData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              dataKey="value"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
            >
              {monthlyEarningsData.salesData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  opacity={
                    activeIndex === null || activeIndex === index ? 1 : 0.3
                  }
                  style={{ cursor: 'pointer' }}
                />
              ))}
              <Label
                value="In-Store Sales 30"
                position="center"
                className="text-lg font-semibold fill-gray-700 dark:fill-gray-400"
                style={{ fontSize: '14px', fontWeight: 600 }}
              />
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e0e0e0',
                borderRadius: '4px',
                padding: '8px 12px',
              }}
              labelStyle={{ color: '#333', fontWeight: '500' }}
              formatter={(value, name) => [`${value}%`, name]}
            />
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              iconType="rect"
              wrapperStyle={{ paddingTop: '20px' }}
              onMouseEnter={(e) => {
                const index = monthlyEarningsData.salesData.findIndex(
                  (item) => item.name === e.value
                );
                setActiveIndex(index);
              }}
              onMouseLeave={() => setActiveIndex(null)}
              formatter={(value, entry, index) => (
                <span
                  className="text-sm text-gray-600 dark:text-gray-400 cursor-pointer"
                  style={{
                    opacity:
                      activeIndex === null || activeIndex === index ? 1 : 0.3,
                  }}
                >
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
};

export default MonthlyEarnings;
