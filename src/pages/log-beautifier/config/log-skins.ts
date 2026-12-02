import ccfoliaIcon from '@/shared/assets/ccfolia.png';
import mrkbIcon from '@/shared/assets/mrkb.png';
import roll20Icon from '@/shared/assets/roll20.jpg';

import type { LogSkin } from '../model/types';

export const LOG_SKINS: readonly { value: LogSkin; label: string; icon: string }[] = [
	{ value: 'ccfolia', label: 'CCFOLIA', icon: ccfoliaIcon },
	{ value: 'roll20', label: 'Roll20', icon: roll20Icon },
	{ value: 'mrkb', label: 'MRKB', icon: mrkbIcon },
];

// 각 서비스의 채팅 바탕색을 흉내 낸다. 인쇄 때 페이지 전체를 같은 색으로 칠하는 데 쓴다.
export const LOG_SKIN_PAPER: Record<LogSkin, string> = {
	ccfolia: '#2f3136',
	roll20: '#e3e3e3',
	mrkb: '#1a1a1a',
};

export const LOG_PAGE_SIZE = 30;
