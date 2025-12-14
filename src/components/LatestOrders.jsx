import { latestOrders } from '../data/mockData';
import Card from './common/Card';
import Avatar from './common/Avatar';
import Button from './common/Button';
import StatusBadge from './common/StatusBadge';
import Table from './common/Table';

const LatestOrders = () => {
  return (
    <Card title="Latest Orders" className="p-6" titleClassName="mb-6">
      <Table>
        <tbody>
          {latestOrders.map((order, index) => (
            <Table.Row key={index}>
              <Table.Cell>
                <p className="text-gray-800 dark:text-gray-400 whitespace-nowrap">
                  {order.id}
                </p>
              </Table.Cell>

              <Table.Cell>
                <div className="flex items-center space-x-2">
                  <Avatar
                    src={`/assets/images/inbox/avatar_${index + 1}.jpg`}
                    alt={order.product}
                    size="md"
                  />
                  <span className="text-gray-800 dark:text-gray-400 whitespace-nowrap">
                    {order.product}
                  </span>
                </div>
              </Table.Cell>

              <Table.Cell>
                <StatusBadge
                  status={order.status}
                  statusColor={order.statusColor}
                  variant="pill"
                />
              </Table.Cell>

              <Table.Cell className="text-left">
                <p className="text-gray-800 dark:text-gray-400 mb-1">
                  {order.price}
                </p>
              </Table.Cell>

              <Table.Cell className="text-left">
                <p className="text-sm text-gray-800 dark:text-gray-400 mb-1">
                  {order.date}
                </p>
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

export default LatestOrders;
