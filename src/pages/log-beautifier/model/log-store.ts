import { del, get, set as setItem } from 'idb-keyval';
import { temporal } from 'zundo';
import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

import { applyActorPreset, type ActorPreset } from './actor-preset';
import type { ParsedCcfoliaLog } from './parse-ccfolia-log';
import type { LogActor, LogChat, LogSkin } from './types';

type LogData = {
	fileName: string | null;
	chats: LogChat[];
	actors: LogActor[];
	hiddenChannels: string[];
	skin: LogSkin;
};

type LogState = LogData & {
	load: (fileName: string, log: ParsedCcfoliaLog) => void;
	updateActor: (name: string, patch: Partial<Omit<LogActor, 'name'>>) => void;
	/** Returns how many actors the preset matched. */
	applyPreset: (preset: ActorPreset) => number;
	setChannelHidden: (channel: string, isHidden: boolean) => void;
	updateChatLines: (id: number, lines: string[]) => void;
	deleteChat: (id: number) => void;
	setSkin: (skin: LogSkin) => void;
	reset: () => void;
};

type History = Pick<LogData, 'chats' | 'actors' | 'hiddenChannels'>;

const EMPTY: Omit<LogData, 'skin'> = { fileName: null, chats: [], actors: [], hiddenChannels: [] };

const indexedDbStorage: StateStorage = {
	getItem: async name => (await get<string>(name)) ?? null,
	setItem: (name, value) => setItem(name, value),
	removeItem: name => del(name),
};

/** The log being edited, kept in IndexedDB so a reload does not lose the work; files never leave the browser. */
export const useLogStore = create<LogState>()(
	persist(
		temporal(
			set => ({
				...EMPTY,
				skin: 'ccfolia',
				load: (fileName, log) =>
					set({
						fileName,
						chats: log.chats,
						actors: log.actorNames.map(name => ({
							name,
							displayName: name,
							image: '',
							isHidden: false,
						})),
						hiddenChannels: [],
					}),
				updateActor: (name, patch) =>
					set(state => ({
						actors: state.actors.map(actor =>
							actor.name === name ? { ...actor, ...patch } : actor,
						),
					})),
				applyPreset: preset => {
					let matched = 0;
					set(state => {
						const result = applyActorPreset(state.actors, preset);
						matched = result.matched;
						return { actors: result.actors };
					});
					return matched;
				},
				setChannelHidden: (channel, isHidden) =>
					set(state => ({
						hiddenChannels: isHidden
							? [...state.hiddenChannels, channel]
							: state.hiddenChannels.filter(item => item !== channel),
					})),
				updateChatLines: (id, lines) =>
					set(state => ({
						chats: state.chats.map(chat =>
							chat.id === id ? { ...chat, lines } : chat,
						),
					})),
				deleteChat: id =>
					set(state => ({ chats: state.chats.filter(chat => chat.id !== id) })),
				setSkin: skin => set({ skin }),
				reset: () => set(EMPTY),
			}),
			{
				limit: 100,
				partialize: ({ chats, actors, hiddenChannels }): History => ({
					chats,
					actors,
					hiddenChannels,
				}),
				equality: (past, current) =>
					past.chats === current.chats &&
					past.actors === current.actors &&
					past.hiddenChannels === current.hiddenChannels,
			},
		),
		{
			name: 'ccfolia-log-work',
			version: 1,
			storage: createJSONStorage(() => indexedDbStorage),
			partialize: ({ fileName, chats, actors, hiddenChannels, skin }): LogData => ({
				fileName,
				chats,
				actors,
				hiddenChannels,
				skin,
			}),
			onRehydrateStorage: () => () => useLogStore.temporal.getState().clear(),
		},
	),
);

/** Starts a new undo history; loading or clearing a log should not be undoable into the previous one. */
export function clearLogHistory(): void {
	useLogStore.temporal.getState().clear();
}
