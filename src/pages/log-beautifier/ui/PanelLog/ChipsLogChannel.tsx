import { Checkbox, cn } from '@kit/ui';
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { countChannels } from '../../model/log-chat';
import { useLogStore } from '../../model/log-store';

/** CCFOLIA tabs in the log; unchecked ones drop out of the preview and exports. */
const ChipsLogChannel = () => {
	const { chats, hiddenChannels, setChannelHidden } = useLogStore(
		useShallow(state => ({
			chats: state.chats,
			hiddenChannels: state.hiddenChannels,
			setChannelHidden: state.setChannelHidden,
		})),
	);
	const channels = useMemo(() => countChannels(chats), [chats]);

	return (
		<div className={cn('flex flex-wrap gap-1.5')}>
			{channels.map(({ channel, count }) => {
				const isShown = !hiddenChannels.includes(channel);
				return (
					<label
						key={channel}
						className={cn(
							'text-foreground-muted flex cursor-pointer items-center gap-1.5 rounded-full border py-1 pr-2.5 pl-2 text-sm',
							{ 'bg-panel text-foreground': isShown },
						)}
					>
						<Checkbox
							checked={isShown}
							onCheckedChange={checked => setChannelHidden(channel, checked !== true)}
						/>
						{channel}
						<span className={cn('text-foreground-muted text-2xs tabular-nums')}>
							{count.toLocaleString()}
						</span>
					</label>
				);
			})}
		</div>
	);
};

export default ChipsLogChannel;
