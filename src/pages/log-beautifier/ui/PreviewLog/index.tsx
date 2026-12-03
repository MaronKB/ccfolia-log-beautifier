import {
	cn,
	ListVirtual,
	type ListVirtualListProps,
	Tabs,
	TabsList,
	TabsTrigger,
	toast,
} from '@kit/ui';
import { type CSSProperties, forwardRef, useMemo } from 'react';

import { LOG_SKINS } from '../../config/log-skins';
import { readPortrait } from '../../lib/actor-avatar';
import { createLogListStyle } from '../../lib/log-list-style';
import { createActorMap, isNarration } from '../../model/log-chat';
import { useLogStore } from '../../model/log-store';
import { useOptionsStore } from '../../model/options-store';
import type { LogChat, LogSkin } from '../../model/types';
import { useVisibleLog } from '../../model/use-visible-log';
import ItemLogMessage from '../shared/ItemLogMessage';
import ToolsLogChat from './ToolsLogChat';

import '../log-skins.css';

type PreviewContext = { skin: LogSkin; style: CSSProperties };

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

/** The whole log in a virtual list with the skin picker; portraits and messages are editable here. */
const PreviewLog = () => {
	const { chats, actors, skin } = useVisibleLog();
	const setSkin = useLogStore(state => state.setSkin);
	const updateActor = useLogStore(state => state.updateActor);
	const { isIdenticonAvatar, isNamelessNarration } = useOptionsStore();

	const actorMap = useMemo(() => createActorMap(actors), [actors]);
	const { style, avatarOf } = useMemo(
		() => createLogListStyle(skin, actors, isIdenticonAvatar),
		[skin, actors, isIdenticonAvatar],
	);
	const context = useMemo(() => ({ skin, style }), [skin, style]);

	return (
		<section
			className={cn(
				'bg-surface flex min-h-0 w-full max-w-3xl flex-1 flex-col overflow-hidden rounded-xl border',
			)}
		>
			<div className={cn('flex items-center justify-between gap-2 border-b px-3 py-2')}>
				<Tabs value={skin} onValueChange={value => setSkin(value as LogSkin)}>
					<TabsList>
						{LOG_SKINS.map(option => (
							<TabsTrigger key={option.value} value={option.value}>
								<img src={option.icon} alt='' className={cn('size-4 rounded-sm')} />
								{option.label}
							</TabsTrigger>
						))}
					</TabsList>
				</Tabs>
				<span className={cn('text-foreground-muted text-sm tabular-nums')}>
					{chats.length.toLocaleString()}개
				</span>
			</div>
			<ListVirtual<LogChat, PreviewContext>
				className={cn('min-h-0 flex-1')}
				data={chats}
				context={context}
				components={{ List: ListPreviewChats }}
				computeItemKey={(_, chat) => chat.id}
				itemContent={(_, chat) => (
					<ItemLogMessage
						chat={chat}
						skin={skin}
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
		</section>
	);
};

export default PreviewLog;
