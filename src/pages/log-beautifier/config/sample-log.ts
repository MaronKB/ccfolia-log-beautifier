import type { LogActor, LogChat } from '../model/types';

/** A few made-up lines drawn in each skin card on the start screen. */
export const SAMPLE_CHATS: LogChat[] = [
	{ id: 0, channel: 'main', actor: 'GM', lines: ['문이 천천히 열립니다.\n안쪽은 어둡습니다.'] },
	{ id: 1, channel: 'main', actor: '아린', lines: ['들어가 볼게요.'], color: 'rgb(3, 169, 244)' },
	{
		id: 2,
		channel: 'main',
		actor: '아린',
		lines: ['CCB<=60  [ 관찰 ] (1D100<=60) ＞ 23 ＞ 성공'],
		color: 'rgb(3, 169, 244)',
	},
	{
		id: 3,
		channel: 'main',
		actor: '시온',
		lines: ['조심해. 뭔가 있어.'],
		color: 'rgb(189, 183, 107)',
	},
];

export const SAMPLE_ACTORS: LogActor[] = ['GM', '아린', '시온'].map(name => ({
	name,
	displayName: name,
	image: '',
	isHidden: false,
}));
