import { useSyncExternalStore } from 'react';

import { useLogStore } from './log-store';

/** Whether the saved work has been read back from IndexedDB; render nothing before then. */
export function useLogHydrated(): boolean {
	return useSyncExternalStore(
		onChange => useLogStore.persist.onFinishHydration(onChange),
		() => useLogStore.persist.hasHydrated(),
	);
}
