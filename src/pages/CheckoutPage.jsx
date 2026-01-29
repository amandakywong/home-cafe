import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useOrder } from '../context/OrderContext';
import OrderSummary from '../components/OrderSummary';
import NameInput from '../components/NameInput';
import LoadingSpinner from '../components/LoadingSpinner';
import { submitOrder } from '../services/orderService';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { selectedItems, customerName, setOrderId, clearOrder } = useOrder();
  const [nameError, setNameError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleNameBlur = () => {
    if (!customerName.trim()) {
      setNameError('Name is required');
    } else {
      setNameError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!customerName.trim()) {
      setNameError('Name is required');
      return;
    }

    if (selectedItems.length === 0) {
      setSubmitError('Please select at least one item');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      // Prepare order data
      const orderData = {
        customerName: customerName.trim(),
        items: selectedItems.map(({ item, quantity, milk }) => ({
          id: item.id,
          name: item.name, milk,
          quantity: quantity,
        })),
        timestamp: new Date().toISOString(),
      };

      const result = await submitOrder(orderData);
      
      if (result.success) {
        setOrderId(result.orderId);
        navigate(`/order-status/${result.orderId}`);
      } else {
        setSubmitError('Failed to submit order. Please try again.');
      }
    } catch (error) {
      console.error('Order submission error:', error);
      setSubmitError(error.message || 'Failed to submit order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 bg-rabbit h-98 w-full bg-cover bg-center overflow-hidden">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-dmserif text-cafe-brown mb-2">Send to kitchen!</h1>
          <p className="text-white font-dmserif">But first who are you...</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <OrderSummary />

          <NameInput error={nameError} onBlur={handleNameBlur} />

          {submitError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg"
            >
              {submitError}
            </motion.div>
          )}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="btn-secondary flex-1"
              disabled={isSubmitting}
            >
              Back to Menu
            </button>
            <motion.button
              type="submit"
              disabled={isSubmitting || !customerName.trim() || selectedItems.length === 0}
              className="btn-primary flex-1"
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <LoadingSpinner size="sm" />
                  Sending...
                </span>
              ) : (
                'SEND'
              )}
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
