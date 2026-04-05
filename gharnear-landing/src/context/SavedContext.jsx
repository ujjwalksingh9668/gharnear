import { createContext, useContext, useEffect, useState } from "react";

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [savedRooms, setSavedRooms] = useState(() => {
    const stored = localStorage.getItem("savedRooms");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("savedRooms", JSON.stringify(savedRooms));
  }, [savedRooms]);

  const toggleSave = (room) => {
    setSavedRooms((prev) => {
      const exists = prev.find((r) => r.id === room.id);
      if (exists) {
        return prev.filter((r) => r.id !== room.id);
      }
      return [...prev, room];
    });
  };

  return (
    <SavedContext.Provider value={{ savedRooms, toggleSave }}>
      {children}
    </SavedContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSaved() {
  return useContext(SavedContext);
}
