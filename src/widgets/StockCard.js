import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { useStocks } from "../context/StocksContext";

// Chart.js imports
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title
} from "chart.js";

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Title);

const StockCard = ({ ticker }) => {
  const {
    prices,
    subscribeToStock,
    unsubscribeFromStock,
    getUserSubscriptions,
    email
  } = useStocks();

  const [history, setHistory] = useState([]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Update subscription status whenever email or subscriptions change
  useEffect(() => {
    if (email) {
      const subs = getUserSubscriptions();
      setIsSubscribed(subs.includes(ticker));
    }
  }, [email, getUserSubscriptions, prices, ticker]);

  // Maintain last 20 price points for chart
  useEffect(() => {
    if (prices[ticker] !== undefined) {
      setHistory(prev => [...prev, prices[ticker]].slice(-20));
    }
  }, [prices, ticker]);

  // Chart.js data
  const data = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: `${ticker} Price`,
        data: history,
        borderWidth: 2,
        borderColor: "#4f46e5",
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { x: { display: false }, y: { beginAtZero: false } }
  };

  return (
    <div className="stock-card" style={{ padding: "16px", border: "1px solid #ccc", borderRadius: "8px", margin: "12px", width: "250px", textAlign: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
      <h3>{ticker}</h3>
      <p>Current Price: ${prices[ticker]}</p>

      <div style={{ height: "200px", marginBottom: "12px" }}>
        <Line data={data} options={options} />
      </div>

      {isSubscribed ? (
        <button
          onClick={() => unsubscribeFromStock(ticker)}
          style={{ padding: "8px 16px", backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Unsubscribe
        </button>
      ) : (
        <button
          onClick={() => subscribeToStock(ticker)}
          style={{ padding: "8px 16px", backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Subscribe
        </button>
      )}
    </div>
  );
};

export default StockCard;
