import { ChevronDown } from 'lucide-react';
import { useCallback } from 'react';

const VerticalSidebarItem = ({
  item,
  itemKey,
  isOpen,
  sidebarCollapsed,
  setVerticalOpenDropdown,
  IconComponent,
}) => {
  const handleMouseEnter = useCallback(() => {
    if (sidebarCollapsed && item.submenu) {
      setVerticalOpenDropdown(itemKey);
    }
  }, [sidebarCollapsed, item.submenu, itemKey, setVerticalOpenDropdown]);

  const handleMouseLeave = useCallback(() => {
    if (sidebarCollapsed) {
      setVerticalOpenDropdown(null);
    }
  }, [sidebarCollapsed, setVerticalOpenDropdown]);

  const handleClick = useCallback(
    (e) => {
      if (item.arrow && item.submenu && !sidebarCollapsed) {
        e.preventDefault();
        setVerticalOpenDropdown(isOpen ? null : itemKey);
      }
    },
    [
      item.arrow,
      item.submenu,
      sidebarCollapsed,
      isOpen,
      itemKey,
      setVerticalOpenDropdown,
    ]
  );

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a
        href="#"
        onClick={handleClick}
        className={`flex items-center px-4 py-3 transition-colors group relative ${
          item.active
            ? 'text-white bg-[#464f62]'
            : 'text-gray-400 hover:text-white hover:bg-[#464f62]/50'
        } ${sidebarCollapsed ? 'justify-center' : ''}`}
        title={sidebarCollapsed ? item.label : ''}
      >
        <IconComponent size={18} className={sidebarCollapsed ? '' : 'mr-3'} />

        {!sidebarCollapsed && (
          <>
            <span className="text-sm font-normal flex-1">{item.label}</span>

            {/* Badge */}
            {item.badge && (
              <span
                className={`${item.badge.color} text-white text-[10px] px-1.5 rounded-lg font-medium`}
              >
                {item.badge.text}
              </span>
            )}

            {/* Arrow */}
            {item.arrow && (
              <ChevronDown
                size={14}
                className={`ml-auto text-gray-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            )}
          </>
        )}

        {/* Tooltip for collapsed state - only show if no submenu */}
        {sidebarCollapsed && !item.submenu && (
          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-white text-gray-900 text-xs rounded shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200 whitespace-nowrap z-50 pointer-events-none">
            {item.label}
          </div>
        )}
      </a>

      {/* Submenu - for expanded sidebar */}
      {!sidebarCollapsed && item.submenu && isOpen && (
        <div className="bg-[#3a4a5c]">
          {item.submenu.map((subItem, subIdx) => (
            <a
              key={subIdx}
              href="#"
              className="block px-8 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#464f62]/30 transition-colors"
            >
              {subItem.label}
            </a>
          ))}
        </div>
      )}

      {/* Submenu dropdown - for collapsed sidebar */}
      {sidebarCollapsed && item.submenu && isOpen && (
        <div className="absolute left-full top-0 ml-0 bg-[#3a4a5c] min-w-[180px] shadow-lg z-50 py-2 rounded-r">
          <div className="px-3 py-2 border-b border-gray-600">
            <span className="text-white text-sm font-medium">{item.label}</span>
          </div>
          {item.submenu.map((subItem, subIdx) => (
            <a
              key={subIdx}
              href="#"
              className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#464f62]/30 transition-colors"
            >
              {subItem.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default VerticalSidebarItem;
