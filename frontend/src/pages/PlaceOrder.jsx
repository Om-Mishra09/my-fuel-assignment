import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Fuel, MapPin, CalendarClock, Hash, Loader2, CheckCircle2 } from 'lucide-react';

const PlaceOrder = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fuelType: 'Petrol',
    quantity: '',
    deliveryLocation: '',
    preferredDeliveryTime: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      await api.post('/orders', {
        ...formData,
        quantity: Number(formData.quantity),
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/my-orders');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Order Placed Successfully!</h2>
        <p className="text-text-muted">Redirecting to your orders...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Place New Order</h1>
        <p className="text-text-muted mt-2">Fill in the details below to request a fuel delivery.</p>
      </div>

      <div className="bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 shadow-xl">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Fuel Type */}
            <div>
              <label className="block text-sm font-medium text-text-muted mb-2">Fuel Type</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Fuel className="h-5 w-5 text-text-muted" />
                </div>
                <select
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary text-white appearance-none outline-none transition-all"
                >
                  <option value="Petrol" className="bg-surface text-white">Petrol</option>
                  <option value="Diesel" className="bg-surface text-white">Diesel</option>
                  <option value="CNG" className="bg-surface text-white">CNG</option>
                </select>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-text-muted mb-2">Quantity (Liters/Kg)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Hash className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  type="number"
                  name="quantity"
                  required
                  min="1"
                  step="0.1"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary text-white placeholder-text-muted/50 outline-none transition-all"
                  placeholder="e.g. 50"
                />
              </div>
            </div>
          </div>

          {/* Delivery Location */}
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">Delivery Location</label>
            <div className="relative">
              <div className="absolute top-3.5 left-3 flex items-start pointer-events-none">
                <MapPin className="h-5 w-5 text-text-muted" />
              </div>
              <textarea
                name="deliveryLocation"
                required
                rows="3"
                value={formData.deliveryLocation}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary text-white placeholder-text-muted/50 outline-none transition-all resize-none"
                placeholder="Enter complete address..."
              />
            </div>
          </div>

          {/* Preferred Delivery Time */}
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">Preferred Delivery Time</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarClock className="h-5 w-5 text-text-muted" />
              </div>
              <input
                type="datetime-local"
                name="preferredDeliveryTime"
                required
                value={formData.preferredDeliveryTime}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary text-white outline-none transition-all"
                style={{ colorScheme: 'dark' }}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3.5 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center disabled:opacity-70"
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Confirm Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlaceOrder;
