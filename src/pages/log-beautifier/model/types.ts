export type LogSkin = 'ccfolia' | 'roll20' | 'mrkb';

export interface LogChat {
	channel: string;
	actor: string;
	/** Consecutive messages from the same actor and channel, merged into one block. */
	lines: string[];
	color?: string;
}

export interface LogActor {
	name: string;
	/** Data URL of a portrait the user picked, or `''` when none. */
	image: string;
}
