import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  className = "",
  amountDisable = false,
  currencyDisable = false,
  selectCurrency = "usd",
}) {
  const id = useId();
  return (
    <div className="flex flex-col space-y-2">
      <label
        htmlFor={id}
        className="text-gray-700 font-medium text-sm uppercase tracking-wide"
      >
        {label}
      </label>
      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          className={`flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none ${className}`}
          disabled={amountDisable}
          onChange={(evt) => {
            onAmountChange && onAmountChange(Number(evt.target.value));
          }}
        />
        <select
          id={id}
          value={selectCurrency}
          disabled={currencyDisable}
          onChange={(evt) => {
            onCurrencyChange && onCurrencyChange(evt.target.value);
          }}
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          {currencyOptions.map((currency) => (
            <option value={currency} key={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
