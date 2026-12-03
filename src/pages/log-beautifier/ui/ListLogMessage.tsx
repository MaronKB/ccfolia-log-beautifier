import { cn } from '@kit/ui';

import { createLogListStyle } from '../lib/log-list-style';
import { createActorMap, isNarration } from '../model/log-chat';
import type { LogActor, LogChat, LogSkin } from '../model/types';
import ItemLogMessage from './shared/ItemLogMessage';

import './log-skins.css';

type ListLogMessageProps = {
	chats: LogChat[];
	actors: LogActor[];
	skin: LogSkin;
	isIdenticonAvatar: boolean;
	isNamelessNarration: boolean;
	/** Heading shown by skins that print one (종이). */
	title: string;
	className?: string;
};

/** The whole log in the chosen skin, for printing and HTML export. */
const ListLogMessage = ({
	chats,
	actors,
	skin,
	isIdenticonAvatar,
	isNamelessNarration,
	title,
	className,
}: ListLogMessageProps) => {
	const { style, avatarOf } = createLogListStyle(skin, actors, isIdenticonAvatar);
	const actorMap = createActorMap(actors);

	return (
		<div className={cn('chats', skin, className)} style={style}>
			<div className={cn('log-title')}>{title}</div>
			{chats.map(chat => (
				<ItemLogMessage
					key={chat.id}
					chat={chat}
					actor={actorMap.get(chat.actor)}
					avatar={avatarOf(chat.actor)}
					isNarration={isNarration(chat, isNamelessNarration)}
				/>
			))}
		</div>
	);
};

export default ListLogMessage;
