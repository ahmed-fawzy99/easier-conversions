import { getPrefs } from '@/lib/preferences';
import type { Preferences } from '@/types/preferences';
import { useEffect, useState } from 'react';

// Hydrates a single preference value from storage on mount.
// selector extracts the relevant field; initial is the optimistic value
// used before storage resolves (avoids undefined in controlled inputs).
export function usePrefValue<T>(
  selector: (prefs: Preferences) => T,
  initial: T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    getPrefs().then((p) => setValue(selector(p)));
  }, []);

  return [value, setValue];
}
