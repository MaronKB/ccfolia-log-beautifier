import { Icon } from '@kit/icons';
import { Button, cn, Modal, Textarea } from '@kit/ui';
import { useFieldArray, useForm } from 'react-hook-form';

import { isBlankLine } from '../../../model/log-chat';
import { useLogStore } from '../../../model/log-store';
import type { LogChat } from '../../../model/types';

type ModalLogChatEditProps = {
	chat: LogChat;
	onClose: () => void;
};

type LinesValues = { lines: { text: string }[] };

/** Edits the messages in one block; removing every message deletes the block. */
const ModalLogChatEdit = ({ chat, onClose }: ModalLogChatEditProps) => {
	const updateChatLines = useLogStore(state => state.updateChatLines);
	const deleteChat = useLogStore(state => state.deleteChat);
	const { control, register, handleSubmit } = useForm<LinesValues>({
		defaultValues: { lines: chat.lines.map(text => ({ text })) },
	});
	const { fields, remove } = useFieldArray({ control, name: 'lines' });

	const save = handleSubmit(({ lines }) => {
		const texts = lines.map(line => line.text).filter(text => !isBlankLine(text));
		if (texts.length === 0) deleteChat(chat.id);
		else updateChatLines(chat.id, texts);
		onClose();
	});

	return (
		<Modal
			open
			onOpenChange={open => !open && onClose()}
			title={`${chat.actor === 'system' ? '시스템' : chat.actor} 메시지 고치기`}
			description='빈 칸으로 두거나 지운 메시지는 빠집니다.'
			size='lg'
			submitText='저장'
			onSubmit={() => void save()}
		>
			<div className={cn('flex flex-col gap-2')}>
				{fields.map((field, index) => (
					<div key={field.id} className={cn('flex items-start gap-1')}>
						<Textarea
							{...register(`lines.${index}.text`)}
							rows={Math.min(6, field.text.split('\n').length + 1)}
							className={cn('flex-1')}
						/>
						<Button
							variant='ghost'
							size='icon-sm'
							aria-label='이 메시지 빼기'
							onClick={() => remove(index)}
						>
							<Icon icon='x' />
						</Button>
					</div>
				))}
			</div>
		</Modal>
	);
};

export default ModalLogChatEdit;
