import { Icon } from '@kit/icons';
import { Button, cn, useConfirm } from '@kit/ui';
import { useShallow } from 'zustand/react/shallow';

import { clearLogHistory, useLogStore } from '../../model/log-store';

/** The open log's name and size, and the way back to the file picker. */
const CardLogFile = () => {
	const { fileName, messageCount, actorCount, reset } = useLogStore(
		useShallow(state => ({
			fileName: state.fileName,
			messageCount: state.chats.reduce((sum, chat) => sum + chat.lines.length, 0),
			actorCount: state.actors.length,
			reset: state.reset,
		})),
	);
	const confirm = useConfirm();

	return (
		<div className={cn('flex items-center gap-3 border-b p-4')}>
			<span
				aria-hidden
				className={cn(
					'bg-primary-subtle text-primary flex size-10 flex-none items-center justify-center rounded-lg',
				)}
			>
				<Icon icon='file-text' />
			</span>
			<div className={cn('min-w-0 flex-1')}>
				<p className={cn('truncate text-sm font-semibold')} title={fileName ?? undefined}>
					{fileName}
				</p>
				<p className={cn('text-foreground-muted text-xs')}>
					메시지 {messageCount.toLocaleString()}개 · 등장인물 {actorCount}명
				</p>
			</div>
			<Button
				variant='ghost'
				size='icon-sm'
				aria-label='다른 로그 열기'
				title='다른 로그 열기'
				onClick={async () => {
					if (
						await confirm(
							'불러온 로그와 바꾼 초상·편집이 모두 사라집니다. 다른 로그를 열까요?',
						)
					) {
						reset();
						clearLogHistory();
					}
				}}
			>
				<Icon icon='refresh-cw' />
			</Button>
		</div>
	);
};

export default CardLogFile;
