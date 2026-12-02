import { cn } from '@kit/ui';

import { isBlankLine } from '../../../model/log-chat';
import type { LogChat, LogSkin } from '../../../model/types';
import AvatarLogActor from './AvatarLogActor';

type ItemLogMessageProps = {
	chat: LogChat;
	skin: LogSkin;
	avatar: string;
	isNarration: boolean;
	onAvatarPick?: (file: File) => void;
};

/** One merged message block; MRKB puts the name beside the portrait, the others inline with the first line. */
const ItemLogMessage = ({ chat, skin, avatar, isNarration, onAvatarPick }: ItemLogMessageProps) => {
	const isMrkb = skin === 'mrkb';
	const [firstLine, ...restLines] = chat.lines;

	return (
		<div
			className={cn('chat', { desc: isNarration })}
			style={
				skin === 'roll20' && chat.color
					? { background: chat.color.replace('rgb(', 'rgba(').replace(')', ', 0.05)') }
					: undefined
			}
		>
			{!isMrkb && !isNarration && (
				<>
					<span className={cn('channel')}>{chat.channel}</span>
					<AvatarLogActor actor={chat.actor} image={avatar} onPick={onAvatarPick} />
				</>
			)}
			<div className={cn('lines')}>
				{isMrkb ? (
					!isNarration && (
						<div className={cn('header')}>
							<AvatarLogActor
								actor={chat.actor}
								image={avatar}
								onPick={onAvatarPick}
							/>
							<span className={cn('actor')}>
								{chat.actor}
								<span className={cn('channel')}>{chat.channel}</span>
							</span>
						</div>
					)
				) : (
					<div className={cn('line header')}>
						{!isNarration && (
							<span
								className={cn('actor')}
								style={
									skin === 'ccfolia' && chat.color
										? { color: chat.color }
										: undefined
								}
							>
								{chat.actor}
							</span>
						)}
						{!isBlankLine(firstLine) && <span className={cn('text')}>{firstLine}</span>}
					</div>
				)}
				{(isMrkb ? chat.lines : restLines).map((line, index) =>
					isBlankLine(line) ? null : (
						// oxlint-disable-next-line react/no-array-index-key -- 읽기 전용 로그라 줄 순서가 바뀌지 않는다.
						<div className={cn('line')} key={index}>
							<span className={cn('text')}>{line}</span>
						</div>
					),
				)}
			</div>
		</div>
	);
};

export default ItemLogMessage;
