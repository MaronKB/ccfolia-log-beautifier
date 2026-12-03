import { Icon } from '@kit/icons';
import { Button, Checkbox, cn, Label, Popover, PopoverContent, PopoverTrigger } from '@kit/ui';
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { countChannels } from '../../model/log-chat';
import { useLogStore } from '../../model/log-store';

/** Picks which CCFOLIA tabs go into the preview and exports. */
const PopoverLogChannels = () => {
	const { chats, hiddenChannels, setChannelHidden } = useLogStore(
		useShallow(state => ({
			chats: state.chats,
			hiddenChannels: state.hiddenChannels,
			setChannelHidden: state.setChannelHidden,
		})),
	);
	const channels = useMemo(() => countChannels(chats), [chats]);

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant='ghost' size='sm'>
					<Icon icon='layers' />탭
					{hiddenChannels.length > 0 && (
						<span className={cn('text-foreground-muted tabular-nums')}>
							{channels.length - hiddenChannels.length}/{channels.length}
						</span>
					)}
				</Button>
			</PopoverTrigger>
			<PopoverContent align='start' className={cn('flex w-64 flex-col gap-3')}>
				<p className={cn('text-foreground-muted text-xs')}>
					끈 탭은 미리보기와 출력에서 빠집니다.
				</p>
				{channels.map(({ channel, count }) => (
					<Label key={channel} className={cn('flex items-center gap-2 font-normal')}>
						<Checkbox
							checked={!hiddenChannels.includes(channel)}
							onCheckedChange={checked => setChannelHidden(channel, checked !== true)}
						/>
						<span className={cn('min-w-0 flex-1 truncate')}>{channel}</span>
						<span className={cn('text-foreground-muted text-xs tabular-nums')}>
							{count.toLocaleString()}
						</span>
					</Label>
				))}
			</PopoverContent>
		</Popover>
	);
};

export default PopoverLogChannels;
