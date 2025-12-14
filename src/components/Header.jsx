import { Menu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useState, useEffect, useCallback, useMemo } from 'react';
import SettingsSidebar from './SettingsSidebar';
import NotificationDropdown from './NotificationDropdown';
import UserProfileDropdown from './UserProfileDropdown';
import HeaderActions from './HeaderActions';
import MobileNavigation from './MobileNavigation';

const Header = () => {
  const {
    isDark,
    layoutWidth,
    layoutOrientation,
    sidebarCollapsed,
    setSidebarCollapsed,
    topbarTheme,
  } = useTheme();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [settingsSidebarOpen, setSettingsSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const logoPath = useMemo(() => {
    return isDark ? '/assets/images/logo.png' : '/assets/images/logo-dark.png';
  }, [isDark]);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(!sidebarCollapsed);
  }, [sidebarCollapsed, setSidebarCollapsed]);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const toggleNotifications = useCallback(() => {
    setNotificationOpen((prev) => !prev);
  }, []);

  const toggleProfile = useCallback(() => {
    setProfileOpen((prev) => !prev);
  }, []);

  const openSettings = useCallback(() => {
    setSettingsSidebarOpen(true);
  }, []);

  const closeNotifications = useCallback(() => {
    setNotificationOpen(false);
  }, []);

  const closeProfile = useCallback(() => {
    setProfileOpen(false);
  }, []);

  const closeSettings = useCallback(() => {
    setSettingsSidebarOpen(false);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <>
      {/* Header */}
      <header
        className={`sticky top-0 z-50 ${
          topbarTheme === 'dark' ? 'bg-secondary' : 'dark:bg-primary'
        }`}
      >
        <div
          className={`h-[70px] px-3 lg:px-6 flex items-center justify-between ${
            layoutWidth === 'fluid' ? 'mx-[60px]' : ''
          }`}
        >
          {/* Left Section - Logo / Hamburger */}
          <div className="flex items-center">
            {layoutOrientation === 'vertical' ? (
              <button
                onClick={toggleSidebar}
                className="text-gray-400 dark:text-white hover:text-gray-300 transition-colors mr-4"
              >
                <Menu size={24} />
              </button>
            ) : (
              <div className={'flex flex-row-reverse items-center gap-12'}>
                <button
                  onClick={toggleMobileMenu}
                  className="lg:hidden text-gray-600 dark:text-white hover:text-gray-300 transition-colors mr-4"
                >
                  <Menu size={24} />
                </button>
                <div className="w-[72px] h-5 hidden lg:block">
                  <img src={logoPath} alt="logo" />
                </div>
                <div className="w-[22px] ml-6 hidden xs:flex lg:hidden">
                  <img src={'/assets/images/logo-sm.png'} alt="logo" />
                </div>
              </div>
            )}
          </div>

          {/* Right Section */}
          <HeaderActions
            isFullscreen={isFullscreen}
            toggleFullscreen={toggleFullscreen}
            toggleNotifications={toggleNotifications}
            toggleProfile={toggleProfile}
            openSettings={openSettings}
          />
        </div>
      </header>

      {/* Notification Dropdown */}
      <div className="relative">
        <NotificationDropdown
          isOpen={notificationOpen}
          onClose={closeNotifications}
        />
      </div>

      {/* User Profile Dropdown */}
      <div className="relative">
        <UserProfileDropdown isOpen={profileOpen} onClose={closeProfile} />
      </div>

      {/* Settings Sidebar */}
      <SettingsSidebar isOpen={settingsSidebarOpen} onClose={closeSettings} />

      {/* Mobile Navigation - Only for horizontal layout */}
      {layoutOrientation === 'horizontal' && (
        <MobileNavigation
          isOpen={mobileMenuOpen}
          openSubmenu={openSubmenu}
          setOpenSubmenu={setOpenSubmenu}
          onClose={closeMobileMenu}
        />
      )}
    </>
  );
};

export default Header;
