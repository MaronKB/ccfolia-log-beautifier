import { Icon } from '@kit/icons';
import { cn } from '@kit/ui';

type AvatarLogActorProps = {
	actor: string;
	/** `var(--avatar-n)` set on the list; see `actorAvatarVariables`. */
	image: string;
	onPick?: (file: File) => void;
};

/** Actor portrait; when `onPick` is given, clicking it opens a file picker. */
const AvatarLogActor = ({ actor, image, onPick }: AvatarLogActorProps) => {
	if (!onPick) {
		return (
			<span
				role='img'
				aria-label={actor}
				className={cn('avatar')}
				style={{ backgroundImage: image }}
			/>
		);
	}

	return (
		<label
			className={cn('avatar')}
			style={{ backgroundImage: image }}
			title={`${actor} 초상 바꾸기`}
		>
			<input
				type='file'
				accept='image/*'
				onChange={event => {
					const file = event.target.files?.[0];
					if (file) onPick(file);
					event.target.value = '';
				}}
			/>
			<span className={cn('avatar-edit')}>
				<Icon icon='pencil' />
			</span>
		</label>
	);
};

export default AvatarLogActor;
