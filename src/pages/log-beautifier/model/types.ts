export type LogSkin = 'ccfolia' | 'roll20' | 'mrkb' | 'paper' | 'bubble';

export interface LogChat {
	id: number;
	channel: string;
	actor: string;
	/** Consecutive messages from the same actor and channel, merged into one block; `\n` is a line break. */
	lines: string[];
	/** Text colour CCFOLIA gave the message, or `undefined` for its default grey. */
	color?: string;
}

export interface LogActor {
	/** Name as it appears in the log; chats refer to the actor by it. */
	name: string;
	displayName: string;
	/** Data URL of a portrait the user picked, or `''` when none. */
	image: string;
	/** Name colour the user picked; overrides the message colour. */
	color?: string;
	isHidden: boolean;
}
