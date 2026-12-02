import type { LogChat } from './types';

const CCFOLIA_LOG_TITLE = 'ccfolia - logs';
// 코코포리아는 기본 글자색 메시지를 회색으로 내보내므로 어두운 스킨에서 흰색으로 바꾼다.
const DEFAULT_TEXT_COLOR = 'rgb(136, 136, 136)';

export interface ParsedCcfoliaLog {
	chats: LogChat[];
	actorNames: string[];
}

/** Parses a CCFOLIA log export; returns `null` when the HTML is not one. */
export function parseCcfoliaLog(html: string): ParsedCcfoliaLog | null {
	const doc = new DOMParser().parseFromString(html, 'text/html');
	if (doc.head.querySelector('title')?.textContent !== CCFOLIA_LOG_TITLE) return null;

	const chats: LogChat[] = [];
	const actorNames: string[] = [];

	for (const paragraph of doc.body.querySelectorAll('p')) {
		const channel = paragraph
			.querySelector('span:first-child')
			?.textContent?.replace(' [', '')
			.replace(']', '');
		const actor = paragraph.querySelector('span:nth-child(2)')?.textContent;
		if (!channel || !actor) continue;

		const text =
			paragraph
				.querySelector('span:nth-child(3)')
				?.textContent?.replace('\n    ', '')
				.replace(' \n  ', '') ?? '';
		const color =
			paragraph.style.color === DEFAULT_TEXT_COLOR
				? 'rgb(255, 255, 255)'
				: paragraph.style.color || undefined;

		const last = chats.at(-1);
		if (last && last.channel === channel && last.actor === actor) {
			if (text) last.lines.push(text);
		} else {
			chats.push({ channel, actor, lines: [text], color });
		}
		if (actor !== 'system' && !actorNames.includes(actor)) actorNames.push(actor);
	}

	return { chats, actorNames };
}
