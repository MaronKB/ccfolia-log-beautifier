import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

import { LOG_SKIN_PAPER } from '../config/log-skins';
import { PDF_MAX_HEIGHT, type PdfRatio, type PdfWidth } from '../config/pdf-page';
import type { LogSkin } from '../model/types';

import skinCss from '../ui/log-skins.css?raw';

const FONT_CSS =
	'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const SERIF_FONT_CSS =
	'https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700&display=swap';

export const baseName = (fileName: string) => fileName.replace(/\.[^/.]+$/, '');

const HTML_ENTITIES: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
};
const escapeHtml = (text: string) => text.replace(/[&<>"]/g, char => HTML_ENTITIES[char]);

// React 문서가 브라우저에서 renderToStaticMarkup 대신 권하는 방식이다. react-dom/server를 번들에 넣지 않는다.
function renderToHtml(node: ReactNode): string {
	const container = document.createElement('div');
	const root = createRoot(container);
	flushSync(() => root.render(node));
	const html = container.innerHTML;
	root.unmount();
	return html;
}

/** Downloads the log as a standalone HTML file with the skin styles inlined. */
export function downloadLogHtml(fileName: string, skin: LogSkin, log: ReactNode): void {
	const title = escapeHtml(baseName(fileName));
	const fonts = [FONT_CSS, ...(skin === 'paper' ? [SERIF_FONT_CSS] : [])]
		.map(href => `<link rel="stylesheet" href="${escapeHtml(href)}">`)
		.join('');
	const html = `<!doctype html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>${fonts}<style>body{margin:0}${skinCss}</style></head><body>${renderToHtml(log)}</body></html>`;
	const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
	const link = document.createElement('a');
	link.href = url;
	link.download = `${baseName(fileName)}.html`;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url));
}

/**
 * Opens the print dialog with a page size and skin background for "Save as PDF".
 * The print-only log must already be in the DOM when this runs.
 */
export function printLog(options: {
	fileName: string;
	skin: LogSkin;
	width: PdfWidth;
	ratio: PdfRatio;
}): void {
	const height =
		options.ratio === 'max'
			? PDF_MAX_HEIGHT
			: Math.round(options.width * Number(options.ratio));
	const style = document.createElement('style');
	style.textContent = `@page{size:${options.width}px ${height}px;margin:0}body{background:${LOG_SKIN_PAPER[options.skin]};print-color-adjust:exact}`;
	const previousTitle = document.title;

	document.head.append(style);
	document.title = baseName(options.fileName);
	window.print();
	style.remove();
	document.title = previousTitle;
}
