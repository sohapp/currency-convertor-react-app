import React from "react";
import { motion } from "framer-motion";
import CurrencyDropdown from "./CurrencyDropdown";

export default function ConverterCard({
  base,
  target,
  setBase,
  setTarget,
  amount,
  setAmount,
  onConvert,
  converted,
  loading,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md mx-auto"
    >
      <h1 className="text-2xl font-semibold text-center text-indigo-600 mb-6">
        🌎 Currency Converter
      </h1>

      <div className="space-y-4">
        <CurrencyDropdown label="Base Currency" value={base} onChange={setBase} />
        <CurrencyDropdown label="Target Currency" value={target} onChange={setTarget} />

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={onConvert}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-xl mt-4 hover:bg-indigo-700 transition-colors"
        >
          {loading ? "Converting..." : "Convert"}
        </motion.button>

        {converted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 text-center text-lg font-semibold text-gray-700"
          >
            Converted Amount:{" "}
            <span className="text-indigo-600">{converted}</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
