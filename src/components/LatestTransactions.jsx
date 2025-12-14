import { latestTransactions } from '../data/mockData';
import Card from './common/Card';
import Avatar from './common/Avatar';
import Button from './common/Button';
import StatusBadge from './common/StatusBadge';
import Table from './common/Table';

const LatestTransactions = () => {
  return (
    <Card title="Latest Transactions" className="p-6" titleClassName="mb-6">
      <Table>
        <tbody>
          {latestTransactions.map((transaction, index) => (
            <Table.Row key={transaction.id}>
              <Table.Cell>
                <div className="flex items-center space-x-2">
                  <Avatar
                    src={`/assets/images/inbox/avatar_${index + 1}.jpg`}
                    alt={transaction.name}
                    size="md"
                  />
                  <p className="text-gray-800 dark:text-gray-400 whitespace-nowrap">
                    {transaction.name}
                  </p>
                </div>
              </Table.Cell>

              <Table.Cell>
                <StatusBadge
                  status={transaction.status}
                  statusColor={transaction.statusColor}
                  variant="dot"
                />
              </Table.Cell>

              <Table.Cell className="text-left">
                <p className="text-gray-800 dark:text-gray-400 mb-1">
                  {transaction.amount}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Amount
                </p>
              </Table.Cell>

              <Table.Cell className="text-left">
                <p className="text-sm text-gray-800 dark:text-gray-400 mb-1">
                  {transaction.date}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
              </Table.Cell>

              <Table.Cell className="pl-4 text-left">
                <Button size="sm">Edit</Button>
              </Table.Cell>
            </Table.Row>
          ))}
        </tbody>
      </Table>
    </Card>
  );
};

export default LatestTransactions;
