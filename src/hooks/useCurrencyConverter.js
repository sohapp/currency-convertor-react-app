import { useState } from "react";
import { getExchangeRate } from "../api/currencyApi";

export const useCurrencyConverter = () => {
  const [amount, setAmount] = useState("");
  const [converted, setConverted] = useState(null);
  const [loading, setLoading] = useState(false);

  const convert = async (base, target) => {
    if (!amount) return;
    setLoading(true);
    const data = await getExchangeRate(base, target);
    setConverted((data?.conversion_rate * amount).toFixed(2));
    setLoading(false);
  };

  return { amount, setAmount, converted, convert, loading };
};
