import { create } from 'zustand';

import type { ParsedCcfoliaLog } from './parse-ccfolia-log';
import type { LogActor, LogChat, LogSkin } from './types';

type LogState = {
	fileName: string | null;
	chats: LogChat[];
	actors: LogActor[];
	skin: LogSkin;
	load: (fileName: string, log: ParsedCcfoliaLog) => void;
	setActorImage: (name: string, image: string) => void;
	setSkin: (skin: LogSkin) => void;
	reset: () => void;
};

/** The log being edited; lives only in memory because files never leave the browser. */
export const useLogStore = create<LogState>()(set => ({
	fileName: null,
	chats: [],
	actors: [],
	skin: 'ccfolia',
	load: (fileName, log) =>
		set({
			fileName,
			chats: log.chats,
			actors: log.actorNames.map(name => ({ name, image: '' })),
		}),
	setActorImage: (name, image) =>
		set(state => ({
			actors: state.actors.map(actor => (actor.name === name ? { ...actor, image } : actor)),
		})),
	setSkin: skin => set({ skin }),
	reset: () => set({ fileName: null, chats: [], actors: [] }),
}));
