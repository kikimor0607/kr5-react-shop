import { useEffect, useState } from 'react';

export default function useLocalStorage(key, initialValue, validate) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      return validate(stored) ? stored : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      if (value === initialValue) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Интерфейс работает и при недоступном хранилище.
    }
  }, [key, value, initialValue]);

  return [value, setValue];
}
