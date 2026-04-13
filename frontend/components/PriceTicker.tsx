"use client";

import { useEffect, useState } from "react";
import { connectWS } from "@/lib/websocket";

export default function PriceTicker() {
  const [price, setPrice] = useState(0);

  useEffect(() => {
    connectWS((data) => {
      if (data.symbol === "BTCUSDT") {
        setPrice(Number(data.price));
      }
    });
  }, []);

  return <h2>BTC Price: ${price}</h2>;
}