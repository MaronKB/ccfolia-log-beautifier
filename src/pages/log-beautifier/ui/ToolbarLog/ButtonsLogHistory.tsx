import { Icon } from '@kit/icons';
import { Button } from '@kit/ui';
import { useEffect } from 'react';
import { useStore } from 'zustand';

import { useLogStore } from '../../model/log-store';

const isEditableTarget = (target: EventTarget | null) =>
	target instanceof HTMLElement &&
	(target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/** Undo and redo for message, actor and tab edits; Ctrl+Z and Ctrl+Shift+Z work outside text fields. */
const ButtonsLogHistory = () => {
	const canUndo = useStore(useLogStore.temporal, state => state.pastStates.length > 0);
	const canRedo = useStore(useLogStore.temporal, state => state.futureStates.length > 0);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'z') return;
			if (isEditableTarget(event.target)) return;
			event.preventDefault();
			const { undo, redo } = useLogStore.temporal.getState();
			if (event.shiftKey) redo();
			else undo();
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	return (
		<>
			<Button
				variant='ghost'
				size='icon-sm'
				aria-label='되돌리기'
				title='되돌리기 (Ctrl+Z)'
				disabled={!canUndo}
				onClick={() => useLogStore.temporal.getState().undo()}
			>
				<Icon icon='undo-2' />
			</Button>
			<Button
				variant='ghost'
				size='icon-sm'
				aria-label='다시 하기'
				title='다시 하기 (Ctrl+Shift+Z)'
				disabled={!canRedo}
				onClick={() => useLogStore.temporal.getState().redo()}
			>
				<Icon icon='redo-2' />
			</Button>
		</>
	);
};

export default ButtonsLogHistory;
