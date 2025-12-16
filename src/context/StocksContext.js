import React, { createContext, useContext, useEffect, useState, useRef } from "react";

const StocksContext = createContext();
export const useStocks = () => useContext(StocksContext);

// List of supported stocks
const SUPPORTED = ["GOOG", "TSLA", "AMZN", "META", "NVDA"];

// Initial random stock prices
function initialPrices() {
  const base = {};
  SUPPORTED.forEach(
    (t) => (base[t] = +(Math.random() * 2000 + 100).toFixed(2))
  );
  return base;
}

export function StocksProvider({ children }) {
  // Load existing prices OR generate new ones
  const [prices, setPrices] = useState(() => {
    const saved = localStorage.getItem("sb_prices_v1");
    return saved ? JSON.parse(saved) : initialPrices();
  });

  // Logged-in user email
  const [email, setEmail] = useState(localStorage.getItem("sb_user_email"));

  // Subscribers stored as: { email: [tickers] }
  const subscribers = useRef({});

  // Load subscription data on app start
  useEffect(() => {
    const raw = localStorage.getItem("sb_subscriptions_v1");
    if (raw) subscribers.current = JSON.parse(raw);
  }, []);

  // Save all subscribers
  function saveSubscribers() {
    localStorage.setItem(
      "sb_subscriptions_v1",
      JSON.stringify(subscribers.current)
    );
  }

  // Save updated prices
  function broadcastPrices(next) {
    localStorage.setItem("sb_prices_v1", JSON.stringify(next));
  }

  // Auto update stock prices every 1 second
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((t) => {
          const pct = (Math.random() * 4 - 2) / 100; // ±2%
          next[t] = +(next[t] * (1 + pct)).toFixed(2);
        });
        broadcastPrices(next);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Login
  function login(userEmail) {
    localStorage.setItem("sb_user_email", userEmail);
    setEmail(userEmail);

    // Ensure user exists in subscription list
    if (!subscribers.current[userEmail]) {
      subscribers.current[userEmail] = [];
      saveSubscribers();
    }
  }

  // Logout
  function logout() {
    localStorage.removeItem("sb_user_email");
    setEmail(null);
  }

  // Get current user's subscriptions
  function getUserSubscriptions() {
    if (!email) return [];
    return subscribers.current[email] || [];
  }

  // Subscribe user to a stock
  function subscribeToStock(ticker) {
    if (!email) return;

    const currentList = subscribers.current[email] || [];

    if (!currentList.includes(ticker)) {
      subscribers.current[email] = [...currentList, ticker];
      saveSubscribers();
    }
  }

  // Unsubscribe user from a stock
  function unsubscribeFromStock(ticker) {
    if (!email) return;

    subscribers.current[email] = subscribers.current[email].filter(
      (t) => t !== ticker
    );

    saveSubscribers();
  }

  return (
    <StocksContext.Provider
      value={{
        supported: SUPPORTED,
        prices,
        email,
        login,
        logout,
        getUserSubscriptions,
        subscribeToStock,
        unsubscribeFromStock,
      }}
    >
      {children}
    </StocksContext.Provider>
  );
}
