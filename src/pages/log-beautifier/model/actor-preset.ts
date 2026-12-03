import type { LogActor } from './types';

/** Portraits and colours saved to a file so the next log of the same campaign can reuse them. */
export interface ActorPreset {
	version: 1;
	actors: { name: string; displayName: string; image: string; color?: string }[];
}

export function createActorPreset(actors: LogActor[]): ActorPreset {
	return {
		version: 1,
		actors: actors
			.filter(actor => actor.image || actor.color || actor.displayName !== actor.name)
			.map(({ name, displayName, image, color }) => ({ name, displayName, image, color })),
	};
}

/** Reads a preset file; throws when it is not one. */
export function parseActorPreset(json: string): ActorPreset {
	const data: unknown = JSON.parse(json);
	if (
		typeof data !== 'object' ||
		data === null ||
		!('version' in data) ||
		data.version !== 1 ||
		!('actors' in data) ||
		!Array.isArray(data.actors)
	) {
		throw new Error('등장인물 설정 파일이 아닙니다.');
	}
	return data as ActorPreset;
}

/** Applies preset entries to actors matched by log name, then by display name; returns how many matched. */
export function applyActorPreset(
	actors: LogActor[],
	preset: ActorPreset,
): { actors: LogActor[]; matched: number } {
	let matched = 0;
	const next = actors.map(actor => {
		const entry =
			preset.actors.find(item => item.name === actor.name) ??
			preset.actors.find(item => item.displayName === actor.name);
		if (!entry) return actor;
		matched += 1;
		return {
			...actor,
			displayName: entry.displayName || actor.displayName,
			image: entry.image || actor.image,
			color: entry.color ?? actor.color,
		};
	});
	return { actors: next, matched };
}
