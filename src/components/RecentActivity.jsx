import { useTheme, colorGradients } from '../context/ThemeContext';
import { recentActivity } from '../data/mockData';
import Card from './common/Card';

const RecentActivity = () => {
  const { customColor } = useTheme();

  return (
    <Card title="Recent Activity Feed" className="p-5" titleClassName="mb-6">
      <div className="relative space-y-0">
        {recentActivity.map((activity, index) => (
          <div key={activity.id} className="flex space-x-3 relative">
            <div className="flex flex-col items-center">
              <div
                className={`p-1 rounded-full ${colorGradients[customColor]} flex items-center justify-center flex-shrink-0 z-10`}
              >
                <span className="w-2 h-[3px] bg-white"></span>
              </div>
              {index !== recentActivity.length - 1 && (
                <div className="w-0.5 flex-1 bg-gray-300 dark:bg-gray-600 absolute top-2 bottom-0 left-2"></div>
              )}
            </div>
            <div className="flex-1 pb-6">
              <div className="bg-[#f7f9fa] dark:bg-[#2f374a] rounded-br-lg rounded-tr-lg rounded-bl-lg p-3 relative before:content-[''] before:absolute before:left-[-8px] before:top-0 before:w-0 before:h-0 before:border-t-[8px] before:border-t-[#f7f9fa] dark:before:border-t-[#2f374a] before:border-l-[8px] before:border-l-transparent before:border-r-[0px] before:border-r-transparent">
                <p className="text-xs text-gray-400 dark:text-gray-400 mb-1">
                  {activity.date}
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-400">
                  {activity.action}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <button
          className={`mt-5 px-2 py-1 ${colorGradients[customColor]} text-white text-sm rounded-md hover:bg-primary-dark transition-colors`}
        >
          Load More
        </button>
      </div>
    </Card>
  );
};

export default RecentActivity;
