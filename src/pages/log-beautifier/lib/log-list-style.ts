import type { CSSProperties } from 'react';

import { LOG_SKIN_PAPER } from '../config/log-skins';
import type { LogActor, LogSkin } from '../model/types';
import { createAvatarStyles } from './actor-avatar';

/** Inline style for a `.chats` list (paper colour and portrait variables) and each actor's portrait `var()`. */
export function createLogListStyle(
	skin: LogSkin,
	actors: LogActor[],
	isIdenticonAvatar: boolean,
): { style: CSSProperties; avatarOf: (name: string) => string } {
	const { variables, avatarOf } = createAvatarStyles(actors, isIdenticonAvatar);
	return {
		style: { '--log-paper': LOG_SKIN_PAPER[skin], ...variables } as CSSProperties,
		avatarOf,
	};
}
