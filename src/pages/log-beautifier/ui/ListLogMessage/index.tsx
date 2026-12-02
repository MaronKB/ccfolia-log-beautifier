import { cn } from '@kit/ui';
import type { CSSProperties } from 'react';

import { LOG_SKIN_PAPER } from '../../config/log-skins';
import { actorAvatarVar, actorAvatarVariables } from '../../lib/actor-avatar';
import { isNarration } from '../../model/log-chat';
import type { LogActor, LogChat, LogSkin } from '../../model/types';
import ItemLogMessage from './ItemLogMessage';

import '../log-skins.css';

type ListLogMessageProps = {
	chats: LogChat[];
	actors: LogActor[];
	skin: LogSkin;
	isIdenticonAvatar: boolean;
	isNamelessNarration: boolean;
	/** Makes portraits clickable to pick a new image; omitted for exports. */
	onAvatarPick?: (actor: string, file: File) => void;
	className?: string;
};

/** Log messages in the chosen skin; the same markup is previewed, printed and exported as HTML. */
const ListLogMessage = ({
	chats,
	actors,
	skin,
	isIdenticonAvatar,
	isNamelessNarration,
	onAvatarPick,
	className,
}: ListLogMessageProps) => (
	<div
		className={cn('chats', skin, className)}
		style={
			{
				'--log-paper': LOG_SKIN_PAPER[skin],
				...actorAvatarVariables(actors, isIdenticonAvatar),
			} as CSSProperties
		}
	>
		{chats.map((chat, index) => (
			<ItemLogMessage
				// oxlint-disable-next-line react/no-array-index-key -- 읽기 전용 로그라 메시지 순서가 바뀌지 않는다.
				key={index}
				chat={chat}
				skin={skin}
				avatar={actorAvatarVar(actors, chat.actor)}
				isNarration={isNarration(chat, isNamelessNarration)}
				onAvatarPick={onAvatarPick && (file => onAvatarPick(chat.actor, file))}
			/>
		))}
	</div>
);

export default ListLogMessage;
