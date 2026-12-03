import { Icon } from '@kit/icons';
import { Button, cn, Input, toast } from '@kit/ui';

import { readPortrait, resolveActorAvatar } from '../../../lib/actor-avatar';
import { useLogStore } from '../../../model/log-store';
import { useOptionsStore } from '../../../model/options-store';
import type { LogActor } from '../../../model/types';

type ItemLogActorProps = {
	actor: LogActor;
	/** Name colour from the log, shown until the user picks one. */
	logColor: string | undefined;
};

/** One actor's portrait, display name, name colour and visibility. */
const ItemLogActor = ({ actor, logColor }: ItemLogActorProps) => {
	const updateActor = useLogStore(state => state.updateActor);
	const isIdenticonAvatar = useOptionsStore(state => state.isIdenticonAvatar);

	return (
		<li
			className={cn('flex items-center gap-2 rounded-md p-1', {
				'opacity-50': actor.isHidden,
			})}
		>
			<label className={cn('relative flex-none cursor-pointer')} title='초상 바꾸기'>
				<input
					type='file'
					accept='image/*'
					className={cn('sr-only')}
					onChange={event => {
						const file = event.target.files?.[0];
						if (file) {
							void readPortrait(file)
								.then(image => updateActor(actor.name, { image }))
								.catch(() => toast.error('그림을 읽지 못했습니다.'));
						}
						event.target.value = '';
					}}
				/>
				<img
					src={resolveActorAvatar(actor, isIdenticonAvatar)}
					alt=''
					className={cn('bg-muted size-10 rounded-md object-cover')}
				/>
			</label>
			<Input
				aria-label={`${actor.name} 표시 이름`}
				value={actor.displayName}
				placeholder={actor.name.trim() || '이름 없음'}
				onChange={event => updateActor(actor.name, { displayName: event.target.value })}
				onBlur={event => {
					if (!event.target.value.trim())
						updateActor(actor.name, { displayName: actor.name });
				}}
				className={cn('min-w-0 flex-1')}
			/>
			<input
				type='color'
				aria-label={`${actor.name} 이름 색`}
				title='이름 색'
				value={actor.color ?? logColor ?? '#ffffff'}
				onChange={event => updateActor(actor.name, { color: event.target.value })}
				className={cn(
					'size-8 flex-none cursor-pointer rounded-md border bg-transparent p-0.5',
				)}
			/>
			<Button
				variant='ghost'
				size='icon-sm'
				aria-label={actor.isHidden ? `${actor.name} 보이기` : `${actor.name} 숨기기`}
				aria-pressed={actor.isHidden}
				onClick={() => updateActor(actor.name, { isHidden: !actor.isHidden })}
			>
				<Icon icon={actor.isHidden ? 'eye-off' : 'eye'} />
			</Button>
		</li>
	);
};

export default ItemLogActor;
