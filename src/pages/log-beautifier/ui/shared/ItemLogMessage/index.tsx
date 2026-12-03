import { cn } from '@kit/ui';
import type { CSSProperties, ReactNode } from 'react';

import { isBlankLine } from '../../../model/log-chat';
import { parseLogLine } from '../../../model/log-line';
import type { LogActor, LogChat } from '../../../model/types';
import AvatarLogActor from './AvatarLogActor';
import TextLogLine from './TextLogLine';

type ItemLogMessageProps = {
	chat: LogChat;
	actor: LogActor | undefined;
	avatar: string;
	isNarration: boolean;
	onAvatarPick?: (file: File) => void;
	/** Editing controls shown on hover in the preview; omitted for exports. */
	tools?: ReactNode;
};

/**
 * One merged message block. Every skin shares this markup and `log-skins.css` lays it out:
 * `.channel` is the CCFOLIA·Roll20 tab badge, `.tag` the tab beside the name in the others.
 */
const ItemLogMessage = ({
	chat,
	actor,
	avatar,
	isNarration,
	onAvatarPick,
	tools,
}: ItemLogMessageProps) => {
	const isSystem = chat.actor === 'system';
	const name = actor?.displayName ?? chat.actor;
	const color = actor?.color ?? chat.color;

	return (
		<div
			className={cn('chat group', { desc: isNarration })}
			style={color ? ({ '--chat-color': color } as CSSProperties) : undefined}
		>
			{!isNarration && (
				<>
					<span className={cn('channel')}>{chat.channel}</span>
					<AvatarLogActor actor={name} image={avatar} onPick={onAvatarPick} />
				</>
			)}
			<div className={cn('body')}>
				{!isNarration && (
					<div className={cn('head')}>
						<span className={cn('actor')}>{name}</span>
						<span className={cn('tag')}>{chat.channel}</span>
					</div>
				)}
				{chat.lines.map((text, index) => {
					if (isBlankLine(text)) return null;
					const line = parseLogLine(text, isSystem);
					return (
						// oxlint-disable-next-line react/no-array-index-key -- 미리보기에서는 읽기만 하고, 편집은 모달 사본에서 한다.
						<div key={index} className={cn('line', `is-${line.kind}`)}>
							<TextLogLine line={line} />
						</div>
					);
				})}
			</div>
			{tools}
		</div>
	);
};

export default ItemLogMessage;
