import React from "react";
import Select from "react-select";
import ReactCountryFlag from "react-country-flag";

const options = [
  { value: "USD", label: "USD - United States", countryCode: "US" },
  { value: "EUR", label: "EUR - Europe", countryCode: "EU" },
  { value: "PKR", label: "PKR - Pakistan", countryCode: "PK" },
  { value: "INR", label: "INR - India", countryCode: "IN" },
  { value: "GBP", label: "GBP - United Kingdom", countryCode: "GB" },
  { value: "JPY", label: "JPY - Japan", countryCode: "JP" },
];

export default function CurrencyDropdown({ value, onChange, label }) {
  const formatOptionLabel = ({ label, countryCode }) => (
    <div className="flex items-center gap-2">
      <ReactCountryFlag countryCode={countryCode} svg />
      <span>{label}</span>
    </div>
  );

  return (
    <div className="w-full">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <Select
        value={value}
        onChange={onChange}
        options={options}
        isSearchable
        formatOptionLabel={formatOptionLabel}
        className="text-sm"
      />
    </div>
  );
}
