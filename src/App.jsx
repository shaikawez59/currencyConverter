import { useState } from "react";
import "./App.css";
import UseCurrencyInfo from "./hooks/UseCurrencyInfo";
import InputBox from "./components/InputBox";

function App() {
  const [amount, setAmount] = useState('');
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [resultText, setResultText] = useState("");

  const currencyInfo = UseCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setAmount(convertedAmount);
    setConvertedAmount(amount);
    setTo(from);
    setFrom(to);
    setResultText(""); // clear result when swapping
  };

  const convertAmount = () => {
    const converted = (amount * currencyInfo[to]).toFixed(2);
    setConvertedAmount(converted);

    // live result text
    setResultText(`${amount} ${from.toUpperCase()} = ${converted} ${to.toUpperCase()}`);
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    convertAmount();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 p-4">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-6">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-gray-800 tracking-wide">
          💱 Currency Converter
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* From Box */}
          <InputBox
            label="From"
            amount={amount}
            onAmountChange={(value) => setAmount(value)}
            onCurrencyChange={(value) => setFrom(value)}
            currencyOptions={options}
            selectCurrency={from}
          />

          {/* Swap button */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={swap}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 px-6 py-2 rounded-full shadow-md transition-transform transform hover:scale-105"
            >
              🔄 Swap
            </button>
          </div>

          {/* To Box */}
          <InputBox
            label="To"
            amount={convertedAmount}
            onCurrencyChange={(value) => setTo(value)}
            currencyOptions={options}
            selectCurrency={to}
            amountDisable
          />

          {/* Convert button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-transform transform hover:scale-105"
          >
            Convert
          </button>
        </form>

        {/* Conversion result */}
        {resultText && (
          <div className="mt-6 text-center text-lg font-semibold text-gray-700 bg-gray-100 p-3 rounded-xl shadow-inner">
            {resultText}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
