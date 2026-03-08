
'use client';

import { useState, useEffect } from 'react';
import { ref, onValue, off, DataSnapshot } from 'firebase/database';
import { useDatabase } from '../provider';

export function useRTDBValue<T>(path: string) {
  const database = useDatabase();
  const [value, setValue] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!database || !path) return;

    const dbRef = ref(database, path);
    const callback = (snapshot: DataSnapshot) => {
      setValue(snapshot.val());
      setLoading(false);
    };

    const handleError = (err: Error) => {
      setError(err);
      setLoading(false);
    };

    onValue(dbRef, callback, handleError);

    return () => {
      off(dbRef, 'value', callback);
    };
  }, [database, path]);

  return { value, loading, error };
}
