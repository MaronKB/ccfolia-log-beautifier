import { cn } from '@kit/ui';
import type { CSSProperties, ReactNode } from 'react';

import { isBlankLine } from '../../../model/log-chat';
import type { LogActor, LogChat, LogSkin } from '../../../model/types';
import AvatarLogActor from './AvatarLogActor';
import TextLogLine from './TextLogLine';

type ItemLogMessageProps = {
	chat: LogChat;
	skin: LogSkin;
	actor: LogActor | undefined;
	avatar: string;
	isNarration: boolean;
	onAvatarPick?: (file: File) => void;
	/** Editing controls shown on hover in the preview; omitted for exports. */
	tools?: ReactNode;
};

/** One merged message block; MRKB puts the name beside the portrait, the others inline with the first line. */
const ItemLogMessage = ({
	chat,
	skin,
	actor,
	avatar,
	isNarration,
	onAvatarPick,
	tools,
}: ItemLogMessageProps) => {
	const isMrkb = skin === 'mrkb';
	const isSystem = chat.actor === 'system';
	const name = actor?.displayName ?? chat.actor;
	const color = actor?.color ?? chat.color;
	const [firstLine, ...restLines] = chat.lines;

	return (
		<div
			className={cn('chat group', { desc: isNarration })}
			style={color ? ({ '--chat-color': color } as CSSProperties) : undefined}
		>
			{!isMrkb && !isNarration && (
				<>
					<span className={cn('channel')}>{chat.channel}</span>
					<AvatarLogActor actor={name} image={avatar} onPick={onAvatarPick} />
				</>
			)}
			<div className={cn('lines')}>
				{isMrkb ? (
					!isNarration && (
						<div className={cn('header')}>
							<AvatarLogActor actor={name} image={avatar} onPick={onAvatarPick} />
							<span className={cn('actor')}>
								{name}
								<span className={cn('channel')}>{chat.channel}</span>
							</span>
						</div>
					)
				) : (
					<div className={cn('line header')}>
						{!isNarration && <span className={cn('actor')}>{name}</span>}
						{!isBlankLine(firstLine) && (
							<TextLogLine text={firstLine} isSystem={isSystem} />
						)}
					</div>
				)}
				{(isMrkb ? chat.lines : restLines).map((line, index) =>
					isBlankLine(line) ? null : (
						// oxlint-disable-next-line react/no-array-index-key -- 미리보기에서는 읽기만 하고, 편집은 모달 사본에서 한다.
						<div className={cn('line')} key={index}>
							<TextLogLine text={line} isSystem={isSystem} />
						</div>
					),
				)}
			</div>
			{tools}
		</div>
	);
};

export default ItemLogMessage;
