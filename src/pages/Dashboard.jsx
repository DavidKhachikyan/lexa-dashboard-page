import StatCard from '../components/StatCard';
import MonthlyEarnings from '../components/MonthlyEarnings';
import EmailSentChart from '../components/EmailSentChart';
import MonthlyEarningsBar from '../components/MonthlyEarningsBar';
import LatestTransactions from '../components/LatestTransactions';
import LatestOrders from '../components/LatestOrders';
import Inbox from '../components/Inbox';
import RecentActivity from '../components/RecentActivity';
import YearlySales from '../components/YearlySales';
import YearlySalesChart from '../components/YearlySalesChart';
import { statsData } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const { layoutWidth } = useTheme();

  return (
    <div
      className={`p-4 lg:p-6 space-y-6 ${
        layoutWidth === 'fluid' && 'lg:mx-[60px]'
      }`}
    >
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 ">
        {statsData.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <MonthlyEarnings />
        <EmailSentChart />
        <MonthlyEarningsBar />
      </div>

      {/* Charts Row 2 - Four columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <Inbox />
        <RecentActivity />
        <div className="grid grid-cols-1 gap-6 lg:col-span-2 xl:col-span-1">
          <YearlySales />
          <YearlySalesChart />
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <LatestTransactions />
        <LatestOrders />
      </div>
    </div>
  );
};

export default Dashboard;
