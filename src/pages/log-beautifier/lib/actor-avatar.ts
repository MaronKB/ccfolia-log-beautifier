import { minidenticon } from 'minidenticons';

import userIcon from '@/shared/assets/user.png?inline';

import type { LogActor } from '../model/types';

// 내보낸 HTML 파일이 앱 없이, 오프라인에서도 보이도록 모든 초상을 데이터 URL로 넣는다.
export const DEFAULT_AVATAR = userIcon;

const PORTRAIT_SIZE = 160;

export function identiconUrl(name: string): string {
	return `data:image/svg+xml;utf8,${encodeURIComponent(minidenticon(name))}`;
}

/** Portrait for an actor: the picked image, else an identicon when enabled, else the silhouette. */
export function resolveActorAvatar(
	actor: LogActor | undefined,
	isIdenticonAvatar: boolean,
): string {
	if (actor?.image) return actor.image;
	if (actor && isIdenticonAvatar) return identiconUrl(actor.name);
	return DEFAULT_AVATAR;
}

/**
 * CSS variables holding each portrait once, so a large image is not repeated per message
 * in exported HTML, and the `var()` each actor's messages point at.
 */
export function createAvatarStyles(
	actors: LogActor[],
	isIdenticonAvatar: boolean,
): { variables: Record<string, string>; avatarOf: (name: string) => string } {
	const variables: Record<string, string> = {};
	const refs = new Map<string, string>();
	actors.forEach((actor, index) => {
		if (!actor.image && !isIdenticonAvatar) return;
		variables[`--avatar-${index}`] = `url("${resolveActorAvatar(actor, isIdenticonAvatar)}")`;
		refs.set(actor.name, `var(--avatar-${index})`);
	});
	if (refs.size < actors.length) variables['--avatar-default'] = `url("${DEFAULT_AVATAR}")`;
	return { variables, avatarOf: name => refs.get(name) ?? 'var(--avatar-default)' };
}

function readAsDataUrl(blob: Blob): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = () => reject(reader.error);
		reader.readAsDataURL(blob);
	});
}

/**
 * Reads a picked portrait as a data URL, scaled so its shorter side is at most 160px;
 * exported HTML carries it, and portraits are drawn at 40px or less. GIFs stay as-is to keep animation.
 */
export async function readPortrait(file: File): Promise<string> {
	if (file.type === 'image/gif') return readAsDataUrl(file);
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, PORTRAIT_SIZE / Math.min(bitmap.width, bitmap.height));
	if (scale === 1 && file.size < 64 * 1024) {
		bitmap.close();
		return readAsDataUrl(file);
	}
	const canvas = new OffscreenCanvas(
		Math.round(bitmap.width * scale),
		Math.round(bitmap.height * scale),
	);
	const context = canvas.getContext('2d')!;
	context.imageSmoothingQuality = 'high';
	context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	bitmap.close();
	return readAsDataUrl(await canvas.convertToBlob({ type: 'image/webp', quality: 0.9 }));
}
