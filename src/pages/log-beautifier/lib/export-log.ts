import { LOG_SKIN_PAPER } from '../config/log-skins';
import { PDF_MAX_HEIGHT, type PdfRatio, type PdfWidth } from '../config/pdf-page';
import type { LogSkin } from '../model/types';

import skinCss from '../ui/log-skins.css?raw';

const baseName = (fileName: string) => fileName.replace(/\.[^/.]+$/, '');

/** Downloads the rendered log as a standalone HTML file with the skin styles inlined. */
export function downloadLogHtml(fileName: string, markup: string): void {
	const html = `<!doctype html><html lang="ko"><head><meta charset="UTF-8"><title>${baseName(fileName)}</title><style>body{margin:0}${skinCss}</style></head><body>${markup}</body></html>`;
	const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
	const link = document.createElement('a');
	link.href = url;
	link.download = `${baseName(fileName)}.html`;
	link.click();
	URL.revokeObjectURL(url);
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
