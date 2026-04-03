import React from 'react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-10"
    >
      <h1 className="text-4xl font-bold">Home Page</h1>
    </motion.div>
  );
}
