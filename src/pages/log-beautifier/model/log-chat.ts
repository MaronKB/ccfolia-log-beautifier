import type { LogChat } from './types';

/** Lines CCFOLIA leaves as a lone space or full-width space carry no text. */
export function isBlankLine(text: string): boolean {
	return !text || text === ' ' || text === '　';
}

/** System messages, and nameless speakers when the option is on, render as centered narration. */
export function isNarration(chat: LogChat, isNamelessNarration: boolean): boolean {
	if (chat.actor === 'system') return true;
	return isNamelessNarration && (chat.actor.startsWith(' ') || chat.actor === '　');
}
