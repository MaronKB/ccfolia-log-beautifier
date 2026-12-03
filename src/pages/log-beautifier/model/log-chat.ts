import type { LogActor, LogChat } from './types';

/** Lines CCFOLIA leaves as a lone space or full-width space carry no text. */
export function isBlankLine(text: string | undefined): boolean {
	return !text?.trim();
}

/** System messages, and nameless speakers when the option is on, render as centered narration. */
export function isNarration(chat: LogChat, isNamelessNarration: boolean): boolean {
	if (chat.actor === 'system') return true;
	return isNamelessNarration && (chat.actor.startsWith(' ') || !chat.actor.trim());
}

export function createActorMap(actors: LogActor[]): Map<string, LogActor> {
	return new Map(actors.map(actor => [actor.name, actor]));
}

/** Chats left after hiding channels and actors; previews, prints and exports all show these. */
export function filterVisibleChats(
	chats: LogChat[],
	actorMap: Map<string, LogActor>,
	hiddenChannels: string[],
): LogChat[] {
	if (hiddenChannels.length === 0 && ![...actorMap.values()].some(actor => actor.isHidden)) {
		return chats;
	}
	const hidden = new Set(hiddenChannels);
	return chats.filter(chat => !hidden.has(chat.channel) && !actorMap.get(chat.actor)?.isHidden);
}

/** Channels in the order they first appear, with how many message blocks each has. */
export function countChannels(chats: LogChat[]): { channel: string; count: number }[] {
	const counts = new Map<string, number>();
	for (const chat of chats) counts.set(chat.channel, (counts.get(chat.channel) ?? 0) + 1);
	return [...counts].map(([channel, count]) => ({ channel, count }));
}

/** The colour each actor's first coloured message used in the log, as `#rrggbb`. */
export function collectActorColors(chats: LogChat[]): Map<string, string> {
	const colors = new Map<string, string>();
	for (const chat of chats) {
		if (chat.color && !colors.has(chat.actor)) colors.set(chat.actor, toHexColor(chat.color));
	}
	return colors;
}

function toHexColor(color: string): string {
	const rgb = /^rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(color);
	if (!rgb) return color;
	return `#${rgb
		.slice(1, 4)
		.map(value => Number(value).toString(16).padStart(2, '0'))
		.join('')}`;
}
