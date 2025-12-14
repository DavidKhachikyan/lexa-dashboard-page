import { ChevronRight } from 'lucide-react';
import { useCallback } from 'react';

const HorizontalNavItem = ({
  item,
  index,
  activeDropdown,
  activeSubmenu,
  setActiveDropdown,
  setActiveSubmenu,
  IconComponent,
}) => {
  const handleMouseEnter = useCallback(() => {
    setActiveDropdown(index);
  }, [index, setActiveDropdown]);

  const handleMouseLeave = useCallback(() => {
    setActiveDropdown(null);
    setActiveSubmenu(null);
  }, [setActiveDropdown, setActiveSubmenu]);

  const handleSubmenuEnter = useCallback(
    (subIndex, hasSubmenu) => {
      if (hasSubmenu) {
        setActiveSubmenu(subIndex);
      }
    },
    [setActiveSubmenu]
  );

  const handleSubmenuLeave = useCallback(
    (hasSubmenu) => {
      if (hasSubmenu) {
        setActiveSubmenu(null);
      }
    },
    [setActiveSubmenu]
  );

  return (
    <div
      className="relative group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a
        href="#"
        className={`flex flex-col items-center justify-center px-6 py-4 transition-colors relative ${
          item.label === 'Dashboard'
            ? 'text-primary'
            : 'text-gray-400 group-hover:text-primary'
        }`}
      >
        <IconComponent size={17} className="mb-2" />
        <span className="text-sm font-medium">{item.label}</span>
      </a>

      {/* Dropdown Menu */}
      {item.hasDropdown && activeDropdown === index && (
        <div
          className={`absolute rounded-sm top-full left-0 mt-0 bg-secondary shadow-lg z-50 py-3 px-2 opacity-0 translate-y-4 animate-slideDown duration-500 ${
            item.submenu.length > 6
              ? 'grid grid-cols-3 gap-x-4 min-w-[600px]'
              : 'min-w-[200px]'
          }`}
          style={{
            animation: 'slideDown 0.2s ease-out forwards',
          }}
        >
          {item.submenu.map((subItem, subIndex) => (
            <div
              key={subIndex}
              className="relative"
              onMouseEnter={() =>
                handleSubmenuEnter(subIndex, subItem.hasSubmenu)
              }
              onMouseLeave={() => handleSubmenuLeave(subItem.hasSubmenu)}
            >
              <a
                href="#"
                className="px-4 py-2 text-sm text-gray-400 hover:text-primary transition-colors flex items-center justify-between"
              >
                <span>{subItem.label}</span>
                {subItem.hasSubmenu && (
                  <ChevronRight size={16} className="ml-2" />
                )}
              </a>

              {/* Nested Submenu */}
              {subItem.hasSubmenu && activeSubmenu === subIndex && (
                <div
                  className="absolute left-full top-0 ml-0 bg-[#3e4555] min-w-[180px] shadow-lg z-50 py-2 opacity-0 -translate-x-2"
                  style={{
                    animation: 'slideRight 0.2s ease-out forwards',
                  }}
                >
                  {subItem.items.map((nestedItem, nestedIndex) => (
                    <a
                      key={nestedIndex}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-primary transition-colors"
                    >
                      {nestedItem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HorizontalNavItem;
