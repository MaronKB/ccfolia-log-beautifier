import { Icon } from '@kit/icons';
import { Button, cn, Label, Popover, PopoverContent, PopoverTrigger, Switch } from '@kit/ui';

import { useOptionsStore } from '../../model/options-store';

/** Display options remembered in this browser. */
const PopoverLogOptions = () => {
	const { isIdenticonAvatar, isNamelessNarration, setIdenticonAvatar, setNamelessNarration } =
		useOptionsStore();

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant='ghost' size='sm'>
					<Icon icon='settings' />
					설정
				</Button>
			</PopoverTrigger>
			<PopoverContent align='start' className={cn('flex w-80 flex-col gap-4')}>
				<Label className={cn('flex items-center justify-between gap-3 font-normal')}>
					초상이 없는 캐릭터에 자동 아바타 쓰기
					<Switch checked={isIdenticonAvatar} onCheckedChange={setIdenticonAvatar} />
				</Label>
				<Label className={cn('flex items-center justify-between gap-3 font-normal')}>
					이름이 비어 있는 발언을 서술로 표시
					<Switch checked={isNamelessNarration} onCheckedChange={setNamelessNarration} />
				</Label>
			</PopoverContent>
		</Popover>
	);
};

export default PopoverLogOptions;
