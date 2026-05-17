import React, { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { Search, Filter, Loader2 } from 'lucide-react';

const OrderTable = ({ orders, setOrders, isLoading }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [updatingId, setUpdatingId] = useState(null);

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await api.patch(`/admin/orders/${orderId}/status`, { status: newStatus });
      toast.success('Order status updated!');
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  // Filter logic
  const filteredOrders = orders.filter((order) => {
    const matchesSearch = 
      order.user?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.deliveryLocation.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="p-4 sm:p-6 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/[0.02]">
        
        {/* Search */}
        <div className="relative w-full sm:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-text-muted" />
          </div>
          <input
            type="text"
            placeholder="Search by customer or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-white/10 rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary text-white text-sm outline-none transition-all"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="h-5 w-5 text-text-muted hidden sm:block" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-48 px-4 py-2 bg-surface border border-white/10 rounded-lg focus:ring-2 focus:ring-primary/50 text-white text-sm outline-none cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
            <option value="DELIVERED">Delivered</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] border-b border-white/5 text-xs uppercase tracking-wider text-text-muted">
              <th className="px-6 py-4 font-medium">Order ID</th>
              <th className="px-6 py-4 font-medium">Customer</th>
              <th className="px-6 py-4 font-medium">Details</th>
              <th className="px-6 py-4 font-medium">Location & Time</th>
              <th className="px-6 py-4 font-medium">Status Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-text-muted">
                  No orders found matching your filters.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-text-muted whitespace-nowrap">
                    {order.id.slice(0, 8).toUpperCase()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-white">{order.user?.name}</div>
                    <div className="text-xs text-text-muted">{order.user?.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-white">{order.fuelType}</div>
                    <div className="text-xs text-text-muted">{order.quantity} L</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-white max-w-[200px] truncate" title={order.deliveryLocation}>
                      {order.deliveryLocation}
                    </div>
                    <div className="text-xs text-text-muted mt-0.5">
                      {formatDate(order.preferredDeliveryTime)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border outline-none cursor-pointer transition-colors ${
                          updatingId === order.id ? 'opacity-50' : ''
                        } ${
                          order.status === 'PENDING' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                          order.status === 'ACCEPTED' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                          order.status === 'OUT_FOR_DELIVERY' ? 'bg-purple-500/10 text-purple-500 border-purple-500/20' :
                          'bg-green-500/10 text-green-500 border-green-500/20'
                        }`}
                      >
                        <option value="PENDING" className="bg-surface text-white">Pending</option>
                        <option value="ACCEPTED" className="bg-surface text-white">Accepted</option>
                        <option value="OUT_FOR_DELIVERY" className="bg-surface text-white">Out for Delivery</option>
                        <option value="DELIVERED" className="bg-surface text-white">Delivered</option>
                      </select>
                      {updatingId === order.id && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
