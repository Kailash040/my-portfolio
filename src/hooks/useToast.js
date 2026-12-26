import { useState, useEffect } from 'react';
export default function useToast() {
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(id);
  }, [toast]);
  return { toast, showToast: (message, isError = false) => setToast({ message, isError }) };
}
