import React from 'react';
import { useOrder } from '../context/OrderContext';

const NameInput = ({ error, onBlur }) => {
  const { customerName, setCustomerName } = useOrder();

  return (
    <div className="card">
      <label htmlFor="customerName" className="block text-sm font-semibold text-gray-700 mb-2">
        Your Name <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        id="customerName"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        onBlur={onBlur}
        placeholder="Enter your name"
        className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cafe-brown transition-all ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export default NameInput;
