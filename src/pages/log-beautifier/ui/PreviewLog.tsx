import { Icon } from '@kit/icons';
import { Button, cn, Tabs, TabsList, TabsTrigger } from '@kit/ui';
import { useState } from 'react';

import { LOG_PAGE_SIZE, LOG_SKINS } from '../config/log-skins';
import { readImageAsDataUrl } from '../lib/actor-avatar';
import { useLogStore } from '../model/log-store';
import { useOptionsStore } from '../model/options-store';
import type { LogSkin } from '../model/types';
import ListLogMessage from './ListLogMessage';

/** Paged preview with the skin picker; portraits are clickable to replace them. */
const PreviewLog = () => {
	const { chats, actors, skin, setSkin, setActorImage } = useLogStore();
	const { isIdenticonAvatar, isNamelessNarration } = useOptionsStore();
	const [page, setPage] = useState(1);
	const pageCount = Math.max(1, Math.ceil(chats.length / LOG_PAGE_SIZE));

	return (
		<section
			className={cn(
				'bg-surface flex min-h-0 w-full max-w-3xl flex-1 flex-col rounded-xl border',
			)}
		>
			<div
				className={cn(
					'flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2',
				)}
			>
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
				<div className={cn('flex items-center gap-1 text-sm')}>
					<Button
						variant='ghost'
						size='icon-sm'
						aria-label='이전 쪽'
						disabled={page <= 1}
						onClick={() => setPage(page - 1)}
					>
						<Icon icon='chevron-left' />
					</Button>
					<span className={cn('tabular-nums')}>
						{page} / {pageCount}
					</span>
					<Button
						variant='ghost'
						size='icon-sm'
						aria-label='다음 쪽'
						disabled={page >= pageCount}
						onClick={() => setPage(page + 1)}
					>
						<Icon icon='chevron-right' />
					</Button>
				</div>
			</div>
			<div className={cn('min-h-0 flex-1 overflow-y-auto')}>
				<ListLogMessage
					chats={chats.slice((page - 1) * LOG_PAGE_SIZE, page * LOG_PAGE_SIZE)}
					actors={actors}
					skin={skin}
					isIdenticonAvatar={isIdenticonAvatar}
					isNamelessNarration={isNamelessNarration}
					className={cn('min-h-full')}
					onAvatarPick={(actor, file) =>
						void readImageAsDataUrl(file).then(image => setActorImage(actor, image))
					}
				/>
			</div>
		</section>
	);
};

export default PreviewLog;
