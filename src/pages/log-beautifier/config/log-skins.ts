import type { LogSkin } from '../model/types';

/** Skins in picker order; `paper` and `ink` paint the picker swatch. */
export const LOG_SKINS: readonly { value: LogSkin; label: string; paper: string; ink: string }[] = [
	{ value: 'ccfolia', label: 'CCFOLIA', paper: '#2f3136', ink: '#ffffff' },
	{ value: 'roll20', label: 'Roll20', paper: '#e3e3e3', ink: '#111111' },
	{ value: 'mrkb', label: 'MRKB', paper: '#17181c', ink: '#7cc4ff' },
	{ value: 'paper', label: '종이', paper: '#f6f1e7', ink: '#3b3328' },
	{ value: 'bubble', label: '메신저', paper: '#eef0f3', ink: '#2a6df4' },
];

// 스킨마다 바탕색이다. 미리보기 바탕과 인쇄 때 페이지 전체를 같은 색으로 칠하는 데 쓴다.
export const LOG_SKIN_PAPER: Record<LogSkin, string> = Object.fromEntries(
	LOG_SKINS.map(skin => [skin.value, skin.paper]),
) as Record<LogSkin, string>;
