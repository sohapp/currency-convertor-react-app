import axios from "axios";


const API_KEY = import.meta.env.VITE_EXCHANGE_RATE_API_KEY;

export const getExchangeRate = async (base, target) => {
  const response = await axios.get(
   `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${base}/${target}`
  );
  return response.data;
};

