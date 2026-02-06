import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useOrder } from "../context/OrderContext";
import MenuGrid from "../components/MenuGrid";
import { menuItems } from "../data/menuItems";

const MenuPage = () => {
  const navigate = useNavigate();
  const { selectedItems } = useOrder();

  const [showMilkError, setShowMilkError] = useState(false);

  const hasItems = selectedItems.length > 0;

  const missingMilk = selectedItems.some(
    (item) => item.item.milk && !item.milk,
  );

  useEffect(() => {
    if (!missingMilk) {
      setShowMilkError(false);
    }
  }, [missingMilk]);

  const onClickCheckout = () => {
    if (missingMilk) {
      setShowMilkError(true);
      return;
    }

    if (!hasItems) return;

    navigate("/checkout");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 bg-rabbit h-98 w-full bg-cover bg-center overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <MenuGrid items={menuItems} />

        {showMilkError && (
          <div className="pt4 pl-4">
            <p className="text-red-500 pt-8 text-xl ">
              Please select a milk option 🙂
            </p>
          </div>
        )}

        <motion.div className="mt-8 flex justify-center gap-4">
          <button onClick={() => navigate("/")} className="btn-secondary">
            Back
          </button>

          <motion.button
            whileHover={{ scale: hasItems ? 1.05 : 1 }}
            whileTap={{ scale: hasItems ? 0.95 : 1 }}
            onClick={onClickCheckout}
            disabled={!hasItems}
            className="btn-primary"
          >
            CHECKOUT (
            {selectedItems.reduce((sum, item) => sum + item.quantity, 0)})
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default MenuPage;
