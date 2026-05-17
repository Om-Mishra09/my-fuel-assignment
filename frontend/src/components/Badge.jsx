import React from 'react';
import { Clock, CheckCircle2, Truck, PackageCheck } from 'lucide-react';

const Badge = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'PENDING':
        return {
          color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
          icon: <Clock className="w-3.5 h-3.5 mr-1" />,
          label: 'Pending',
        };
      case 'ACCEPTED':
        return {
          color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
          icon: <CheckCircle2 className="w-3.5 h-3.5 mr-1" />,
          label: 'Accepted',
        };
      case 'OUT_FOR_DELIVERY':
        return {
          color: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
          icon: <Truck className="w-3.5 h-3.5 mr-1" />,
          label: 'Out for Delivery',
        };
      case 'DELIVERED':
        return {
          color: 'bg-secondary/10 text-secondary border-secondary/20',
          icon: <PackageCheck className="w-3.5 h-3.5 mr-1" />,
          label: 'Delivered',
        };
      default:
        return {
          color: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
          icon: null,
          label: status,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${config.color}`}
    >
      {config.icon}
      {config.label}
    </span>
  );
};

export default Badge;
