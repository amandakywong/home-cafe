import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useOrder } from "../context/OrderContext";
import StatusIndicator from "../components/StatusIndicator";
import LoadingSpinner from "../components/LoadingSpinner";
import { checkOrderStatus } from "../services/statusService";

const OrderStatusPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { customerName, orderStatus, setOrderStatus, clearOrder } = useOrder();
  const [currentStatus, setCurrentStatus] = useState("in-progress");
  const [isLoading, setIsLoading] = useState(true);
  const [displayName, setDisplayName] = useState(customerName);

  useEffect(() => {
    // Set display name from context or fetch from API
    if (customerName) {
      setDisplayName(customerName);
    }

    // Poll for order status
    const pollStatus = async () => {
      try {
        const result = await checkOrderStatus(orderId);
        if (result.status) {
          setCurrentStatus(result.status);
          setOrderStatus(result.status);
          if (result.customerName) {
            setDisplayName(result.customerName);
          }
        }
        setIsLoading(false);
      } catch (error) {
        console.error("Error checking status:", error);
        setIsLoading(false);
      }
    };

    // Initial check
    pollStatus();

    // Poll every 5 seconds if order is not done
    const interval = setInterval(() => {
      pollStatus();
    }, 5000);

    return () => clearInterval(interval);
  }, [orderId, customerName, setOrderStatus]);

  // Stop polling when order is done
  useEffect(() => {
    if (currentStatus === "done") {
      // Status is done, no need to keep polling
    }
  }, [currentStatus]);

  const handleNewOrder = () => {
    clearOrder();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-rabbit w-full bg-cover bg-center overflow-hidden py-8 px-4">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-dmserif font-bold text-cafe-brown mb-2">
            Order Status
          </h1>
          {orderId && <p className="text-orange-100">Order ID: {orderId}</p>}
          {displayName && (
            <p className="text-orange-100">Customer: {displayName}</p>
          )}
        </motion.div>

        <div className="card opacity-95 bg-stone-100 ">
          {isLoading ? (
            <div className="flex justify-center items-center">
              <LoadingSpinner size="md" />
            </div>
          ) : (
            <StatusIndicator status={currentStatus} />
          )}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-center"
          >
            <button onClick={handleNewOrder} className="btn-primary">
              Place New Order
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OrderStatusPage;
