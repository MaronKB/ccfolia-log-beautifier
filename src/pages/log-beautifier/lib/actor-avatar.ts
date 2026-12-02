import userIcon from '@/shared/assets/user.png?inline';

import type { LogActor } from '../model/types';

// 내보낸 HTML 파일이 앱 없이 열려도 보이도록 데이터 URL로 넣는다.
export const DEFAULT_AVATAR = userIcon;

const identiconUrl = (index: number) => `https://www.gravatar.com/avatar/${index}?s=64&d=identicon`;

/** Portrait for an actor: the picked image, else an identicon when enabled, else the silhouette. */
export function resolveActorAvatar(
	actors: LogActor[],
	name: string,
	isIdenticonAvatar: boolean,
): string {
	const index = actors.findIndex(actor => actor.name === name);
	const image = actors[index]?.image;
	if (image) return image;
	if (isIdenticonAvatar && index >= 0) return identiconUrl(index);
	return DEFAULT_AVATAR;
}

/**
 * CSS variables holding each portrait once, so a large image is not repeated per message
 * in exported HTML. Messages point at them with {@link actorAvatarVar}.
 */
export function actorAvatarVariables(
	actors: LogActor[],
	isIdenticonAvatar: boolean,
): Record<string, string> {
	const variables: Record<string, string> = { '--avatar-default': `url("${DEFAULT_AVATAR}")` };
	actors.forEach((actor, index) => {
		variables[`--avatar-${index}`] = actor.image
			? `url("${actor.image}")`
			: isIdenticonAvatar
				? `url("${identiconUrl(index)}"), var(--avatar-default)`
				: 'var(--avatar-default)';
	});
	return variables;
}

export function actorAvatarVar(actors: LogActor[], name: string): string {
	const index = actors.findIndex(actor => actor.name === name);
	return index >= 0 ? `var(--avatar-${index})` : 'var(--avatar-default)';
}

/** Reads a picked image as a data URL so exported HTML keeps the portrait. */
export function readImageAsDataUrl(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = () => reject(reader.error);
		reader.readAsDataURL(file);
	});
}
