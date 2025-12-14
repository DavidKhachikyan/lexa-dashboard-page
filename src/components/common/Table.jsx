/**
 * Table container component with responsive overflow handling
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Table content
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {JSX.Element} Table component
 */
const Table = ({ children, className = '' }) => {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full ${className}`}>{children}</table>
    </div>
  );
};

/**
 * Table row component with border styling
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Row content
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {JSX.Element} TableRow component
 */
const TableRow = ({ children, className = '' }) => {
  return (
    <tr
      className={`border-b border-gray-100 dark:border-gray-700 last:border-0 ${className}`}
    >
      {children}
    </tr>
  );
};

/**
 * Table cell component with consistent padding
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Cell content
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {JSX.Element} TableCell component
 */
const TableCell = ({ children, className = '' }) => {
  return <td className={`py-3 px-3 ${className}`}>{children}</td>;
};

Table.Row = TableRow;
Table.Cell = TableCell;

export default Table;
