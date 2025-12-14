import {
  Home,
  Mail,
  Layers,
  FileText,
  MoreHorizontal,
  BarChart3,
  FileStack,
  ChevronDown,
} from 'lucide-react';
import { navMenuItems } from '../data/mockData';

const MobileNavigation = ({ isOpen, openSubmenu, setOpenSubmenu, onClose }) => {
  const menuIcons = {
    Dashboard: Home,
    Email: Mail,
    'UI Elements': Layers,
    Forms: FileText,
    More: MoreHorizontal,
    Charts: BarChart3,
    Pages: FileStack,
  };

  const handleMenuItemClick = (e, hasSubmenu, index, isSubmenuOpen) => {
    if (hasSubmenu) {
      e.preventDefault();
      setOpenSubmenu(isSubmenuOpen ? null : index);
    } else {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="lg:hidden bg-secondary dark:border-t border-gray-700 fixed top-[70px] left-0 right-0 z-50">
      <nav className="bg-white dark:bg-[#3e4555] max-h-[550px] overflow-auto">
        {navMenuItems.map((item, index) => {
          const IconComponent = menuIcons[item.label];
          const hasSubmenu = item.hasDropdown && item.submenu;
          const isSubmenuOpen = openSubmenu === index;

          return (
            <div key={index}>
              <a
                href="#"
                className={`flex items-center justify-between px-6 py-3 transition-colors ${
                  item.label === 'Dashboard'
                    ? 'bg-white dark:bg-gray-700 text-primary'
                    : 'text-gray-400 hover:bg-white hover:dark:bg-gray-700 hover:text-primary'
                }`}
                onClick={(e) =>
                  handleMenuItemClick(e, hasSubmenu, index, isSubmenuOpen)
                }
              >
                <div className="flex items-center space-x-3">
                  <IconComponent size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                {hasSubmenu && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      isSubmenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </a>

              {/* Submenu */}
              {hasSubmenu && isSubmenuOpen && (
                <div className="bg-white dark:bg-[#35404f]">
                  {item.submenu.map((subItem, subIndex) => (
                    <a
                      key={subIndex}
                      href="#"
                      className="block px-12 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
                      onClick={onClose}
                    >
                      {subItem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default MobileNavigation;
