import React from "react";
import { motion } from "framer-motion";
import { useOrder } from "../context/OrderContext";

const MenuItem = ({ item }) => {
  const { selectedItems, addItem, removeItem, updateQuantity, addMilk } =
    useOrder();

  // Check if this item is selected
  const selectedItem = selectedItems.find(
    (selected) => selected.item.id === item.id,
  );
  const isSelected = !!selectedItem;
  const quantity = selectedItem?.quantity || 0;
  const selectedMilk = selectedItem?.milk || null;

  // Handle toggling items or milk
  const handleToggle = (type, milkType) => {
    if (type === "item") {
      if (isSelected) removeItem(item.id);
      else addItem(item, 1);
    }
    if (type === "milk") {
      addMilk(item, milkType);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity > 0) updateQuantity(item.id, newQuantity);
    else removeItem(item.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`card cursor-pointer ${
        isSelected ? "ring-2 ring-cafe-brown" : ""
      }`}
      onClick={() => handleToggle("item")}
      style={{
        backgroundImage: "url('./img/cardback.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 object-cover rounded-lg"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/80?text=No+Image";
            }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-dmserif text-lg text-gray-800">
                {item.name}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleToggle("item")}
                onClick={(e) => e.stopPropagation()}
                className="w-5 h-5 text-cafe-brown rounded focus:ring-cafe-brown cursor-pointer"
              />
            </div>
          </div>

          {isSelected && (
            <>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 flex items-center gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                {item.milk && (
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1">
                      <input
                        type="radio"
                        checked={selectedMilk === "fullCream"}
                        onChange={() => handleToggle("milk", "fullCream")}
                      />
                      <span className="text-sm text-gray-600">
                        Full cream milk
                      </span>
                    </label>

                    <label className="flex items-center gap-1">
                      <input
                        type="radio"
                        checked={selectedMilk === "oat"}
                        onChange={() => handleToggle("milk", "oat")}
                      />
                      <span className="text-sm text-gray-600">Oat milk</span>
                    </label>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5 flex items-center gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="w-8 h-8 rounded-full bg-cafe-brown text-white font-bold"
                  >
                    -
                  </button>
                  <span className="font-semibold w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="w-8 h-8 rounded-full bg-cafe-brown text-white font-bold"
                  >
                    +
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MenuItem;
