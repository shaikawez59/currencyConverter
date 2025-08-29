import React, { useState, useEffect } from "react";

function UseCurrencyInfo(currency) {
  const [data, setData] = useState({});
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
      );
      const data = await response.json();
      setData(data[currency]);
    };
    fetchData();
  }, [currency]);

  return data;
}

export default UseCurrencyInfo;
