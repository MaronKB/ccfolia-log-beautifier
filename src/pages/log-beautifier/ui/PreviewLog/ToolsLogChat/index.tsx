import { Icon } from '@kit/icons';
import { Button, cn, toast } from '@kit/ui';
import { useState } from 'react';

import { useLogStore } from '../../../model/log-store';
import type { LogChat } from '../../../model/types';
import ModalLogChatEdit from './ModalLogChatEdit';

type ToolsLogChatProps = { chat: LogChat };

/** Edit and delete buttons that appear over a message block on hover. */
const ToolsLogChat = ({ chat }: ToolsLogChatProps) => {
	const deleteChat = useLogStore(state => state.deleteChat);
	const [isEditing, setIsEditing] = useState(false);

	return (
		<div
			className={cn(
				'bg-surface absolute top-1 right-1 z-3 hidden gap-0.5 rounded-md border p-0.5 shadow-sm group-focus-within:flex group-hover:flex',
			)}
		>
			<Button
				variant='ghost'
				size='icon-xs'
				aria-label='메시지 고치기'
				onClick={() => setIsEditing(true)}
			>
				<Icon icon='pencil' />
			</Button>
			<Button
				variant='ghost'
				size='icon-xs'
				aria-label='메시지 지우기'
				onClick={() => {
					deleteChat(chat.id);
					toast('메시지를 지웠습니다.', {
						action: {
							label: '되돌리기',
							onClick: () => useLogStore.temporal.getState().undo(),
						},
					});
				}}
			>
				<Icon icon='trash-2' />
			</Button>
			{isEditing && <ModalLogChatEdit chat={chat} onClose={() => setIsEditing(false)} />}
		</div>
	);
};

export default ToolsLogChat;
