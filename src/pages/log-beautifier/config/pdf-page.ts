export const PDF_WIDTHS = [400, 600, 800, 1000, 1200] as const;
export type PdfWidth = (typeof PDF_WIDTHS)[number];

/** Height as a multiple of the width, or `'max'` for one tall page. */
export const PDF_RATIOS = [
	{ value: '1', label: '1:1' },
	{ value: '1.414', label: '1:1.414', hint: 'A 용지' },
	{ value: '1.618', label: '1:1.618', hint: '황금비' },
	{ value: 'max', label: '최대', hint: '14,400px' },
] as const;
export type PdfRatio = (typeof PDF_RATIOS)[number]['value'];

// 크롬이 인쇄할 수 있는 페이지 높이 한도다.
export const PDF_MAX_HEIGHT = 14400;

export const PDF_PRESETS: readonly { label: string; width: PdfWidth; ratio: PdfRatio }[] = [
	{ label: '기본값', width: 800, ratio: '1.414' },
	{ label: '모바일 최적화', width: 400, ratio: 'max' },
];
