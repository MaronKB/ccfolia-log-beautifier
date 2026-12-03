import { cn, ListVirtual, type ListVirtualListProps, toast } from '@kit/ui';
import { type CSSProperties, forwardRef, useMemo } from 'react';

import { LOG_SKIN_PAPER } from '../../config/log-skins';
import { readPortrait } from '../../lib/actor-avatar';
import { baseName } from '../../lib/export-log';
import { createLogListStyle } from '../../lib/log-list-style';
import { createActorMap, isNarration } from '../../model/log-chat';
import { useLogStore } from '../../model/log-store';
import { useOptionsStore } from '../../model/options-store';
import type { LogChat, LogSkin } from '../../model/types';
import { useVisibleLog } from '../../model/use-visible-log';
import ItemLogMessage from '../shared/ItemLogMessage';
import ToolsLogChat from './ToolsLogChat';

import '../log-skins.css';

type PreviewContext = { skin: LogSkin; style: CSSProperties; title: string };

// react-virtuoso가 항목을 감싸는 div에 넣으므로, 항목 바깥 여백이 측정에서 빠지지 않게 flow-root로 둔다.
const ListPreviewChats = forwardRef<
	HTMLDivElement,
	ListVirtualListProps & { context?: PreviewContext }
>(({ context, style, children, ...props }, ref) => (
	<div
		ref={ref}
		{...props}
		className={cn('chats [&>div]:flow-root [&>div]:w-full', context?.skin)}
		style={{ ...context?.style, ...style }}
	>
		{children}
	</div>
));

// 종이 스킨의 제목은 목록 안 .log-title이 그리므로, 가상 목록 머리에 같은 마크업을 둔다.
const HeaderPreviewTitle = ({ context }: { context?: PreviewContext }) => (
	<div className={cn('chats', context?.skin)} style={context?.style}>
		<div className={cn('log-title')}>{context?.title}</div>
	</div>
);

/** The whole log in a virtual list; portraits and messages are editable here. */
const PreviewLog = () => {
	const { chats, actors, skin } = useVisibleLog();
	const fileName = useLogStore(state => state.fileName) ?? 'log';
	const updateActor = useLogStore(state => state.updateActor);
	const { isIdenticonAvatar, isNamelessNarration } = useOptionsStore();

	const actorMap = useMemo(() => createActorMap(actors), [actors]);
	const { style, avatarOf } = useMemo(
		() => createLogListStyle(skin, actors, isIdenticonAvatar),
		[skin, actors, isIdenticonAvatar],
	);
	const context = useMemo(
		() => ({ skin, style, title: baseName(fileName) }),
		[skin, style, fileName],
	);

	return (
		<div
			className={cn('min-h-0 flex-1 overflow-hidden rounded-xl border')}
			// 스킨 바탕색이라 토큰이 아니다. 목록이 짧을 때 남는 자리도 같은 색으로 채운다.
			style={{ background: LOG_SKIN_PAPER[skin] }}
		>
			<ListVirtual<LogChat, PreviewContext>
				className={cn('h-full')}
				data={chats}
				context={context}
				components={{ List: ListPreviewChats, Header: HeaderPreviewTitle }}
				computeItemKey={(_, chat) => chat.id}
				itemContent={(_, chat) => (
					<ItemLogMessage
						chat={chat}
						actor={actorMap.get(chat.actor)}
						avatar={avatarOf(chat.actor)}
						isNarration={isNarration(chat, isNamelessNarration)}
						onAvatarPick={file =>
							void readPortrait(file)
								.then(image => updateActor(chat.actor, { image }))
								.catch(() => toast.error('그림을 읽지 못했습니다.'))
						}
						tools={<ToolsLogChat chat={chat} />}
					/>
				)}
			/>
		</div>
	);
};

export default PreviewLog;
