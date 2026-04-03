import React from 'react';
import { motion } from 'motion/react';

export default function Login() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-10 max-w-md mx-auto mt-20 bg-surface-container-low rounded-xl editorial-shadow"
    >
      <h1 className="text-3xl font-bold mb-6">Login</h1>
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="w-full p-3 bg-surface-container-highest rounded-lg" />
        <input type="password" placeholder="Password" className="w-full p-3 bg-surface-container-highest rounded-lg" />
        <button className="w-full py-3 bg-primary text-white rounded-full font-bold">Sign In</button>
      </form>
    </motion.div>
  );
}
