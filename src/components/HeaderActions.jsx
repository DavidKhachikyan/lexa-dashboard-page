import { Bell, Settings, Maximize, Minimize } from 'lucide-react';
import SearchBar from './SearchBar';
import LanguageSelector from './LanguageSelector';

const HeaderActions = ({
  isFullscreen,
  toggleFullscreen,
  toggleNotifications,
  toggleProfile,
  openSettings,
}) => {
  return (
    <div className="flex items-center space-x-2 sm:space-x-5">
      {/* Search */}
      <SearchBar />

      {/* Language Selector */}
      <LanguageSelector />

      {/* Fullscreen */}
      <button
        onClick={toggleFullscreen}
        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        className="hidden lg:flex"
      >
        {isFullscreen ? <Minimize size={22} /> : <Maximize size={22} />}
      </button>

      {/* Notifications */}
      <button
        onClick={toggleNotifications}
        className="p-3 rounded-lg text-white relative"
      >
        <Bell size={22} className="text-black dark:text-white" />
        <span className="absolute -top-1 right-0.5 w-5 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs ">
          3
        </span>
      </button>

      {/* User Profile */}
      <div
        onClick={toggleProfile}
        className="flex items-center cursor-pointer rounded-lg px-2 py-1"
      >
        <div className="w-9 h-9">
          <img
            className="rounded-full"
            src="assets/images/avatar.jpg"
            alt="avatar"
          />
        </div>
      </div>

      {/* Settings */}
      <button
        onClick={openSettings}
        className="rounded-lg text-white p-2 transition-colors"
      >
        <Settings
          size={22}
          className="animate-spin [animation-duration:2s] text-gray-800 dark:text-white"
        />
      </button>
    </div>
  );
};

export default HeaderActions;
