import { useState, useEffect } from "react";

const useLocalStorage = (key, initialValue) => {
  // Get value from localStorage or use initialValue
  const getStoredValue = () => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Error reading localStorage:", error);
      return initialValue;
    }
  };

  const [value, setValue] = useState(getStoredValue);

  // Update localStorage whenever value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error setting localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
};

export default useLocalStorage;
