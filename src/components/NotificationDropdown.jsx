import { Package, Mail, Truck, Eye } from 'lucide-react';
import { notifications } from '../data/mockData';

const NotificationDropdown = ({ isOpen, onClose }) => {
  const iconMap = {
    Package,
    Mail,
    Truck,
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-[60]" onClick={onClose} />

      {/* Notification Panel */}
      <div className="fixed right-2 sm:right-40 top-[70px] w-[90%] sm:w-80 bg-[#2a3242] dark:bg-[#2a3242] shadow-2xl z-[70] rounded-b-lg">
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-700">
          <h3 className="text-white font-semibold">Notifications (258)</h3>
        </div>

        {/* Notifications List */}
        <div className="max-h-96 overflow-y-auto">
          {notifications.map((notification) => {
            const IconComponent = iconMap[notification.icon];
            return (
              <div
                key={notification.id}
                className="px-4 py-3 hover:bg-gray-700/50 transition-colors border-b border-gray-700/50"
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`${notification.borderColor} border-2 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-transparent`}
                  >
                    <IconComponent size={18} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white text-sm font-medium mb-1">
                      {notification.title}
                    </h4>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      {notification.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-700">
          <button className="text-primary text-sm hover:text-primary-dark transition-colors flex items-center justify-center w-full">
            <Eye size={16} className="mr-2" />
            View all
          </button>
        </div>
      </div>
    </>
  );
};

export default NotificationDropdown;
