import { useState, useCallback, useRef } from 'react';

export function useRollingBuffer<T>(maxSize: number = 500) {
  const [data, setData] = useState<T[]>([]);
  const bufferRef = useRef<T[]>([]);

  const addEntry = useCallback((entry: T) => {
    bufferRef.current.push(entry);
    if (bufferRef.current.length > maxSize) {
      bufferRef.current.shift();
    }
    // We update state to trigger re-renders.
    // For high frequency, you might want to throttle this.
    setData([...bufferRef.current]);
  }, [maxSize]);

  const clear = useCallback(() => {
    bufferRef.current = [];
    setData([]);
  }, []);

  return { data, addEntry, clear };
}

