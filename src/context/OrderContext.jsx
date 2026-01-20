import React, { createContext, useContext, useState } from 'react';

const OrderContext = createContext();

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [orderId, setOrderId] = useState(null);
  const [orderStatus, setOrderStatus] = useState('pending');

  const addItem = (item, quantity = 1) => {
    setSelectedItems(prev => {
      const existing = prev.find(selected => selected.item.id === item.id);
      if (existing) {
        return prev.map(selected =>
          selected.item.id === item.id
            ? { ...selected, quantity: selected.quantity + quantity }
            : selected
        );
      }
      return [...prev, { item, quantity }];
    });
  };

  const removeItem = (itemId) => {
    setSelectedItems(prev => prev.filter(selected => selected.item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setSelectedItems(prev =>
      prev.map(selected =>
        selected.item.id === itemId
          ? { ...selected, quantity }
          : selected
      )
    );
  };

  const clearOrder = () => {
    setSelectedItems([]);
    setCustomerName('');
    setOrderId(null);
    setOrderStatus('pending');
  };

  const addMilk = (item, milkType) => {
  setSelectedItems(prev => {
    const existing = prev.find(selected => selected.item.id === item.id);

    if (existing) {
      // Update milk for existing item
      return prev.map(selected =>
        selected.item.id === item.id
          ? { ...selected, milk: milkType }
          : selected
      );
    } else {
      // If item isn’t in selectedItems yet, add it with milk
      return [...prev, { item, quantity: 1, milk: milkType }];
    }
  });
};

  const value = {
    selectedItems,
    customerName,
    orderId,
    orderStatus,
    addItem,
    removeItem,
    updateQuantity,
    clearOrder,
    setCustomerName,
    setOrderId,
    setOrderStatus,
    addMilk
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};
