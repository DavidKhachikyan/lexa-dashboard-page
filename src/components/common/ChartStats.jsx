/**
 * Component for displaying chart statistics with value/label pairs
 * @param {Object} props - Component props
 * @param {Array<{value: string, label: string}>} props.stats - Array of stat objects with value and label
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {JSX.Element|null} ChartStats component or null if no stats
 */
const ChartStats = ({ stats, className = '' }) => {
  if (!stats || stats.length === 0) return null;

  return (
    <div className={`flex justify-around items-start ${className}`}>
      {stats.map((stat, index) => (
        <div key={index}>
          <p className="text-xl font-bold text-gray-800 dark:text-white mb-2">
            {stat.value}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ChartStats;
