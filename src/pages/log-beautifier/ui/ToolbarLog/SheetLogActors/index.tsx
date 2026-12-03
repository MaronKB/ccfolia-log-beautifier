import { Icon } from '@kit/icons';
import {
	Button,
	cn,
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
	toast,
} from '@kit/ui';
import { useMemo } from 'react';

import { createActorPreset, parseActorPreset } from '../../../model/actor-preset';
import { collectActorColors } from '../../../model/log-chat';
import { useLogStore } from '../../../model/log-store';
import ItemLogActor from './ItemLogActor';

function downloadJson(fileName: string, data: unknown): void {
	const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
	const link = document.createElement('a');
	link.href = url;
	link.download = fileName;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url));
}

/** Every actor in the log; portraits, names and colours can be saved to a file and reused on the next log. */
const SheetLogActors = () => {
	const actors = useLogStore(state => state.actors);
	const chats = useLogStore(state => state.chats);
	const logColors = useMemo(() => collectActorColors(chats), [chats]);
	const applyPreset = useLogStore(state => state.applyPreset);

	const importPreset = async (file: File) => {
		try {
			const matched = applyPreset(parseActorPreset(await file.text()));
			toast.success(`등장인물 ${matched}명에 설정을 넣었습니다.`);
		} catch {
			toast.error('등장인물 설정 파일을 읽지 못했습니다.');
		}
	};

	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button variant='ghost' size='sm'>
					<Icon icon='users' />
					등장인물
				</Button>
			</SheetTrigger>
			<SheetContent side='left' className={cn('w-96 max-w-full')}>
				<SheetHeader>
					<SheetTitle>등장인물 {actors.length}명</SheetTitle>
					<SheetDescription>
						초상·표시 이름·이름 색을 파일로 저장해 두면 같은 캠페인의 다음 로그에
						이름으로 맞춰 넣을 수 있습니다.
					</SheetDescription>
					<div className={cn('flex gap-1')}>
						<Button
							variant='outline'
							size='sm'
							onClick={() =>
								downloadJson('ccfolia-actors.json', createActorPreset(actors))
							}
						>
							<Icon icon='download' />
							설정 저장
						</Button>
						<Button asChild variant='outline' size='sm'>
							<label className={cn('cursor-pointer')}>
								<input
									type='file'
									accept='application/json,.json'
									className={cn('sr-only')}
									onChange={event => {
										const file = event.target.files?.[0];
										if (file) void importPreset(file);
										event.target.value = '';
									}}
								/>
								<Icon icon='upload' />
								설정 불러오기
							</label>
						</Button>
					</div>
				</SheetHeader>
				<ul className={cn('flex flex-col gap-1 overflow-y-auto px-3 pb-4')}>
					{actors.map(actor => (
						<ItemLogActor
							key={actor.name}
							actor={actor}
							logColor={logColors.get(actor.name)}
						/>
					))}
				</ul>
			</SheetContent>
		</Sheet>
	);
};

export default SheetLogActors;
