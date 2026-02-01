import { createContext, useContext, useEffect, useState } from "react";

const PlacementContext = createContext();

export const PlacementProvider = ({ children }) => {
  // ✅ Load from LocalStorage (initial state)
  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem("companies");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save to LocalStorage whenever companies change
  useEffect(() => {
    localStorage.setItem("companies", JSON.stringify(companies));
  }, [companies]);

  return (
    <PlacementContext.Provider value={{ companies, setCompanies }}>
      {children}
    </PlacementContext.Provider>
  );
};

export const usePlacement = () => useContext(PlacementContext);
