import { useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { useDataStore } from '../stores/dataStore';
export function useResource(resource) {
  const data = useDataStore(s => s[resource]);
  const loading = useDataStore(s => Boolean(s.loading[resource]));
  const loaded = useDataStore(s => Boolean(s.loaded[resource]));
  const error = useDataStore(s => s.errors[resource]);
  const load = useDataStore(s => s.load);
  const refresh = useCallback(() => load(resource), [resource, load]);
  useFocusEffect(useCallback(() => { void refresh(); }, [refresh]));
  return { data, loading, loaded, error, refresh };
}
