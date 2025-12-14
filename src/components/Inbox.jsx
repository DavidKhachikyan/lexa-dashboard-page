import { inboxMessages } from '../data/mockData';
import Card from './common/Card';
import Avatar from './common/Avatar';

const Inbox = () => {
  return (
    <Card title="Inbox" className="p-5" titleClassName="mb-4">
      <div className="space-y-1">
        {inboxMessages.map((message) => (
          <div
            key={message.id}
            className="flex items-center py-[10px] border-b border-gray-200 dark:border-gray-700 dark:hover:bg-gray-800 cursor-pointer transition-colors"
          >
            <Avatar 
              src={message.avatar}
              alt={message.name}
              size="lg"
              className="mr-4 bg-gradient-to-br from-primary to-primary-dark"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="font-medium text-gray-800 dark:text-white text-base">
                  {message.name}
                </p>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {message.time}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                {message.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default Inbox;
