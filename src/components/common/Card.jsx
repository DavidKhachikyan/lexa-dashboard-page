/**
 * Universal Card component with dark mode support
 * @param {Object} props - Component props
 * @param {string} [props.title] - Card title
 * @param {React.ReactNode} props.children - Card content
 * @param {string} [props.className=''] - Additional classes for card wrapper
 * @param {string} [props.headerClassName=''] - Additional classes for header wrapper
 * @param {string} [props.titleClassName=''] - Additional classes for title
 * @param {string} [props.contentClassName=''] - Additional classes for content wrapper
 * @returns {JSX.Element} Card component
 */
const Card = ({
  title,
  children,
  className = '',
  headerClassName = '',
  titleClassName = '',
  contentClassName = '',
}) => {
  return (
    <div
      className={`bg-white dark:bg-dark-card rounded-md shadow-lg ${className}`}
    >
      {title && (
        <div className={headerClassName}>
          <h3
            className={`text-base font-semibold text-gray-800 dark:text-gray-400 ${titleClassName}`}
          >
            {title}
          </h3>
        </div>
      )}
      <div className={contentClassName}>{children}</div>
    </div>
  );
};

export default Card;
