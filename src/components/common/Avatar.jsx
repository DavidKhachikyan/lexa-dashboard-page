/**
 * Avatar component for displaying user profile images
 * @param {Object} props - Component props
 * @param {string} props.src - Image source URL
 * @param {string} props.alt - Alternative text for the image
 * @param {string} [props.size='md'] - Size of the avatar (sm, md, lg, xl)
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {JSX.Element} Avatar component
 */
const Avatar = ({ src, alt, size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div
      className={`${sizes[size]} rounded-full overflow-hidden bg-gray-200 flex-shrink-0 ${className}`}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
};

export default Avatar;
