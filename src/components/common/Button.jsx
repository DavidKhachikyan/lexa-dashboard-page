/**
 * Reusable Button component with multiple variants and sizes
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Button content
 * @param {React.MouseEventHandler<HTMLButtonElement>} [props.onClick] - Click handler function
 * @param {string} [props.variant='primary'] - Button style variant (primary, secondary, outline)
 * @param {string} [props.size='md'] - Button size (sm, md, lg)
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {JSX.Element} Button component
 */
const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const variants = {
    primary: 'bg-gray-500 hover:bg-gray-600 text-white',
    secondary: 'bg-blue-500 hover:bg-blue-600 text-white',
    outline: 'border border-gray-300 hover:bg-gray-50 text-gray-700',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      onClick={onClick}
      className={`${variants[variant]} ${sizes[size]} rounded-[4px] transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
