import { cn } from '@kit/ui';

import { LOG_SKINS } from '../../config/log-skins';
import { useLogStore } from '../../model/log-store';

/** Skin buttons, each with a swatch of its paper and ink colours. */
const PickerLogSkin = () => {
	const skin = useLogStore(state => state.skin);
	const setSkin = useLogStore(state => state.setSkin);

	return (
		<div className={cn('grid grid-cols-5 gap-1.5')}>
			{LOG_SKINS.map(option => (
				<button
					key={option.value}
					type='button'
					aria-pressed={skin === option.value}
					onClick={() => setSkin(option.value)}
					className={cn(
						'hover:bg-muted-hover text-2xs flex cursor-pointer flex-col items-center gap-1 rounded-lg border px-0.5 pt-1.5 pb-1 transition-colors',
						{ 'border-primary bg-selected': skin === option.value },
					)}
				>
					<span
						aria-hidden
						className={cn('h-5.5 w-8 rounded-md border')}
						// 스킨 견본은 스킨 자체 색이라 토큰이 아니라 설정값으로 칠한다.
						style={{
							background: option.paper,
							boxShadow: `inset 0 -6px 0 ${option.ink}`,
						}}
					/>
					{option.label}
				</button>
			))}
		</div>
	);
};

export default PickerLogSkin;
