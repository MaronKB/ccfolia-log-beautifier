import type { LogChat } from './types';

const CCFOLIA_LOG_TITLE = 'ccfolia - logs';
// 코코포리아는 글자색을 안 고른 발언을 이 회색으로 내보낸다. 스킨의 기본 글자색을 쓰도록 비워 둔다.
const DEFAULT_TEXT_COLORS = new Set(['rgb(136, 136, 136)', '#888888']);

export interface ParsedCcfoliaLog {
	chats: LogChat[];
	actorNames: string[];
}

/** Message text with `<br>` kept as `\n` and the export's indentation trimmed. */
function readMessageText(span: Element | null): string {
	if (!span) return '';
	let text = '';
	for (const node of span.childNodes) {
		text += node.nodeName === 'BR' ? '\n' : (node.textContent ?? '');
	}
	return text.replace(/^\s+|\s+$/g, '').replace(/ *\n */g, '\n');
}

/** Parses a CCFOLIA log export; returns `null` when the HTML is not one. */
export function parseCcfoliaLog(html: string): ParsedCcfoliaLog | null {
	const doc = new DOMParser().parseFromString(html, 'text/html');
	if (doc.head.querySelector('title')?.textContent !== CCFOLIA_LOG_TITLE) return null;

	const chats: LogChat[] = [];
	const actorNames = new Set<string>();

	for (const paragraph of doc.body.querySelectorAll('p')) {
		const spans = paragraph.querySelectorAll(':scope > span');
		const channel = spans[0]?.textContent?.trim().replace(/^\[|\]$/g, '');
		const actor = spans[1]?.textContent;
		if (!channel || actor === undefined) continue;

		const text = readMessageText(spans[2] ?? null);
		const color = DEFAULT_TEXT_COLORS.has(paragraph.style.color)
			? undefined
			: paragraph.style.color || undefined;

		const last = chats.at(-1);
		if (last && last.channel === channel && last.actor === actor && last.color === color) {
			if (text) last.lines.push(text);
		} else {
			chats.push({ id: chats.length, channel, actor, lines: [text], color });
		}
		if (actor !== 'system') actorNames.add(actor);
	}

	return { chats, actorNames: [...actorNames] };
}
