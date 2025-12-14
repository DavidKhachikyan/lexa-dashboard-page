import {
  ChevronDown,
  Home,
  Mail,
  Layers,
  FileText,
  MoreHorizontal,
  BarChart3,
  FileStack,
  Calendar,
  MessageSquare,
  Trello,
  LayoutGrid,
  ClipboardList,
  LineChart,
  Table,
  Circle,
  MapPin,
  Lock,
  FileText as FilePage,
  Share2,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  navMenuItems,
  sidebarMenuItems,
  miniChartsData,
} from '../data/mockData';
import VerticalSidebarItem from './VerticalSidebarItem';
import HorizontalNavItem from './HorizontalNavItem';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [verticalOpenDropdown, setVerticalOpenDropdown] = useState(null);
  const { layoutWidth, layoutOrientation, sidebarCollapsed } = useTheme();

  const menuIcons = useMemo(
    () => ({
      Dashboard: Home,
      Email: Mail,
      'UI Elements': Layers,
      Forms: FileText,
      More: MoreHorizontal,
      Charts: BarChart3,
      Pages: FileStack,
    }),
    []
  );

  const sidebarIconMap = useMemo(
    () => ({
      Home,
      Calendar,
      Mail,
      MessageSquare,
      Trello,
      LayoutGrid,
      ClipboardList,
      LineChart,
      Table,
      Circle,
      MapPin,
      Lock,
      FilePage,
      Share2,
    }),
    []
  );

  // Vertical Layout (Sidebar)
  if (layoutOrientation === 'vertical') {
    return (
      <div
        className={`fixed left-0 top-0 bottom-0 bg-[#2b3a4a] border-r border-gray-700 z-40 transition-all duration-300 flex flex-col ${
          sidebarCollapsed ? 'w-[70px]' : 'w-64'
        }`}
      >
        {/* Logo Section - Fixed */}
        <div className="flex items-center justify-center px-4 py-5  flex-shrink-0">
          {!sidebarCollapsed ? (
            <div className="w-[72px] h-5">
              <img src="/assets/images/logo.png" alt="Lexa" />
            </div>
          ) : (
            <div className="w-7 h-7">
              <img
                src="/assets/images/logo-sm.png"
                alt="L"
                className="w-full h-full object-contain"
              />
            </div>
          )}
        </div>

        {/* Scrollable Navigation */}
        <nav className="py-2 overflow-y-auto sidebar-scroll flex-1">
          {sidebarMenuItems.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-2">
              {/* Section Header */}
              {!sidebarCollapsed && (
                <div className="px-6 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  {section.section}
                </div>
              )}

              {/* Menu Items */}
              {section.items.map((item, itemIndex) => {
                const IconComponent = sidebarIconMap[item.icon];
                const itemKey = `${sectionIndex}-${itemIndex}`;
                const isOpen = verticalOpenDropdown === itemKey;

                return (
                  <VerticalSidebarItem
                    key={itemIndex}
                    item={item}
                    itemKey={itemKey}
                    isOpen={isOpen}
                    sidebarCollapsed={sidebarCollapsed}
                    setVerticalOpenDropdown={setVerticalOpenDropdown}
                    IconComponent={IconComponent}
                  />
                );
              })}
            </div>
          ))}
        </nav>
      </div>
    );
  }

  // Horizontal Layout (Original)

  return (
    <div className="bg-secondary border-b border-gray-700 sticky top-[70px] z-40 md:mb-12">
      <div
        className={`px-4 lg:px-6 py-4 ${
          layoutWidth === 'fluid' ? 'lg:mx-[60px]' : ''
        }`}
      >
        <div className="flex items-center lg:items-start justify-between sm:h-[100px]">
          {/* Left - Title and Breadcrumb */}
          <div>
            <h1 className="text-2xl font-semibold text-white mb-1">
              Dashboard
            </h1>
            <div className="flex items-center text-sm text-gray-400">
              <span>Lexa</span>
              <ChevronDown
                size={14}
                className="mx-1 transform rotate-[-90deg]"
              />
              <span className="text-white">Dashboard</span>
            </div>
          </div>

          {/* Right - Mini Charts */}
          <div className=" space-x-8 hidden sm:flex">
            {miniChartsData.map((chart, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="flex items-end w-28 space-x-1 h-12 mb-2">
                  {chart.data.map((height, i) => (
                    <div
                      key={i}
                      className={`w-1.5 ${chart.color}`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-400">{chart.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav
        className={`hidden bg-white dark:bg-[#333b4f] lg:flex rounded-sm ${
          layoutWidth === 'fluid'
            ? 'lg:w-[calc(100%-167px)]'
            : 'lg:w-[calc(100%-47px)]'
        } absolute left-1/2 -translate-x-1/2 bottom-[-40px] items-center border-t border-gray-700`}
      >
        {navMenuItems.map((item, index) => {
          const IconComponent = menuIcons[item.label];
          return (
            <HorizontalNavItem
              key={index}
              item={item}
              index={index}
              activeDropdown={activeDropdown}
              activeSubmenu={activeSubmenu}
              setActiveDropdown={setActiveDropdown}
              setActiveSubmenu={setActiveSubmenu}
              IconComponent={IconComponent}
            />
          );
        })}
      </nav>
    </div>
  );
};

export default Navbar;
