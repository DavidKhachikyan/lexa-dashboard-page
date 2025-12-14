import { BarChart, Bar, ResponsiveContainer, Tooltip } from 'recharts';
import { yearlySalesData } from '../data/mockData';
import { colorTheme, useTheme } from '..//context/ThemeContext';
import ChartContainer from './common/ChartContainer';

const YearlySalesChart = () => {
  const { customColor } = useTheme();

  return (
    <ChartContainer
      title="Yearly Sales"
      className="p-6"
      headerClassName="mb-6 text-gray-500"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <p className="text-xl font-bold text-gray-800 dark:text-white mb-2">
            {yearlySalesData.value.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 xl:max-w-32">
            The languages only differ grammar
          </p>
          <a
            href="#"
            className={`text-sm ${colorTheme[customColor]}  inline-flex items-center`}
          >
            Learn more <span className="ml-1">»</span>
          </a>
        </div>

        <div className="h-20 md:w-[65%] xl:w-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yearlySalesData.chartData}>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(209, 214, 223, 0.95)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="value" fill="#6e65ac" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartContainer>
  );
};

export default YearlySalesChart;
