import { cn, Label, Switch } from '@kit/ui';

import { useOptionsStore } from '../../model/options-store';

/** Display options remembered in this browser. */
const OptionsLog = () => {
	const { isIdenticonAvatar, isNamelessNarration, setIdenticonAvatar, setNamelessNarration } =
		useOptionsStore();

	return (
		<div className={cn('flex flex-col gap-2.5 border-t px-4 py-3')}>
			<Label className={cn('flex items-center justify-between gap-3 font-normal')}>
				초상 없는 인물에 자동 아바타
				<Switch
					size='sm'
					checked={isIdenticonAvatar}
					onCheckedChange={setIdenticonAvatar}
				/>
			</Label>
			<Label className={cn('flex items-center justify-between gap-3 font-normal')}>
				이름 없는 발언을 서술로
				<Switch
					size='sm'
					checked={isNamelessNarration}
					onCheckedChange={setNamelessNarration}
				/>
			</Label>
		</div>
	);
};

export default OptionsLog;
