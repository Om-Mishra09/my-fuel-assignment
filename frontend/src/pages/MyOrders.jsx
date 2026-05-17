import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import Badge from '../components/Badge';
import { Package, MapPin, Calendar, Hash, Loader2 } from 'lucide-react';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/my-orders');
        setOrders(res.data.orders);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch orders');
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Order History</h1>
          <p className="text-text-muted mt-2">View and track your past and current fuel orders.</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex items-center space-x-2">
          <Package className="w-5 h-5 text-primary" />
          <span className="font-medium text-white">{orders.length} Orders</span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="bg-surface border border-white/5 rounded-2xl p-12 text-center shadow-lg">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No orders yet</h3>
          <p className="text-text-muted">You haven't placed any fuel orders. Go to the dashboard to place your first order!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-surface border border-white/5 hover:border-white/10 transition-colors rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl group"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center">
                    <span className="text-primary font-bold text-lg leading-none">{order.quantity}</span>
                    <span className="text-primary/70 text-[10px] uppercase font-bold mt-0.5">Liters</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                      <span>{order.fuelType}</span>
                    </h3>
                    <p className="text-xs text-text-muted font-mono mt-1">ID: {order.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                </div>
                <Badge status={order.status} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-text-muted mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Delivery Location</p>
                    <p className="text-sm text-white">{order.deliveryLocation}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-text-muted mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Preferred Time</p>
                    <p className="text-sm text-white">{formatDate(order.preferredDeliveryTime)}</p>
                  </div>
                </div>
              </div>

              {order.status === 'OUT_FOR_DELIVERY' && (
                <div className="mt-6 pt-4 border-t border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Live Tracking</span>
                    <span className="text-xs text-text-muted animate-pulse">Driver is approaching...</span>
                  </div>
                  <div className="w-full bg-surface border border-white/10 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-purple-500 h-2.5 rounded-full animate-[progress_3s_ease-in-out_infinite]" style={{ width: '75%' }}></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
