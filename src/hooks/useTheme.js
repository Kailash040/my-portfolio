import { useState, useEffect } from 'react';
export default function useTheme() {
  const [dark, setDark] = useState(true);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  return { dark, toggleTheme: () => setDark((d) => !d) };
}
