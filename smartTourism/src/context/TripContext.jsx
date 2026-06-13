/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

const TripContext = createContext();

function load(key, fallback) {
  try {
    const val = JSON.parse(localStorage.getItem(key));
    return val !== null && val !== undefined ? val : fallback;
  } catch { return fallback; }
}

function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

export function TripProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => load('st_wishlist', []));
  const [itinerary, setItinerary] = useState(() => load('st_itinerary', []));
  const [budget, setBudget] = useState(() => load('st_budget', { limit: 0, items: [] }));

  useEffect(() => { save('st_wishlist', wishlist); }, [wishlist]);

  useEffect(() => { save('st_itinerary', itinerary); }, [itinerary]);

  useEffect(() => { save('st_budget', budget); }, [budget]);

  const addToWishlist = (c) => {
    setWishlist(prev => prev.find(x => x.cca3 === c.cca3) ? prev : [...prev, c]);
  };
  const removeFromWishlist = (cca3) => setWishlist(prev => prev.filter(c => c.cca3 !== cca3));

  const isInWishlist = (cca3) => wishlist.some(c => c.cca3 === cca3);

  const addDay = (data) => setItinerary(prev => [...prev, { id: Date.now(), ...data }]);

  const removeDay = (id) => setItinerary(prev => prev.filter(d => d.id !== id));

  const clearItinerary = () => setItinerary([]);

  const setBudgetLimit = (limit) => setBudget(prev => ({ ...prev, limit: Number(limit) }));

  const addBudgetItem = (item) => setBudget(prev => ({ ...prev, items: [...prev.items, { id: Date.now(), ...item }] }));

  const removeBudgetItem = (id) => setBudget(prev => ({ ...prev, items: prev.items.filter(i => i.id !== id) }));
  
  const budgetTotal = budget.items.reduce((s, i) => s + Number(i.amount), 0);

  const clearAllData = () => {
    setWishlist([]);
    setItinerary([]);
    setBudget({ limit: 0, items: [] });
  };

  return (
    <TripContext.Provider value={{
      wishlist, itinerary, budget, budgetTotal,
      addToWishlist, removeFromWishlist, isInWishlist,
      addDay, removeDay, clearItinerary,
      setBudgetLimit, addBudgetItem, removeBudgetItem,
      clearAllData,
    }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error('useTrip must be inside TripProvider');
  return ctx;
}
