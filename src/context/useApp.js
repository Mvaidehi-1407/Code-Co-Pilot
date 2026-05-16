// useApp hook — in its own file to satisfy Vite fast-refresh rules
// (fast-refresh requires each file export only hooks OR components, not both)
import { useContext } from 'react';
import { AppContext } from './AppContext';

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
