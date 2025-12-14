import { X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SettingsSidebar = ({ isOpen, onClose }) => {
  const {
    isDark,
    setIsDark,
    topbarTheme,
    setTopbarTheme,
    layoutWidth,
    setLayoutWidth,
    customColor,
    setCustomColor,
    layoutOrientation,
    setLayoutOrientation,
  } = useTheme();
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[60]"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white dark:bg-dark-card shadow-xl z-[70] transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-600">
          <h2 className="text-lg font-semibold text-black dark:text-white">
            Settings
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-white  bg-[#394259] rounded-full p-1 hover:text-white transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 overflow-y-auto h-[calc(100%-60px)]">
          {/* Select Custom Colors */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-400 mb-2">
              Select Custom Colors
            </h3>
            <div className="flex gap-1">
              <button
                onClick={() => setCustomColor('default')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  customColor === 'default'
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Default
              </button>
              <button
                onClick={() => setCustomColor('red')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  customColor === 'red'
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Red
              </button>
              <button
                onClick={() => setCustomColor('teal')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  customColor === 'teal'
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Teal
              </button>
            </div>
          </div>

          {/* Layouts */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Layouts</h3>
            <div className="flex gap-1">
              <button
                onClick={() => setLayoutOrientation('vertical')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  layoutOrientation === 'vertical'
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Vertical
              </button>
              <button
                onClick={() => setLayoutOrientation('horizontal')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  layoutOrientation === 'horizontal'
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Horizontal
              </button>
            </div>
          </div>

          {/* Mode */}
          <div className="mb-4 border-b border-gray-600 pb-4">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Mode</h3>
            <div className="flex gap-1">
              <button
                onClick={() => setIsDark(false)}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  !isDark
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setIsDark(true)}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  isDark
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Layout Width */}
          <div className="mb-4 border-b border-gray-600 pb-4">
            <h3 className="text-sm font-medium text-gray-400 mb-2">
              Layout Width
            </h3>
            <div className="flex gap-1">
              <button
                onClick={() => setLayoutWidth('fluid')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  layoutWidth === 'fluid'
                    ? 'bg-primary text-white '
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Fluid
              </button>
              <button
                onClick={() => setLayoutWidth('boxed')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  layoutWidth === 'boxed'
                    ? 'bg-primary text-white '
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Boxed
              </button>
            </div>
          </div>

          {/* Topbar Theme */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-400 mb-2">
              Topbar Theme
            </h3>
            <div className="flex gap-1">
              <button
                onClick={() => setTopbarTheme('light')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  topbarTheme === 'light'
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setTopbarTheme('dark')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  topbarTheme === 'dark'
                    ? 'bg-primary text-white'
                    : 'bg-[#dee2e6] text-gray-700 dark:text-gray-400'
                }`}
              >
                Dark
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsSidebar;
