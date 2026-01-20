import React from 'react';
import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

const StatusIndicator = ({ status }) => {
  const isDone = status === 'done';
  const isInProgress = status === 'in-progress' || status === 'pending';

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="mb-4"
      >
        {isDone ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center"
          >
            <motion.svg
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <motion.path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </motion.svg>
          </motion.div>
        ) : (
          <div className="w-24 h-24 rounded-full bg-cafe-brown flex items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        )}
      </motion.div>
      
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`text-2xl font-bold mb-2 ${
          isDone ? 'text-green-600' : 'text-cafe-brown'
        }`}
      >
        {isDone ? 'Order Complete!' : 'Order In Progress'}
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-600"
      >
        {isDone
          ? 'Your order is ready!'
          : 'We\'re preparing your order...'}
      </motion.p>
    </div>
  );
};

export default StatusIndicator;
