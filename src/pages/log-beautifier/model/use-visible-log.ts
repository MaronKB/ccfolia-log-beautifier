import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { createActorMap, filterVisibleChats } from './log-chat';
import { useLogStore } from './log-store';

/** The loaded log as it will be shown: hidden channels and actors removed. */
export function useVisibleLog() {
	const { chats, actors, hiddenChannels, skin } = useLogStore(
		useShallow(state => ({
			chats: state.chats,
			actors: state.actors,
			hiddenChannels: state.hiddenChannels,
			skin: state.skin,
		})),
	);
	const actorMap = useMemo(() => createActorMap(actors), [actors]);
	const visibleChats = useMemo(
		() => filterVisibleChats(chats, actorMap, hiddenChannels),
		[chats, actorMap, hiddenChannels],
	);
	return { chats: visibleChats, actors, skin };
}
