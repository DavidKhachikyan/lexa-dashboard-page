/**
 * Container component specifically designed for chart components
 * @param {Object} props - Component props
 * @param {string} [props.title] - Chart title
 * @param {React.ReactNode} props.children - Chart content
 * @param {string} [props.className=''] - Additional CSS classes for container
 * @param {string} [props.headerClassName=''] - Additional CSS classes for title
 * @returns {JSX.Element} ChartContainer component
 */
const ChartContainer = ({
  title,
  children,
  className = '',
  headerClassName = '',
}) => {
  return (
    <div
      className={`bg-white dark:bg-dark-card rounded-md shadow-lg ${className}`}
    >
      {title && (
        <h3
          className={`text-base font-semibold text-gray-800 dark:text-gray-400 ${headerClassName}`}
        >
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};

export default ChartContainer;
