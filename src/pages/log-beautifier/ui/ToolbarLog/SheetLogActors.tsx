import { Icon } from '@kit/icons';
import { Button, cn, Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@kit/ui';

import { readImageAsDataUrl, resolveActorAvatar } from '../../lib/actor-avatar';
import { useLogStore } from '../../model/log-store';
import { useOptionsStore } from '../../model/options-store';

/** Every actor in the log with its portrait; picking an image replaces it everywhere. */
const SheetLogActors = () => {
	const { actors, setActorImage } = useLogStore();
	const isIdenticonAvatar = useOptionsStore(state => state.isIdenticonAvatar);

	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button variant='ghost' size='sm'>
					<Icon icon='users' />
					등장인물
				</Button>
			</SheetTrigger>
			<SheetContent side='left' className={cn('w-80')}>
				<SheetHeader>
					<SheetTitle>등장인물 {actors.length}명</SheetTitle>
				</SheetHeader>
				<ul className={cn('flex flex-col gap-1 overflow-y-auto px-3 pb-4')}>
					{actors.map(actor => (
						<li key={actor.name}>
							<label
								className={cn(
									'hover:bg-muted flex cursor-pointer items-center gap-3 rounded-md p-2',
								)}
							>
								<input
									type='file'
									accept='image/*'
									className={cn('sr-only')}
									onChange={event => {
										const file = event.target.files?.[0];
										if (file) {
											void readImageAsDataUrl(file).then(image =>
												setActorImage(actor.name, image),
											);
										}
										event.target.value = '';
									}}
								/>
								<img
									src={resolveActorAvatar(actors, actor.name, isIdenticonAvatar)}
									alt=''
									className={cn(
										'bg-muted size-10 flex-none rounded-md object-cover',
									)}
								/>
								<span className={cn('min-w-0 flex-1 truncate text-sm')}>
									{actor.name}
								</span>
								<Icon icon='image' className={cn('text-foreground-muted')} />
							</label>
						</li>
					))}
				</ul>
			</SheetContent>
		</Sheet>
	);
};

export default SheetLogActors;
