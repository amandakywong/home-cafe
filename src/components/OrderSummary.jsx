import React from "react";
import { motion } from "framer-motion";
import { useOrder } from "../context/OrderContext";

const OrderSummary = () => {
  const { selectedItems } = useOrder();
  console.log('here',selectedItems)
  const milkMap = {
    oat: 'Oat milk',
    fullCream: 'Full cream milk'
  }
  if (selectedItems.length === 0) {
    return (
      <div className="card">
        <p className="text-gray-500 text-center">No items selected</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-dmserif font-bold mb-4 text-gray-800">Order Summary</h2>
      <div className="space-y-3">
        {selectedItems.map(({ item, quantity, milk }) => (
          <>
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex justify-between items-center"
            >
              <div className="flex-1">
                <p className="font-medium">
                  {item.name} x {quantity}
                </p>
              </div>
            </motion.div>
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center border-b pb-2"
            >
              <div>
                <p className="font-small text-gray-500">{milkMap[milk]}</p>
              </div>
            </motion.div>
          </>
        ))}
      </div>
    </div>
  );
};

export default OrderSummary;
