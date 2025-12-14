import { Package, Layers, Tag, ShoppingBag } from 'lucide-react';
import { useTheme, colorGradients } from '../context/ThemeContext';

const iconMap = {
  package: Package,
  layers: Layers,
  tag: Tag,
  'shopping-bag': ShoppingBag,
};

const StatCard = ({ title, value, change, changeType, icon }) => {
  const Icon = iconMap[icon];
  const { customColor } = useTheme();

  const changeColors = {
    positive: 'bg-cyan-500',
    negative: 'bg-red-500',
    neutral: 'bg-yellow-500',
  };

  return (
    <div
      className={`${colorGradients[customColor]} rounded-md bg-cover bg-left bg-no-repeat p-5 text-white shadow-lg hover:shadow-xl transition-shadow duration-300`}
      style={{ backgroundImage: "url('assets/images/cardBg.png')" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-semibold opacity-90 mb-1">{title}</p>
          <h3 className="text-3xl font-bold">{value}</h3>
        </div>
        <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
          {Icon && <Icon size={24} />}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span
          className={`${changeColors[changeType]} px-1  rounded text-xs font-semibold`}
        >
          {change}
        </span>
        <span className="text-sm opacity-90">From previous period</span>
      </div>
    </div>
  );
};

export default StatCard;
