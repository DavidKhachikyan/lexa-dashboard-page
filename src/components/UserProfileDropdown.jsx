import { User, Wallet, Settings, Lock, LogOut } from 'lucide-react';
import { profileMenuItems } from '../data/mockData';
import { useCallback, useMemo } from 'react';

const UserProfileDropdown = ({ isOpen, onClose }) => {
  const iconMap = useMemo(
    () => ({
      User,
      Wallet,
      Settings,
      Lock,
      LogOut,
    }),
    []
  );

  const handleMenuItemClick = useCallback(
    (e) => {
      e.preventDefault();
      onClose();
    },
    [onClose]
  );

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-[60]" onClick={onClose} />

      {/* Profile Dropdown */}
      <div className="fixed right-4 top-[70px] w-[90%] sm:w-52 bg-[#2a3242] dark:bg-[#2a3242] shadow-2xl z-[70] rounded-b-lg">
        {/* Menu Items */}
        <div className="py-2">
          {profileMenuItems.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <a
                key={index}
                href="#"
                className={`flex items-center justify-between px-4 py-2.5 hover:bg-gray-700/50 transition-colors ${
                  item.label === 'Logout'
                    ? 'border-t border-gray-700 mt-1 pt-3'
                    : ''
                }`}
                onClick={handleMenuItemClick}
              >
                <div className="flex items-center space-x-3">
                  <IconComponent size={16} className={item.color} />
                  <span className={`text-sm ${item.color}`}>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                    11
                  </span>
                )}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default UserProfileDropdown;
