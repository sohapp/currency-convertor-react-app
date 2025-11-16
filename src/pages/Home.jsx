import React, { useState } from "react";
import ConverterCard from "../components/ConverterCard";
import { useCurrencyConverter } from "../hooks/useCurrencyConverter";

export default function Home() {
  const [base, setBase] = useState(null);
  const [target, setTarget] = useState(null);
  const { amount, setAmount, converted, convert, loading } = useCurrencyConverter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex items-center justify-center">
      <ConverterCard
        base={base}
        target={target}
        setBase={setBase}
        setTarget={setTarget}
        amount={amount}
        setAmount={setAmount}
        converted={converted}
        loading={loading}
        onConvert={() => convert(base?.value, target?.value)}
      />
    </div>
  );
}
