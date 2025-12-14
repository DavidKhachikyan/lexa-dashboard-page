/**
 * Status badge component with pill and dot variants
 * @param {Object} props - Component props
 * @param {string} props.status - Status text to display
 * @param {string} props.statusColor - Color key (green, yellow, red, cyan, blue)
 * @param {string} [props.variant='pill'] - Display variant ('pill' or 'dot')
 * @returns {JSX.Element} StatusBadge component
 */
const StatusBadge = ({
  status,
  statusColor,
  variant = 'pill', // 'pill' or 'dot'
}) => {
  const colorMap = {
    green: {
      pill: 'bg-green-100 text-green-700',
      dot: 'bg-green-500',
    },
    yellow: {
      pill: 'bg-yellow-100 text-yellow-700',
      dot: 'bg-yellow-500',
    },
    red: {
      pill: 'bg-red-100 text-red-700',
      dot: 'bg-red-500',
    },
    cyan: {
      pill: 'bg-cyan-100 text-cyan-700',
      dot: 'bg-cyan-500',
    },
    blue: {
      pill: 'bg-blue-100 text-blue-700',
      dot: 'bg-blue-500',
    },
  };

  if (variant === 'dot') {
    return (
      <div className="flex items-center space-x-1">
        <span
          className={`w-3 h-3 rounded-full ${
            colorMap[statusColor]?.dot || 'bg-gray-500'
          }`}
        ></span>
        <span className="text-sm whitespace-nowrap text-gray-400">
          {status}
        </span>
      </div>
    );
  }

  return (
    <span
      className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
        colorMap[statusColor]?.pill || 'bg-gray-100 text-gray-700'
      }`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
